-- Daily Bible Quiz: shared bilingual questions with private member scores.
-- Run once in Supabase SQL Editor.

create table if not exists public.daily_quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_date date not null,
  question_en text not null,
  question_ta text not null,
  options_en jsonb not null check (jsonb_typeof(options_en) = 'array'),
  options_ta jsonb not null check (jsonb_typeof(options_ta) = 'array'),
  bible_reference text not null default '',
  sort_order smallint not null default 1 check (sort_order between 1 and 20),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  unique (quiz_date, sort_order)
);

create table if not exists public.daily_quiz_answer_keys (
  question_id uuid primary key references public.daily_quiz_questions(id) on delete cascade,
  correct_option text not null,
  explanation_en text not null,
  explanation_ta text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.daily_quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quiz_date date not null,
  answers jsonb not null,
  score smallint not null check (score >= 0),
  total_questions smallint not null check (total_questions > 0),
  submitted_at timestamptz not null default now(),
  unique (user_id, quiz_date)
);

alter table public.daily_quiz_questions enable row level security;
alter table public.daily_quiz_answer_keys enable row level security;
alter table public.daily_quiz_attempts enable row level security;

grant select, insert, update, delete on public.daily_quiz_questions to authenticated;
grant select, insert, update, delete on public.daily_quiz_answer_keys to authenticated;
grant select on public.daily_quiz_attempts to authenticated;

drop policy if exists "Members read published daily quiz questions" on public.daily_quiz_questions;
create policy "Members read published daily quiz questions"
on public.daily_quiz_questions for select to authenticated
using (
  published = true
  or exists (select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);

drop policy if exists "Admins manage daily quiz questions" on public.daily_quiz_questions;
create policy "Admins manage daily quiz questions"
on public.daily_quiz_questions for all to authenticated
using (exists (select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'))
with check (exists (select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'));

drop policy if exists "Admins manage daily quiz answer keys" on public.daily_quiz_answer_keys;
create policy "Admins manage daily quiz answer keys"
on public.daily_quiz_answer_keys for all to authenticated
using (exists (select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'))
with check (exists (select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'));

drop policy if exists "Members read only their own quiz attempts" on public.daily_quiz_attempts;
create policy "Members read only their own quiz attempts"
on public.daily_quiz_attempts for select to authenticated
using (user_id = auth.uid());

create or replace function public.submit_daily_bible_quiz(p_quiz_date date, p_answers jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_today date := (now() at time zone 'Asia/Kolkata')::date;
  v_question record;
  v_answer jsonb;
  v_selected text;
  v_score integer := 0;
  v_total integer := 0;
  v_results jsonb := '[]'::jsonb;
begin
  if v_user_id is null then
    raise exception 'You must be signed in to submit the quiz.';
  end if;
  if p_quiz_date <> v_today then
    raise exception 'Only today''s quiz can be submitted.';
  end if;
  if jsonb_typeof(p_answers) <> 'array' then
    raise exception 'Answers must be supplied as a list.';
  end if;
  if exists (select 1 from public.daily_quiz_attempts where user_id = v_user_id and quiz_date = p_quiz_date) then
    raise exception 'You have already submitted today''s quiz.';
  end if;

  for v_question in
    select q.id, q.bible_reference, k.correct_option, k.explanation_en, k.explanation_ta
    from public.daily_quiz_questions q
    join public.daily_quiz_answer_keys k on k.question_id = q.id
    where q.quiz_date = p_quiz_date and q.published = true
    order by q.sort_order
  loop
    v_total := v_total + 1;
    select a.value into v_answer
    from jsonb_array_elements(p_answers) a(value)
    where a.value->>'question_id' = v_question.id::text
    limit 1;
    v_selected := v_answer->>'option_id';
    if v_selected is null then
      raise exception 'Please answer every question before submitting.';
    end if;
    if v_selected = v_question.correct_option then
      v_score := v_score + 1;
    end if;
    v_results := v_results || jsonb_build_array(jsonb_build_object(
      'question_id', v_question.id,
      'selected_option', v_selected,
      'correct_option', v_question.correct_option,
      'bible_reference', v_question.bible_reference,
      'explanation_en', v_question.explanation_en,
      'explanation_ta', v_question.explanation_ta
    ));
  end loop;

  if v_total <> 5 or jsonb_array_length(p_answers) <> 5 then
    raise exception 'Today''s quiz must contain exactly five answered questions.';
  end if;

  insert into public.daily_quiz_attempts(user_id, quiz_date, answers, score, total_questions)
  values (v_user_id, p_quiz_date, p_answers, v_score, v_total);

  return jsonb_build_object('score', v_score, 'total', v_total, 'results', v_results);
end;
$$;

revoke all on function public.submit_daily_bible_quiz(date, jsonb) from public;
grant execute on function public.submit_daily_bible_quiz(date, jsonb) to authenticated;
