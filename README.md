# தினமும் வேதாகமம் – Bible Reading Companion

A bilingual (Tamil and English) Bible reading companion for daily personal Bible study and a church community.

**Live app:** https://slmnraja-rgb.github.io/bible-reading-companion/  
**Source code:** https://github.com/slmnraja-rgb/bible-reading-companion

## Current features

- 365-day Bible reading plan with daily chapter references.
- Today page and daily Bible promise.
- Tamil and English interface.
- Morning devotionals and Sabbath School resources.
- Personal prayer journal.
- Daily Bible quiz.
- Reading progress reports.
- January Faithful Pioneers collection, including biographies and clearly identified historical resource entries.
- Member accounts and administrator content-management tools.
- Installable Progressive Web App (PWA) with a cached application shell.
- Optional browser push reminders, when the required notification and server configuration is available.

## Offline availability

The app shell and its built JavaScript/CSS assets are cached by the service worker after a successful online installation/update. The reading-plan schedule can therefore be displayed offline once the app shell has been cached.

The Bible Reader provides **separate optional downloads** for:

- **Tamil:** Tamil Bible Old Version 1957 (Sathiyavedam), from the user's supplied TFBF USFM archive.
- **English:** King James (Authorized) Version, standardized text of 1769, 66-book Protestant canon (`eng-kjv2006`).

Download the language you want while online. The selected Bible text is saved in this browser on this device and can then be read offline. The compressed packages are approximately 1.75 MB for Tamil and 1.31 MB for English. Bible text is not precached with the app shell, and the two languages are stored independently.

**Offline reading does not make the whole app offline.** Account data and features that load or save information through Supabase—including reading progress, prayer entries, shared content and published resources—still require an internet connection. Do not enter or edit data while offline and assume it has synced. The reader displays a reminder about this limitation.

## Technology

- React and Vite
- Supabase (authentication, database and file storage)
- GitHub Actions and GitHub Pages
- Service Worker and PWA manifest

## Development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

The repository's GitHub Actions workflow runs the production build for pull requests and pushes to the main branch.

## Tamil Bible text requirement

For Tamil Bible quotations and any future offline Tamil Bible reader, use the user's preferred **Tamil Bible Old Version 1957 USFM collection**. Preserve the complete verse wording. Do not silently substitute another Tamil translation. If the exact wording has not been verified, show a source link or clearly label the text as a paraphrase rather than presenting it as a Bible quotation.

## Data safety and recovery

The source code in GitHub and member data in Supabase are separate and need separate backups. Follow [BACKUP_AND_RECOVERY.md](./BACKUP_AND_RECOVERY.md) before making recovery or database changes. Never commit passwords, database credentials, service-role keys, private prayer entries or member data to this public repository.
