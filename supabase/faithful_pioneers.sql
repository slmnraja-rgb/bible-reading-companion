-- Faithful Pioneers: bilingual, source-backed 365-day story collection.
-- Run in Supabase SQL Editor only after reviewing this migration.
create table if not exists public.faithful_pioneers_stories (
  id uuid primary key default gen_random_uuid(),
  day_number integer not null unique check (day_number between 1 and 365),
  category text not null check (category in ('biography','community','episode','translation','book_fact')),
  title_en text not null,
  title_ta text not null default '',
  life_en text not null default '',
  life_ta text not null default '',
  suffering_en text not null default '',
  suffering_ta text not null default '',
  body_en text not null default '',
  body_ta text not null default '',
  lesson_en text not null default '',
  lesson_ta text not null default '',
  verse_reference text not null default '',
  sources jsonb not null default '[]'::jsonb,
  image_url text,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faithful_pioneers_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  day_number integer not null references public.faithful_pioneers_stories(day_number) on delete cascade,
  completed_at timestamptz not null default now(),
  unique(user_id, day_number)
);

create index if not exists faithful_pioneers_published_day_idx
  on public.faithful_pioneers_stories(published, day_number);
create index if not exists faithful_pioneers_progress_user_idx
  on public.faithful_pioneers_progress(user_id);

alter table public.faithful_pioneers_stories enable row level security;
alter table public.faithful_pioneers_progress enable row level security;

drop policy if exists "Published pioneers stories readable" on public.faithful_pioneers_stories;
create policy "Published pioneers stories readable" on public.faithful_pioneers_stories
  for select using (
    published = true or exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
    )
  );

drop policy if exists "Admins manage pioneers stories" on public.faithful_pioneers_stories;
create policy "Admins manage pioneers stories" on public.faithful_pioneers_stories
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  ) with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "Members manage own pioneers progress" on public.faithful_pioneers_progress;
create policy "Members manage own pioneers progress" on public.faithful_pioneers_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
