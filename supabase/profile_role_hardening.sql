-- Profile-role hardening for an existing Bible Reading Companion Supabase project.
-- This changes only the profile INSERT policy. It does not modify existing profiles or user data.
-- Review before running this in the Supabase SQL Editor.

alter table public.profiles enable row level security;

drop policy if exists "Profiles insert own row" on public.profiles;

create policy "Profiles insert own row"
on public.profiles
for insert
to authenticated
with check (
  auth.uid() = id
  and role = 'member'
);
