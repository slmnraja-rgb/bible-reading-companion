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

## Research update — 30 December 2026

### Waldensian history: chronology and editorial safeguards
- The Poor of Lyons emerged around 1170, associated with Waldo/Vaudès; early emphases included poverty, preaching, prophecy and Scripture. Their later identity should not be projected unchanged back into the twelfth century.
- By the sixteenth century, Waldensian communities in the Alpine valleys aligned with the Reformation (the 1532 synod is a key turning point). Explain this as a historical development, not proof that their theology and institutions were unchanged since apostolic times.
- The 1655 Piedmont Easter massacre belongs in its own carefully sourced community-history entry. Identify the political setting and the Duke of Savoy's authorities; avoid attributing every act to all Catholics.
- The 1686 expulsion/imprisonment and the 1689 Glorious Return are distinct events. The return involved exiles coming back from Switzerland under Henri Arnaud's leadership. Do not merge these into one generic persecution story.
- Sources: Cambridge University Press, *The Waldensian Dissent* (https://www.cambridge.org/core/books/waldensian-dissent/43EF7E69BA573B254BFB03432E57BF8F); Musée protestant, *A History of the Waldensians* (https://museeprotestant.org/en/notice/a-history-of-the-waldensians/).

### Tamil Christian history: local agency and suffering
- Cambridge's *World Christianities* account identifies Rasa Clarinda and Savarimuthu Pillai's prayer-school work at Palayamkottai, Sathyanathan Pillai's pastoral role, and David Sundaranandam's evangelism among his own people. It also documents violence against some wider Tirunelveli Christian communities, including destruction of chapel-schools and displacement. Attribute that violence to the affected communities unless a source documents an individual episode.
- D. Dennis Hudson's *Protestant Origins in India: Tamil Evangelical Christians 1706–1835* is a major scholarly reference for indigenous Tamil Christian life and Vedanayagam Sastriar. Avoid presenting local Christians as passive recipients of European missionary work.
- Sources: Cambridge Histories extract (https://www.bethanyipcmm.org/wp-content/uploads/2020/10/Volume-5-World-Christianities-C.1815-C.1914-Sheridan-Gilley-Brian-Stanley.pdf#page=500); Routledge book record (https://www.routledge.com/protestant-origins-in-india-tamil-evangelical-christians-1706-1835/hudson/p/book/9781315028163); MDPI academic article (https://www.mdpi.com/2077-1444/12/3/180).

### Tamil Bible translation: recognize Tamil collaborators
- Tamil Virtual University's account records Ziegenbalg's New Testament translation and 1715 printing, Schultze's continuation and Psalms printing in 1724, the whole Bible printing by 1728, and the later contributions of Philip-de-Melho, Fabricius and Rhenius.
- Academic research emphasizes the work of Tamil assistants and scholars, including Peter Malaiyappan, in the translation process. Avoid presenting Bible translation as the achievement of European missionaries alone.
- Be precise about dates and editions: sources differ slightly on whether to date early printing to 1714 or 1715, so use “1714–1715” or explain the printing sequence where appropriate. Do not confuse the historic 1860 Tamil Bible with the user's preferred Tamil Bible Old Version 1957 USFM collection.
- Sources: Tamil Virtual University (https://tamilvu.org/slet/l4330/l4330pd1.jsp?bookid=266&pno=292); Daniel Jeyaraj, *Embodying Memories: Early Bible Translations in Tamil* (https://hira.hope.ac.uk/id/eprint/1022/1/Essay%20Embodying%20Memories%20-%20Daniel%20Jeyaraj.pdf); Cambridge, *Translation and the Materiality of Reading Practices in South Asia* (https://www.cambridge.org/core/journals/itinerario/article/translation-and-the-materiality-of-reading-practices-in-south-asia-the-bible-circulation-and-space/C894A72239651FD2BD4ED7726D9700A2).

### Spiritual-content quality rule
Every entry must move from historical fact to thoughtful reflection without forcing a moral onto the evidence. Distinguish courage from recklessness, forgiveness from excusing abuse, and faithfulness from romanticizing suffering. Where an entry is translation or book history rather than a persecution story, say so plainly and draw its spiritual lesson from Scripture, learning, service, perseverance or access to God's Word.
