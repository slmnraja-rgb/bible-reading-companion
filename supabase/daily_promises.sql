-- Daily Promise: one shared bilingual verse for each day of the year.
-- Run this script once in Supabase SQL Editor.

create table if not exists public.daily_promises (
  day_number smallint primary key check (day_number between 1 and 365),
  reference text not null,
  verse_en text not null,
  verse_ta text not null,
  published boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

alter table public.daily_promises enable row level security;

grant select, insert, update, delete on public.daily_promises to authenticated;

drop policy if exists "Members can read published daily promises" on public.daily_promises;
create policy "Members can read published daily promises"
on public.daily_promises
for select
to authenticated
using (
  published = true
  or exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
);

drop policy if exists "Admins can manage daily promises" on public.daily_promises;
create policy "Admins can manage daily promises"
on public.daily_promises
for all
to authenticated
using (
  exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
)
with check (
  exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
);
