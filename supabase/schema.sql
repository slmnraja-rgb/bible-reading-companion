-- Bible Reading Companion database schema
-- Run this file in Supabase SQL Editor after creating a NEW project for this app.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'member' check (role in ('admin','member')),
  created_at timestamptz not null default now()
);

create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  content_type text not null check (content_type in ('devotional','sabbath_school','promise')),
  title_en text not null default '',
  title_ta text not null default '',
  body_en text not null default '',
  body_ta text not null default '',
  content_date date,
  lesson_week text,
  attachment_path text,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reading_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_year integer not null,
  day_number integer not null check (day_number between 1 and 365),
  completed_at timestamptz not null default now(),
  unique(user_id, plan_year, day_number)
);

create table if not exists public.prayer_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  prayer_text text not null,
  answered boolean not null default false,
  answer_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists content_items_type_date_idx on public.content_items(content_type, content_date desc);
create index if not exists prayer_entries_user_created_idx on public.prayer_entries(user_id, created_at desc);
create index if not exists reading_progress_user_year_idx on public.reading_progress(user_id, plan_year);

alter table public.profiles enable row level security;
alter table public.content_items enable row level security;
alter table public.reading_progress enable row level security;
alter table public.prayer_entries enable row level security;

create policy "Profiles readable by owner" on public.profiles for select using (auth.uid() = id);
create policy "Profiles insert own row" on public.profiles for insert to authenticated with check (auth.uid() = id and role = 'member');
-- Profile role is not user-editable; administrators are promoted manually in SQL.

create policy "Published content readable by everyone" on public.content_items for select using (published = true or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
create policy "Admins manage content" on public.content_items for all using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')) with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "Users manage own reading progress" on public.reading_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own prayer entries" on public.prayer_entries for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- After creating your first account, promote the administrator using:
-- update public.profiles set role = 'admin'
-- where id = (select id from auth.users where email = 'slmn.raja@gmail.com');

-- Create a private Storage bucket named 'lesson-files' in Supabase Dashboard.
-- Keep uploaded lesson documents private; grant access through authenticated policies as required.

-- Automatically create a member profile whenever a new user registers.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, role)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', ''), 'member')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Private lesson-file storage. Only administrators may upload/delete;
-- authenticated members may download lesson attachments after signing in.
insert into storage.buckets (id, name, public)
values ('lesson-files', 'lesson-files', false)
on conflict (id) do nothing;

create policy "Signed-in members read lesson files"
on storage.objects for select to authenticated
using (bucket_id = 'lesson-files');

create policy "Admins upload lesson files"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'lesson-files'
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);

create policy "Admins update lesson files"
on storage.objects for update to authenticated
using (
  bucket_id = 'lesson-files'
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
)
with check (
  bucket_id = 'lesson-files'
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);

create policy "Admins delete lesson files"
on storage.objects for delete to authenticated
using (
  bucket_id = 'lesson-files'
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
