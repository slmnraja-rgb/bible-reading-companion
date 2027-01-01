# Offline Bible text sources

This document records the text editions used by the optional offline Bible reader. The build generates compressed reader packages from the source USFM archives after checking their SHA-256 hashes and validating the complete book/chapter/verse structure.

## English: King James Version (KJV)

- Edition: King James (Authorized) Version, standardized text of 1769.
- Canon: protocanon / 66-book Protestant canon.
- Provider: eBible.org, supplied courtesy of Crosswire Bible Society and eBible.org.
- Edition details and permissions: https://ebible.org/details.php?id=engkjv
- USFM source archive: https://ebible.org/Scriptures/eng-kjv2006_usfm.zip
- Source page last-updated date shown by provider: 15 November 2026.
- Rights note: eBible.org identifies this edition as public domain outside the United Kingdom. Its page notes that the historic Letters Patent affect printing or importing printed copies in the UK. Re-check the provider's current permissions page before redistribution in other jurisdictions.

The eBible.org package description says the 1769-standardised text has Strong's numbers added. The app's reader should parse the source carefully and avoid displaying Strong's numbers as part of ordinary verse text. Preserve verse wording and punctuation. Add clear attribution in the app's About / Bible edition information.

## Tamil

- Edition: Tamil Bible Old Version 1957 (Sathiyavedam), printed by the Bible Society of India and Ceylon in 1957.
- Source: TFBF's `Bible-Tamil-Sathiyavedam-1957` repository: https://github.com/tfbf/Bible-Tamil-Sathiyavedam-1957
- Source archive SHA-256 (the archive supplied by the user): `02e5880945a15b59a6d32de1b01e2f5423a5d7919225cf588aade2f8c53f183c`.
- The source README identifies the 1957 text as public domain in India and says TFBF volunteers digitized it from scans. The repository includes an MIT licence for its transcription/software materials; retain attribution and re-check the source terms before redistribution outside India.
- The user's supplied archive was inspected: 66 USFM books, 1,189 chapters and 31,102 verse markers. The parser checks sequential chapter and verse numbering and rejects empty or unparsed verses.

## Verified package and build details

- KJV archive SHA-256 (the archive supplied by the user): `66d1480f2ce891547d0006cde812eafca759876d74d928b161770475a1e2e56e`.
- Both source archives were inspected and contain 66 USFM books, 1,189 chapters and 31,102 verse markers.
- The build parser checks the archive hashes before parsing, checks the reading-plan chapter count for every book, requires sequential verse numbers, rejects verse bridges pending manual review, and checks that no verse is empty or still contains Strong's metadata.
- The generated JSON packages are gzip-compressed. Approximate sizes measured from the supplied archives: Tamil 1.75 MB; English 1.31 MB.
- The browser stores the compressed package in IndexedDB on the current device. Each language can be downloaded or removed independently.

## Implementation safeguards

1. Keep Bible text as a separate, versioned content dataset, not mixed into reading-plan schedule logic.
2. Keep the initial JavaScript bundle and app-shell cache independent of Bible text downloads.
3. Never replace or clear existing reading progress, prayer entries, or account data while adding Bible text.
4. Do not claim that Supabase-backed progress, prayers, accounts or shared content work offline.
5. Keep clear source/version attribution with the reader.
