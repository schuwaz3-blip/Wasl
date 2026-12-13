-- WASL chat for mothers.
-- One conversation per signed-in user. The founder (listed in public.admins)
-- can read every conversation and reply. Everyone else sees only their own.

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique default auth.uid() references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  from_admin boolean not null default false,
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists messages_conversation_idx on public.messages (conversation_id, created_at);

-- Helper: is the current user the founder? (security definer so RLS on admins does not loop)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;

-- Helper: a real (not anonymous) signed-in user.
create or replace function public.is_member()
returns boolean
language sql
stable
set search_path = ''
as $$
  select auth.uid() is not null
     and coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false;
$$;

-- Keep last_message_at fresh so the founder sees newest chats first.
create or replace function public.touch_conversation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.conversations set last_message_at = new.created_at where id = new.conversation_id;
  return new;
end;
$$;

drop trigger if exists messages_touch on public.messages;
create trigger messages_touch after insert on public.messages
  for each row execute function public.touch_conversation();

alter table public.admins enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;

-- admins: a user may only check their own row. Nobody can write from the app.
drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

-- conversations
drop policy if exists "conversations read" on public.conversations;
create policy "conversations read" on public.conversations
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists "conversations create own" on public.conversations;
create policy "conversations create own" on public.conversations
  for insert to authenticated
  with check (user_id = (select auth.uid()) and (select public.is_member()));

-- messages
drop policy if exists "messages read" on public.messages;
create policy "messages read" on public.messages
  for select to authenticated
  using (
    (select public.is_admin())
    or exists (
      select 1 from public.conversations c
      where c.id = conversation_id and c.user_id = (select auth.uid())
    )
  );

drop policy if exists "messages send" on public.messages;
create policy "messages send" on public.messages
  for insert to authenticated
  with check (
    sender_id = (select auth.uid())
    and (select public.is_member())
    and (
      (from_admin = false and exists (
        select 1 from public.conversations c
        where c.id = conversation_id and c.user_id = (select auth.uid())
      ))
      or (from_admin = true and (select public.is_admin()))
    )
  );

grant select on public.admins to authenticated;
grant select, insert on public.conversations to authenticated;
grant select, insert on public.messages to authenticated;
revoke all on public.admins, public.conversations, public.messages from anon;

-- Realtime: stream new messages to the app.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end $$;
