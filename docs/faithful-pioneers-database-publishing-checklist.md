# Faithful Pioneers — database and publishing release checklist

This feature is developed on `feature/faithful-pioneers-365`. Do not apply its SQL to the live Supabase project until the release is approved and a backup/recovery point is confirmed.

## 1. Database preflight

The migration `supabase/faithful_pioneers.sql` expects the app's existing `public.profiles` table to contain:
- `id`, matching `auth.users.id`
- `role`, with the administrator value exactly `admin`

Before applying the migration, run these read-only checks in the intended Supabase project's SQL Editor:

```sql
select column_name, data_type
from information_schema.columns
where table_schema = 'public'
  and table_name = 'profiles'
  and column_name in ('id', 'role')
order by column_name;

select role, count(*) as profile_count
from public.profiles
group by role
order by role;
```

Confirm both expected columns exist and at least one administrator profile exists. The signed-in administrator's own profile must have `role = 'admin'`; the app uses that exact value to show the admin controls.

## 2. Profile-role security preflight

The existing profile insert policy must not let a user choose their own role. Review `supabase/profiles_role_security_patch.sql` and confirm that the profile INSERT policy requires both the caller's own user ID and `role = 'member'`. The automatic signup trigger creates member profiles; administrator promotion remains a trusted manual database operation.

For a project that already has the older `Profiles insert own row` policy, apply the reviewed patch before enabling Pioneers. This is a separate database change and requires its own backup/review approval. The feature branch change to `supabase/schema.sql` also protects fresh project setup.

## 3. Apply in a test project first

1. Use a separate Supabase test project where possible.
2. Review and run the profile-role security patch if the project has the older insert policy.
3. Review and run `supabase/faithful_pioneers.sql`.
4. Only after the tables and policies are created, review and run `supabase/faithful_pioneers_seed.sql`.
5. The starter seed inserts five unpublished drafts. It does not publish them and does not overwrite an existing day number.
6. Sign in to the app as an administrator and confirm the Story Manager lists those drafts.

Do not put a service-role key in the browser app, GitHub Pages settings, or a public repository.

## 4. Access-control tests

Use separate administrator and ordinary member accounts. Verify all of the following:

- Signed-out / anonymous visitors cannot read either Pioneers table through the API.
- A signed-in member can read published stories only.
- A member cannot read drafts, create/edit/delete stories, or change another member's progress.
- A member can create and remove only their own progress for published stories.
- A member cannot create progress for an unpublished story.
- An administrator can read and manage stories and can read only their own reading-progress rows.
- Deleting a story that has progress is rejected by the foreign-key rule; no reading history is silently deleted.
- Editing a story's day number carries existing progress to the new day number.

The admin screen being visible is not sufficient proof of database security; verify the RLS/API behaviour with both account types.

## 5. Publishing procedure

For each story:

1. Save it as a draft.
2. Check the historical claims against the cited sources. Do not infer persecution or martyrdom without direct evidence.
3. Check the English and Tamil story and spiritual lesson for completeness and accuracy. Have a Tamil reader proofread the Tamil wording.
4. Ensure at least one titled historical source with a URL is present.
5. Select the story again, review the final text, then choose **Publish story** and confirm.
6. Sign in as an ordinary member and verify that the story appears in the reader in both languages.

Choosing **Save as draft** on a published story unpublishes it. The story remains stored; member progress is preserved.

## 6. Release gate

Do not merge the feature branch or apply the production migration until:
- application build and Pioneers structural validation pass on the final commit;
- the migration has been tested against a non-production database with the expected `profiles` schema;
- administrator/member RLS tests pass;
- Tamil proofreading and historical source review are complete for every story being published;
- a current database backup/recovery point is confirmed.

The current starter content is five drafts, not a completed 365-day collection.
