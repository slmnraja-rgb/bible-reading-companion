-- Prayer request sharing: members may opt individual prayer entries into the shared fellowship feed.
-- Existing prayer entries remain private because is_shared defaults to false.
alter table public.prayer_entries
  add column if not exists is_shared boolean not null default false;

drop policy if exists "Members can read shared prayer requests" on public.prayer_entries;
create policy "Members can read shared prayer requests"
  on public.prayer_entries
  for select
  to authenticated
  using (is_shared = true);

-- The existing "Users manage own prayer entries" policy remains in place:
-- members can insert, update, and delete only their own prayer entries.
