# Backup and recovery guide

This app stores its source code in GitHub and its live member data in Supabase. These are separate systems and must be backed up separately.

## 1. Source code

- The `main` branch contains the live application source.
- The `backup/stable-2026-12-28` branch is a restore point for the working app as of 28 December 2026.
- Keep all future changes in a feature branch and merge them only after the GitHub Actions build succeeds.
- Never commit Supabase service-role keys, database passwords, access tokens, or private member data.

## 2. Supabase database

The Supabase Free plan does not include automatic daily database backups. Make a regular off-site database export.

On a trusted Windows PC:

1. Install the Supabase CLI and PostgreSQL command-line tools.
2. Sign in with the Supabase CLI.
3. From a secure terminal, run a schema-and-data dump using the official Supabase CLI database dump instructions: https://supabase.com/docs/guides/platform/backup-restore
4. Save the resulting dump in a private folder or encrypted external drive. Do not upload it to this public GitHub repository.
5. Repeat after important changes and at least weekly while the app is actively used.

Do not paste database passwords or connection strings into chat, source files, screenshots, or public repositories.

## 3. Supabase Storage

Database dumps do not contain the actual files stored through Supabase Storage. Keep separate copies of lesson attachments and other uploaded files in a private backup location.

## 4. Recovery

- For code problems, restore from the known-good Git branch or revert the faulty commit.
- For database loss, restore the latest verified database dump using the official Supabase restore guide.
- Restore Storage files separately.
- Test recovery in a separate Supabase project before replacing the live project whenever possible.

## 5. Security checks

- Use only the Supabase anon/publishable key in the browser app. Never expose a service-role key.
- Keep Row Level Security enabled on every table exposed through the Supabase API.
- Keep private prayer entries private by default.
- Restrict profile self-inserts to the `member` role; administrator promotion should remain a deliberate, trusted SQL action. The companion hardening script is `supabase/profile_role_hardening.sql`.
- Review GitHub Dependabot alerts and Supabase Security Advisor findings regularly.
