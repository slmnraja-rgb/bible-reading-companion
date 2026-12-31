-- Security correction for an existing Bible Reading Companion Supabase project.
-- Apply only after reviewing the change and taking a database backup.
-- This prevents a signed-in user from inserting their own profile with role='admin'.
-- The auth.users trigger remains able to create normal member profiles.

drop policy if exists "Profiles insert own row" on public.profiles;
drop policy if exists "Profiles insert own member row" on public.profiles;

create policy "Profiles insert own member row"
on public.profiles
for insert
to authenticated
with check (
  auth.uid() = id
  and role = 'member'
);

-- Do not add an UPDATE policy for profiles. Administrator promotion remains
-- a trusted manual database operation, not a user-facing app operation.
