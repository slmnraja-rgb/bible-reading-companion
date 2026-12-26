-- Chapter-by-chapter Bible reading progress
create table if not exists public.reading_chapter_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_year integer not null,
  day_number integer not null check (day_number between 1 and 365),
  book_name text not null,
  chapter_number integer not null check (chapter_number > 0),
  completed_at timestamptz not null default now(),
  unique(user_id, plan_year, day_number, book_name, chapter_number)
);

create index if not exists reading_chapter_progress_user_year_idx
  on public.reading_chapter_progress(user_id, plan_year);

alter table public.reading_chapter_progress enable row level security;

drop policy if exists "Users manage own chapter reading progress" on public.reading_chapter_progress;
create policy "Users manage own chapter reading progress"
  on public.reading_chapter_progress
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
