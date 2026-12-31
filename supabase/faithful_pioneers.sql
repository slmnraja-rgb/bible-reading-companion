-- Faithful Pioneers: bilingual, source-backed 365-day story collection.
-- Review and test in a separate Supabase project before applying to production.
-- This migration assumes the existing public.profiles(id, role) schema.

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
  sources jsonb not null default '[]'::jsonb check (jsonb_typeof(sources) = 'array'),
  image_url text check (image_url is null or image_url ~ '^https://'),
  published boolean not null default false,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faithful_pioneers_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  day_number integer not null references public.faithful_pioneers_stories(day_number) on delete restrict on update cascade,
  completed_at timestamptz not null default now(),
  unique(user_id, day_number)
);

create index if not exists faithful_pioneers_published_day_idx
  on public.faithful_pioneers_stories(day_number) where published = true;
create index if not exists faithful_pioneers_progress_user_idx
  on public.faithful_pioneers_progress(user_id);

-- Keep the edit timestamp accurate for both the admin UI and direct database edits.
create or replace function public.set_faithful_pioneers_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists faithful_pioneers_set_updated_at on public.faithful_pioneers_stories;
create trigger faithful_pioneers_set_updated_at
before update on public.faithful_pioneers_stories
for each row execute function public.set_faithful_pioneers_updated_at();

alter table public.faithful_pioneers_stories enable row level security;
alter table public.faithful_pioneers_progress enable row level security;

-- Do not rely on project-wide default grants: explicitly limit API access.
revoke all on table public.faithful_pioneers_stories from public, anon, authenticated;
revoke all on table public.faithful_pioneers_progress from public, anon, authenticated;
grant select, insert, update, delete on table public.faithful_pioneers_stories to authenticated;
grant select, insert, update, delete on table public.faithful_pioneers_progress to authenticated;

drop policy if exists "Published pioneers stories readable" on public.faithful_pioneers_stories;
create policy "Published pioneers stories readable" on public.faithful_pioneers_stories
  for select to authenticated using (
    published = true or exists (
      select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

drop policy if exists "Admins manage pioneers stories" on public.faithful_pioneers_stories;
create policy "Admins manage pioneers stories" on public.faithful_pioneers_stories
  for all to authenticated
  using (exists (
    select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = 'admin'
  ))
  with check (exists (
    select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = 'admin'
  ));

drop policy if exists "Members manage own pioneers progress" on public.faithful_pioneers_progress;
create policy "Members manage own pioneers progress" on public.faithful_pioneers_progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.faithful_pioneers_stories s
      where s.day_number = faithful_pioneers_progress.day_number
        and s.published = true
    )
  );

-- Progress rows are deliberately preserved: deleting a story with existing
-- reading progress is blocked instead of silently erasing members' history.
-- Changing a story's day number updates the related progress references.
-- Before publishing: test member/admin access and deny anonymous access in a
-- separate Supabase project. Never place a service_role/secret key in the app.
