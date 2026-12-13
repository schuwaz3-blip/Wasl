-- Phone notification addresses (Expo push tokens), one row per device.
create table if not exists public.push_tokens (
  token text primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  platform text,
  updated_at timestamptz not null default now()
);
create index if not exists push_tokens_user_idx on public.push_tokens (user_id);

alter table public.push_tokens enable row level security;

drop policy if exists "push tokens own" on public.push_tokens;
create policy "push tokens own" on public.push_tokens
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

grant select, insert, update, delete on public.push_tokens to authenticated;
revoke all on public.push_tokens from anon;

-- When a message is saved, ask the "notify" function to send the notification.
-- The function address and shared secret are read from Supabase Vault
-- (names: notify_url, notify_secret), so no secret lives in this file.
create extension if not exists pg_net with schema extensions;

create or replace function public.notify_new_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  fn_url text;
  fn_secret text;
begin
  select decrypted_secret into fn_url from vault.decrypted_secrets where name = 'notify_url';
  select decrypted_secret into fn_secret from vault.decrypted_secrets where name = 'notify_secret';
  if fn_url is null or fn_secret is null then
    return new;
  end if;
  perform net.http_post(
    url := fn_url,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-notify-secret', fn_secret),
    body := jsonb_build_object('message_id', new.id)
  );
  return new;
end;
$$;

drop trigger if exists messages_notify on public.messages;
create trigger messages_notify after insert on public.messages
  for each row execute function public.notify_new_message();
