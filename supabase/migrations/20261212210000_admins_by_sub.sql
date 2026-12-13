-- Founder list keyed on the Quran ID "sub" (stable user id), not on email or Supabase id.
-- The sub is read from the signed session token's app_metadata, which only the
-- server (qf-auth function) can set. Users cannot change it themselves.

drop policy if exists "admins read self" on public.admins;
drop table if exists public.admins cascade;

create table public.admins (
  qf_sub text primary key,
  label text,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- No policies: nobody can read or change this table from the app.
revoke all on public.admins from anon, authenticated;

create or replace function public.current_qf_sub()
returns text
language sql
stable
set search_path = ''
as $$
  select nullif(auth.jwt() -> 'app_metadata' ->> 'qf_sub', '');
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins a
    where a.qf_sub = public.current_qf_sub()
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.current_qf_sub() to authenticated;

-- Move the Quran ID sub into app_metadata for users created before this change.
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
  || jsonb_build_object('provider_qf', 'quran_id', 'qf_sub', raw_user_meta_data ->> 'qf_sub')
where raw_user_meta_data ? 'qf_sub'
  and not (coalesce(raw_app_meta_data, '{}'::jsonb) ? 'qf_sub');
