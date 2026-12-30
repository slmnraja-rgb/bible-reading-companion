# Faithful Pioneers — parallel research and editorial ledger

Status: working document; NOT a final 365-entry approval. All seed records remain unpublished drafts.

## Workstreams running together
1. Historical audit: verify identity, dates, denomination/context, geography, documented opposition and source quality.
2. Editorial: concise English story, careful Tamil rendering, spiritual lesson and Bible reference.
3. App engineering: reader, progress, admin publishing workflow, security, build and regression tests.
4. Assets: only rights-cleared/public-domain images; no fabricated historical portraits; lazy-load images.

## Source and chronology decisions verified in this research pass

### Tamil Christian history
- Rasa Clarinda: Christian History Institute describes her baptism in 1778 and her support for a Palayamkottai prayer-school with catechist Rayappan. Cambridge History of Christianity provides wider context on local Tamil leadership and violence against some converts. Do not invent a personal persecution episode for Clarinda.
- Sathyanathan Pillai: described as an important Tamil pastor/evangelist and one of Schwartz's Indian disciples. Use careful dates and avoid conflating him with similarly named later figures.
- David Sundaranandam: local evangelist who shared the message among his own people. Violence against some Tirunelveli Christian communities should be described as community context, not automatically as a personal event in his life.
- Source priority: Cambridge scholarly works, university resources, Tamil Virtual University, primary records where available. Christian History Institute is useful secondary material but should be cross-checked.

### Tamil Bible translation history
- Tamil Virtual University records Ziegenbalg's New Testament translation beginning in 1708 and first printed edition in 1715; Old Testament work reached Ruth before his death in 1719.
- Benjamin Schultze continued the Old Testament work; the same source records Psalms printed in 1724 and the whole Bible in 1728.
- Fabricius revised the New Testament (1772) and Old Testament (1777); later editions and revisions must be distinguished.
- Rhenius translated Matthew (1825) and published his Old and New Testament translation in 1831 according to the Tamil Virtual University account.
- Avoid confusing the 1715 first printed Tamil New Testament, the 1728 complete Bible, the Fabricius editions, later Rhenius work, the 1860 revision and the user's preferred Tamil Bible Old Version 1957. The app's scripture quotations must continue to use the user's preferred 1957 USFM source.

## Draft content created in parallel
A structured draft file contains five unpublished entries:
- Day 308 — Rasa Clarinda (biography)
- Day 310 — Sathyanathan Pillai (biography)
- Day 311 — David Sundaranandam (biography)
- Day 326 — first printed Tamil New Testament (translation history)
- Day 327 — completion of the early printed Tamil Bible (translation history)

These are first drafts, not final approved translations. Their source links and caution notes are included in the JSON. All are unpublished. Tamil wording should receive a final language proofread before publication.

## Items still requiring verification
- Recheck the proposed medieval and Reformation lists for obscure or possibly misidentified names (including Agnes Franco, Huguette de la Côte, Raymond de la Côte, Jean of Vienne, Anneke Esaiasdochter, Aefgen Listincx, Margaretha Sattler and Jacques Bonello). Remove any name that cannot be independently documented.
- Add named Indigenous collaborators only where sources establish their role; do not assume shared religious identity.
- Expand Waldensian entries with careful chronology: medieval Poor of Lyon; Alpine communities; 1532 Reformation alignment; Calabria; 1655; 1686; 1689 return. Distinguish distinct authorities and episodes.
- Review every proposed date range against the AD 500–1850 scope. Where a person's life crosses the boundary, include only historically relevant work within the chosen scope and explain it.
- Ensure exactly 365 unique entries only after all categories and duplicates are checked.

## Engineering status
- Feature branch: feature/faithful-pioneers-365
- The main branch and live website have not been changed.
- SQL migration is a separate file and has not been run against the live Supabase project.
- Reader currently fetches published content only; a complete administrator story editor/publishing interface still needs implementation and test.
- A non-deploying GitHub Actions build workflow has been added. A successful run has not yet been observed, so build status remains unverified.
