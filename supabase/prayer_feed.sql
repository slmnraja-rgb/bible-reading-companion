-- Shared prayer feed: members can record that they prayed for a shared request.
-- Each member can mark each request once; they may undo their own mark.
create table if not exists public.prayer_prayed (
  prayer_id uuid not null references public.prayer_entries(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (prayer_id, user_id)
);

alter table public.prayer_prayed enable row level security;
grant select, insert, delete on public.prayer_prayed to authenticated;

drop policy if exists "Members can view responses to visible prayers" on public.prayer_prayed;
create policy "Members can view responses to visible prayers"
on public.prayer_prayed for select to authenticated
using (exists (
  select 1 from public.prayer_entries p
  where p.id = prayer_prayed.prayer_id
    and (p.is_shared = true or p.user_id = auth.uid())
));

drop policy if exists "Members can mark shared prayers prayed" on public.prayer_prayed;
create policy "Members can mark shared prayers prayed"
on public.prayer_prayed for insert to authenticated
with check (
  user_id = auth.uid()
  and exists (
    select 1 from public.prayer_entries p
    where p.id = prayer_prayed.prayer_id and p.is_shared = true
  )
);

drop policy if exists "Members can remove their own prayer marks" on public.prayer_prayed;
create policy "Members can remove their own prayer marks"
on public.prayer_prayed for delete to authenticated
using (user_id = auth.uid());
