# Faithful Pioneers — rollback and recovery plan

This plan applies only to the proposed Faithful Pioneers database objects. It is not an instruction to run a rollback now.

## Before any production migration

1. Confirm the current Supabase project and repository branch.
2. Create and verify a recoverable database backup/export using the project's supported backup method.
3. Save a copy of the exact migration file and record the deployed Git commit.
4. Do not proceed if the backup is incomplete or cannot be restored.

## Scope of the migration

The Faithful Pioneers migration creates these new objects:

- `public.faithful_pioneers_stories`
- `public.faithful_pioneers_progress`
- `public.set_faithful_pioneers_updated_at()`
- Trigger `faithful_pioneers_set_updated_at` on the stories table
- Indexes and row-level security policies whose names begin with `faithful_pioneers` or the policy names documented in `supabase/faithful_pioneers.sql`

It reads the existing `public.profiles` table for administrator checks. It does not intentionally alter existing Bible-reading, prayer, quiz, reminder, or profile rows.

## If the migration fails part-way

- Stop. Do not repeatedly rerun individual statements without inspecting the database.
- Read the SQL Editor error and inspect which of the listed new objects were created.
- Because the migration is designed to be rerunnable for its own objects, correct the cause and review the complete migration before retrying.
- If uncertain, pause and obtain a database administrator's review.

## If the feature must be removed after successful deployment

1. First disable access to the Pioneers feature in the application release, or roll the application back to the prior known-good version.
2. Export the Pioneers stories and progress if they may be needed later.
3. Confirm that the only objects being removed are the exact Pioneers objects listed above. Never drop `profiles` or any pre-existing application table.
4. Understand that dropping `faithful_pioneers_progress` permanently deletes members' Pioneers reading history, and dropping `faithful_pioneers_stories` permanently deletes the Pioneers content.
5. Have a database administrator prepare and review a targeted rollback SQL script against the actual deployed schema before executing it.
6. Verify that the rest of Bible Reading Companion still works after rollback.

## Important

A GitHub revert does not undo a Supabase database migration. Application rollback and database rollback are separate operations. Never run a destructive rollback merely to hide a feature or fix a frontend problem.
