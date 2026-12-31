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
- Reader fetches published content only; the admin story editor supports draft creation, editing, publishing, and draft deletion.
- The reader supports English/Tamil display, category filtering, text search, source links, lazy-loaded HTTPS images, and per-user reading progress.
- Automated GitHub Actions build checks passed on commit 44fceef2d48a82c4e73b46fccaa7edf3781bc6f7. A structural validator for the starter draft JSON has since been added to CI; its latest run is pending.
- Automated build success does not replace manual browser, database/RLS, or member/admin end-to-end testing.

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
- Sources: Cambridge Histories extract (https://www.bethanyipcmm.org/wp-content/uploads/2020/10/Volume-5-World-Christianities-C.1815-C.1914-Sheridan-Gilley-Brian-Stanley.pdf#page=500); Routledge book record (https://www.routledge.com/Protestant-Origins-in-India-Tamil-Evangelical-Christians-1706-1835/Hudson/p/book/9780700712441); MDPI academic article (https://www.mdpi.com/2077-1444/12/3/180).

### Tamil Bible translation: recognize Tamil collaborators
- Tamil Virtual University's account records Ziegenbalg's New Testament translation and 1715 printing, Schultze's continuation and Psalms printing in 1724, the whole Bible printing by 1728, and the later contributions of Philip-de-Melho, Fabricius and Rhenius.
- Academic research emphasizes the work of Tamil assistants and scholars, including Peter Malaiyappan, in the translation process. Avoid presenting Bible translation as the achievement of European missionaries alone.
- Be precise about dates and editions: sources differ slightly on whether to date early printing to 1714 or 1715, so use “1714–1715” or explain the printing sequence where appropriate. Do not confuse the historic 1860 Tamil Bible with the user's preferred Tamil Bible Old Version 1957 USFM collection.
- Sources: Tamil Virtual University (https://tamilvu.org/slet/l4330/l4330pd1.jsp?bookid=266&pno=292); Daniel Jeyaraj, *Embodying Memories: Early Bible Translations in Tamil* (https://hira.hope.ac.uk/id/eprint/1022/1/Essay%20Embodying%20Memories%20-%20Daniel%20Jeyaraj.pdf); Cambridge, *Translation and the Materiality of Reading Practices in South Asia* (https://www.cambridge.org/core/journals/itinerario/article/translation-and-the-materiality-of-reading-practices-in-south-asia-the-bible-circulation-and-space/C894A72239651FD2BD4ED7726D9700A2).

### Spiritual-content quality rule
Every entry must move from historical fact to thoughtful reflection without forcing a moral onto the evidence. Distinguish courage from recklessness, forgiveness from excusing abuse, and faithfulness from romanticizing suffering. Where an entry is translation or book history rather than a persecution story, say so plainly and draw its spiritual lesson from Scripture, learning, service, perseverance or access to God's Word.

### Research update — additional verified candidates (30 December 2026)

#### Tamil Bible translation: Peter Malaiyappan
- Daniel Jeyaraj's scholarly study identifies Peter Malaiyappan as Ziegenbalg's assistant in the Tamil New Testament translation process, alongside other Tamil teachers, translators and dialogue partners. This is strong evidence for a distinct **translation-history** entry or a carefully scoped biography.
- Do not inflate the evidence into a claim that Malaiyappan alone translated the New Testament, or assign him a personal persecution story without a source.
- Source: Daniel Jeyaraj, *Embodying Memories: Early Bible Translations in Tamil* (https://hira.hope.ac.uk/id/eprint/1022/1/Essay%20Embodying%20Memories%20-%20Daniel%20Jeyaraj.pdf).

#### Tamil Christian literature: Vedanayagam Sastriar
- Sources identify Vedanayagam Sastriar (1774–1864) as a major Tamil Christian poet, teacher and writer associated with Christian Friedrich Schwartz and the Thanjavur court. His works used Tamil literary forms and musical idioms to express Christian themes; examples include *Bethlehem Kuravanji* and devotional poetry.
- For the AD 500–1850 calendar, include only work and events before 1850, while noting that his life continued beyond the period if necessary. His influence after 1850 may be mentioned briefly as legacy, not treated as an in-scope event.
- Cambridge's *World Christianities* chapter also records that Sastriar defended his community's customs in debates with European missionaries and that Tanjore Christians were publicly flogged in a dispute over caste practices. Do not imply that Sastriar himself was flogged; the source attributes the flogging to the community.
- This entry should be spiritually reflective without concealing the difficult history of caste and Christian community life.
- Sources: Cambridge Histories, *World Christianities C.1815–C.1914* (https://www.bethanyipcmm.org/wp-content/uploads/2020/10/Volume-5-World-Christianities-C.1815-C.1914-Sheridan-Gilley-Brian-Stanley.pdf#page=500); D. Rajarigam, “Theological Content in the Tamil Christian Poetical Works” (https://biblicalstudies.org.uk/pdf/ijt/11-4_130.pdf); Vedanayagam Sastriar digital works archive (https://www.sastriar.org/vedanayagamsastriar).

#### Waldensian communities in Calabria — separate from the Piedmont episodes
- Waldensian communities also existed in Calabria. After contact with Reformation movements and the 1532 Chanforan synod, some communities became more publicly identified with Reformed Protestantism. In 1560, inquisitorial and secular authorities violently suppressed these communities.
- Jacques Bonello and Giovanni Luigi Pascale are named pastors associated with the episode; verify individual biographies independently before assigning them separate days. The Calabria community history can be a separate entry from the 1655 Piedmont massacre and the 1686–1689 expulsion/return.
- Attribute responsibility to the specific inquisitorial, ecclesiastical and political authorities documented by the sources; avoid blaming all Catholics collectively.
- Sources: Musée protestant, *A History of the Waldensians* (https://museeprotestant.org/en/notice/a-history-of-the-waldensians/); University of Teramo Digital History and Cultural Heritage, *The Waldensian community in Calabria* (https://digitalhistory.unite.it/en/territories/regional-routes/calabria/montalto-uffugo/the-waldensian-community-in-calabria/); Cambridge, “A Waldensian Pastor Between the Confessional Myth and National Genealogy” (https://www.cambridge.org/core/journals/church-history/article/waldensian-pastor-between-the-confessional-myth-and-national-genealogy-history-and-religious-reform-in-emilio-comba-18391904/CE2A8986AEBBBF6F815960603D7C2048).

#### Calendar and evidence decision
- These are research candidates, not yet numbered or publishable daily entries. Do not assign permanent day numbers until all candidate entries have been deduplicated and the 365-day calendar has been audited.
- A candidate may be a biography, community history or translation-history entry; preserve that label in the final app.
- The sources establish a historical foundation but do not automatically establish every detail needed for a complete bilingual devotional story. Keep uncertain personal details out, and require Tamil proofreading before publication.

### Research update — indigenous Tamil Christian leaders and writers (30 December 2026)

#### Rajanaiken / Rayanayakkan (1700–1771)
- A scholarly article in *Religions* (MDPI, 2021) identifies Rajanaiken (also spelled Rayanayakkan or Rajanaikkan) as an Indian Protestant leader shaped by the Tranquebar mission. It describes him as a professional soldier who encountered the mission while in the region, bought and studied a Tamil New Testament, and later helped establish a foundation for Schwartz's work in Tanjore.
- This is a promising **biography** candidate that highlights local initiative and the agency of an Indian Christian leader. Verify details against the cited specialist studies by Daniel Jeyaraj and John C. B. Webster before final publication. Do not invent a conversion scene or persecution account.
- Source: *Religions* 12, no. 3 (2021), “Dalit Theology and Indian Christian History in Dialogue” (https://www.mdpi.com/2077-1444/12/3/180).

#### Maharasan Vedamanickam (late eighteenth–early nineteenth century)
- The same scholarly article names Maharasan Vedamanickam among the Indian Christian leaders trained in the Schwartz network who served in Tirunelveli and Travancore. A specialist historical account of Avarna and Adivasi Christian movements describes his work in Travancore and documents severe violence against some newly converted Avarna communities, including assaults, theft, forced labour, destruction of homes and abuse of women.
- The community suffering is historically important, but individual incidents must not be attributed to Vedamanickam personally unless a source explicitly connects him to them. Treat this as a **biography** plus a separately sourced **community history** entry if the final calendar has room.
- Sources: *Religions* 12, no. 3 (2021) (https://www.mdpi.com/2077-1444/12/3/180); “Avarna and Adivasi Christians and Missions: A Paradigm for Understanding Christian Movements in India” (https://www.researchgate.net/publication/291384033_Avarna_and_Adivasi_Christians_and_Missions_A_Paradigm_for_Understanding_Christian_Movements_in_India). The latter is a research-hosted copy; locate and cite the original publication before publication-quality use.

#### Vedanayagam Sastriar (1774–1864)
- Routledge's record for D. Dennis Hudson's scholarly monograph describes Sastriar's early career and his role in the development of an indigenous Tamil Protestant tradition. Cambridge's *World Christianities* chapter describes his Tamil literary work, use of familiar Tamil musical forms, and the controversy over caste customs within the Tanjore Christian congregation.
- D. Rajarigam's study identifies works composed within the AD 500–1850 scope, including *Perinbakadal* (1813), *Balasarithiram* (1821), *Gnanavula* (1837), and *The Last Judgment* (1844). Use only pre-1850 works as the entry's historical focus; note his death in 1864 as a boundary-crossing biographical fact.
- A community was publicly flogged in the caste dispute, according to the Cambridge account; do not state that Sastriar himself was flogged. Explain the conflict accurately, including his defence of inherited customs and the criticism of caste discrimination.
- Sources: D. Dennis Hudson, *Protestant Origins in India: Tamil Evangelical Christians 1706–1835* (Routledge, https://www.routledge.com/Genealogy-of-the-South-Indian-Deities-An-English-Translation-of-Bartho/Jeyaraj/p/book/9780700712441); Cambridge Histories, *World Christianities C.1815–C.1914* (https://www.bethanyipcmm.org/wp-content/uploads/2020/10/Volume-5-World-Christianities-C.1815-C.1914-Sheridan-Gilley-Brian-Stanley.pdf#page=500); D. Rajarigam, “Theological Content in the Tamil Christian Poetical Works” (https://biblicalstudies.org.uk/pdf/ijt/11-4_130.pdf).

#### Evidence and editorial safeguards
- These sources establish a credible candidate pool, not yet finished devotional stories. Before publishing, verify transliteration, dates, names and local place references against specialist works; have Tamil drafts reviewed by a fluent editor.
- Where a source describes collective persecution, identify the affected community and the responsible landlords, officials or institutions as precisely as possible. Never transfer community suffering to a named individual without direct evidence.
- Spiritual reflection should acknowledge both the creativity and agency of Tamil Christians and the unresolved social tensions within Christian communities; avoid portraying the past as either uniformly heroic or uniformly oppressive.

### Research update — stronger individual evidence and source cross-checks (30 December 2026)

#### Rajanaiken: ministry, literacy and caste exclusion
- The 2021 *Religions* scholarly article gives a fuller account: Rajanaiken (1700–1771), a Paraiyar Christian and former professional soldier, obtained and studied a Tamil New Testament, returned to Tanjore, and persuaded the king to permit European mission personnel to enter. He became an evangelist. Missionaries considered ordaining him but chose a higher-caste Christian, Aaron, because they feared Rajanaiken would not be accepted by other Indian Christians. Rajanaiken nevertheless continued his ministry.
- This is a powerful documented reflection on Scripture, local initiative and the contradiction between Christian proclamation and caste prejudice. Do not turn this into an invented martyrdom or physical persecution narrative. His exclusion from ordination is the documented injustice in this account.
- Source: “Dalit Theology and Indian Christian History in Dialogue,” *Religions* 12 (2021), https://www.mdpi.com/2077-1444/12/3/180; see also the same article's PDF, https://res.mdpi.com/d_attachment/religions/religions-12-00180/article_deploy/religions-12-00180-v2.pdf.

#### Maharasan Vedamanickam: a documented threat to his life
- A digitized nineteenth-century account of the London Mission in Travancore reports that during the 1809 conflict between the Dewan and the British, a group of Sudras allegedly plotted to kill Vethamanickam, accusing him of bringing the English into the country. A friendly neighbour warned him; he escaped to the mountains and hid until the danger passed.
- This is a specific individual threat and may be included in a biography with clear attribution to the historical account. It is not evidence that he was killed or physically tortured. The account is retrospective and uses period terminology; explain the political context carefully and avoid repeating caste labels as neutral descriptions.
- His dates are given as 1763–1827 in the 2017 Lutheran Mission Matters article; the older narrative confirms his activity and survival after the 1809 threat. Reconcile variants in baptism and arrival dates before finalising the timeline.
- Sources: *The Land of Charity: A Descriptive Account of Travancore and Its People* (digitized historical account, relevant chapter, https://www.rarebooksocietyofindia.org/book_archive/196174216674_10152112262136675.pdf#page=285); Christudas, “Conversion of Maharasan,” *Lutheran Mission Matters* 25, no. 2 (2017), https://lsfm.global/uploads/files/LMM_11-17_Christudas.pdf#page=5; CSI Kanyakumari Diocese, historical overview, https://csikkd.org/history-2/.

#### Vedanayagam Sastriar: pre-1850 works
- D. Rajarigam's study lists *Perinbakadal* (1813), *Balasarithiram* (1821), *Gnanavula* (1837), and *The Last Judgment* (1844) among Sastriar's works. These dates make it possible to keep the calendar entry within the AD 500–1850 scope even though his life continued until 1864.
- Cambridge's *World Christianities* account documents both his creative use of Tamil literary forms and the painful caste dispute in Tanjore. It says Tanjore Christians were publicly flogged after refusing to abandon caste practices; do not state that Sastriar himself was flogged. His defence of inherited customs and the criticism of caste discrimination should both be represented.
- Sources: D. Rajarigam, https://biblicalstudies.org.uk/pdf/ijt/11-4_130.pdf; Cambridge Histories, https://www.bethanyipcmm.org/wp-content/uploads/2020/10/Volume-5-World-Christianities-C.1815-C.1914-Sheridan-Gilley-Brian-Stanley.pdf#page=500; Sastriar digitized works archive, https://www.sastriar.org/vedanayagamsastriar.

#### Source quality note
- Use academic and institutional sources for core claims. Church histories and digitized older narratives can add local detail, but label their perspective and cross-check dates. A ResearchGate-hosted text is a discovery lead, not a substitute for locating and citing the original publication.

### Engineering status correction — 30 December 2026
- The bilingual story reader and administrator story editor are now implemented on the feature branch. The editor supports draft save, edit, publish and deletion of unpublished drafts; this is code-level status, not a claim that the feature has passed end-to-end testing.
- The reader fetches published stories only, and images are loaded only when a story is opened. Per-user reading progress is stored separately.
- The SQL migration remains a review artifact only. It has not been applied to the production Supabase project.
- Pull request #83 remains open and in draft state. It has not been merged; the live app and main remain unchanged.
- GitHub Actions has created build jobs for the feature branch, but the observed runs/checks are still queued. No successful build has been verified yet. Do not describe the build as passed until GitHub reports a completed successful run.
- package-lock.json is not present in the branch at this point. The current workflow uses npm install with the package manifest's latest dependency ranges; this makes the build less reproducible than a lockfile-based install. Before release, pin dependencies and commit a lockfile, then use npm ci in CI after validating the selected versions.
- Remaining release gates: successful clean build; browser/device smoke test; bilingual content proofread; separate Supabase test project and RLS verification; user approval before any production migration or merge.


### Additional Waldensian research — 30 December 2026

#### Henri Arnaud (1643–1721): pastor, exile and the Glorious Return
- The American Waldensian Society's biographical account identifies Arnaud as a Waldensian pastor from 1670 to 1698. It describes the 1686 expulsion and imprisonment of Waldensians under the Duke of Savoy, the survivors' exile, and Arnaud's leadership in the 1689 return to the valleys. It also notes that he and other Waldensians were exiled again in 1698 and that he later served Waldensian refugee communities in Germany.
- The Musée protestant's institutional history independently confirms the 1686 decree against Waldensian pastors and public worship, the imprisonment and flight of survivors, and the 1689 return. Use this institutional account for the broad chronology.
- Editorial balance: Arnaud's decision to support armed resistance is historically significant and contested. Do not present him as a pacifist, nor glorify violence. Explain the context as a community resisting coercive expulsion and religious suppression; distinguish defence of a persecuted community from an uncomplicated ideal of warfare.
- Suitable category: Biography. Keep the 1686 persecution and later exile accurately attributed to the community and Arnaud's documented leadership; do not claim he personally endured every hardship suffered by imprisoned families.
- Sources: American Waldensian Society, “Henri Arnaud,” https://www.waldensian.org/history/henri-arnaud/; Musée protestant, “A History of the Waldensians,” https://museeprotestant.org/en/notice/a-history-of-the-waldensians/; Cambridge University Press, Gabriel Audisio, *The Waldensian Dissent: Persecution and Survival, c. 1170–c. 1570*, https://www.cambridge.org/core/books/waldensian-dissent/43EF7E69BA573B254BFB03432E57BF8F.

#### Josué Janavel: local Waldensian resistance leader after 1655
- A Waldensian historical overview identifies Janavel as a local farmer who became a leader of resistance after the 1655 Piedmont crisis. The same account notes that he and his followers were ultimately exiled. This provides a promising individual story about a lay believer rather than another missionary or pastor.
- Research status: candidate for a future biography, not yet ready for publication. The current source is a denominational historical overview rather than a critical scholarly biography. Seek independent academic or archival corroboration for his dates, family background, and later life before assigning a final calendar day.
- Editorial safeguards: do not turn the 1655 violence into a tactical narrative or repeat graphic details. Keep the focus on the community's religious vulnerability, Janavel's leadership, the consequences of exile, and the moral complexity of armed resistance.
- Source lead: *The Plague* / Waldensian history PDF, https://www.waldensian.info/other-documents/WaldensianHistory.pdf (section on the Piedmont crisis and Janavel).

#### Waldensian chronology and identity — reinforcement
- Cambridge scholarship describes the movement's emergence among the Poor of Lyons around 1170 and its later survival through dispersed networks. It also cautions against claiming an unchanged apostolic identity: the surviving Alpine Waldensians adopted the Reformation in 1532 and entered wider Protestant networks.
- A Cambridge *Church History* article summarises the current scholarly consensus: twelfth-century Lyon origins; later refuge in Alpine valleys, Calabria and southern Germany; Reformation alignment in 1532; and later oppression by both French and Savoyard authorities.
- Sources: Gabriel Audisio, Cambridge University Press, https://www.cambridge.org/core/books/waldensian-dissent/43EF7E69BA573B254BFB03432E57BF8F; “A Waldensian Pastor Between the Confessional Myth and National Genealogy,” *Church History*, https://www.cambridge.org/core/journals/church-history/article/waldensian-pastor-between-the-confessional-myth-and-national-genealogy-history-and-religious-reform-in-emilio-comba-18391904/CE2A8986AEBBBF6F815960603D7C2048.



### Research update — early Tamil Christian texts and translation collaborators (30 December 2026)

#### Henrique Henriques (1520–1600): early Tamil Christian printing
- Recent specialist scholarship identifies the Jesuit Henrique Henriques as an early European missionary who learned Tamil and translated Christian catechetical texts. His *Tampirāṉ Vaṇakkam* (1578), a Tamil rendering of Christian doctrine, is widely identified as the first printed book in Tamil. A second catechism, *Kirīcittiyāṉi Vaṇakkam*, followed in 1579.
- This is a **Bible and Christian literature history** candidate, not a Protestant biography. Label the Catholic/Jesuit context clearly and avoid implying that this was a Bible translation. The significance is the early use of Tamil in print and the development of Tamil Christian literature.
- Sources: Springer scholarly chapter, “Ñāṉa Upatēcam: The Teaching of (Religious) Knowledge,” https://link.springer.com/chapter/10.1007/978-3-662-72538-2_14; *Humanities and Social Sciences Communications* academic article on early modern Tamil translation, https://www.nature.com/articles/s41599-020-00566-z.

#### Bartholomäus Ziegenbalg (1682–1719): translation with Tamil partners
- Boston University's History of Missiology biography records Ziegenbalg's arrival at Tranquebar in 1706, his learning of Tamil, his grammar and dictionary work, schools for boys and girls, training of Indian assistants, and his Tamil New Testament translation. It says the New Testament was printed in 1715 and that his Old Testament work reached Ruth before his death.
- Academic work on early Bible translation in Tamil identifies Tamil assistants and language partners, including Peter Malaiyappan, as essential collaborators. Tell the story as a shared scholarly and linguistic effort, not a solitary European achievement.
- Sources: Boston University, History of Missiology, “Ziegenbalg, Bartholomäus (1682–1719),” https://www.bu.edu/missiology/missionary-biography/w-x-y-z/ziegenbalg-bartholomaus-1682-1719/; Daniel Jeyaraj, *Embodying Memories: Early Bible Translations in Tamil*, https://hira.hope.ac.uk/id/eprint/1022/1/Essay%20Embodying%20Memories%20-%20Daniel%20Jeyaraj.pdf; Cambridge University Press, “A Survey of Tamil Christian Writings in European Libraries,” https://www.cambridge.org/core/journals/journal-of-the-royal-asiatic-society/article/abs/survey-of-tamil-christian-writings-in-european-libraries/3DAF4728BB8367954920A714AE1B4843.
- Date caution: sources vary in how they describe the beginning and printing sequence of the translation (1714/1715). For a concise entry, say “the Tamil New Testament was printed in 1715” and reserve the detailed printing chronology for a translation-history note.

#### Editorial implications for the 365-day collection
- Include both Catholic and Protestant Tamil Christian literary history. The app should not silently equate “Christian pioneer” with “Protestant pioneer.”
- Distinguish catechisms, devotional works, New Testament translation, complete Bible printing and later revisions. These are different historical achievements and should not be collapsed into one vague “first Tamil Bible” claim.
- Tamil-language collaborators must be named when sources identify them. Where individual biographies are thin, use a clearly labelled translation-history entry rather than inventing personal details.
- These are research candidates only. Do not assign permanent day numbers until the complete candidate list is deduplicated and the 365-day calendar is audited.


### Research update — bibliographic correction and build verification (31 December 2026)

- Corrected the Routledge link for D. Dennis Hudson's *Protestant Origins in India: Tamil Evangelical Christians, 1706–1835*. The previously recorded URL resolved to an unrelated book. The corrected publisher record identifies Hudson's book and describes its study of Tamil Evangelical communities and the early career of Vedanayagam Sastri. A digitised publisher preview confirms the original 2000 publication details and later Routledge reissue. This correction matters because the book is a key scholarly source for indigenous Tamil Christian history.
- Bibliographic cross-check: the publisher record and Google Books catalogue agree on the title, author and subject; the 2000 Eerdmans edition is separately catalogued. Use the publisher record as the primary bibliographic link, not the previously incorrect URL.
- Engineering verification: GitHub Actions completed successfully for both “Validate Faithful Pioneers feature” and “Validate application” on feature-branch head 9595cf9f4ce0c0eff59d5a91212e9b5d2459420e. This establishes that the configured automated build checks passed for that commit. It does not replace manual browser, accessibility, database/RLS or production migration testing.
- Safety boundary unchanged: PR #83 remains draft and unmerged; production site and Supabase migration remain untouched.


### Research update — Tamil translation collaborators and chronology (31 December 2026)

#### Peter Malaiyappan: strengthen the evidence, but keep the story modest
- Daniel Jeyaraj's study, *Embodying Memories: Early Bible Translations in Tranquebar and Serampore*, explicitly names Peter Malaiyappan as Ziegenbalg's assistant in the translation environment, alongside Alagappan (translator), Tamil teachers, schoolchildren, converts and other dialogue partners. It also describes Benjamin Schultze consulting knowledgeable Tamils, dictating a Tamil draft to Malaiyappan, and listening as he read it aloud so the meaning and comprehensibility could be assessed; Schultze sometimes sought a Brahmin scholar's help when doubts remained.
- This is sufficient to support a carefully scoped translation-history entry about Tamil collaboration, not a claim that Malaiyappan independently translated the Bible or that he was the sole author of a particular book. The evidence currently reviewed does not establish his birth/death dates, personal suffering, or a detailed independent biography. Keep the entry labelled **Bible Translation / Tamil Collaborator** unless further primary records support a biography.
- The article also notes other Tamil participants by name, including Alagappan, Ganapati Vāttiyār, Cepperumāl, Timothy Kudiyān and a blind teacher whose name is not supplied in the passage. Include names only with their documented roles; do not turn unnamed participants into invented biographies.

#### Important chronology nuance for Ziegenbalg's Old Testament work
- Jeyaraj's account says that by his death in February 1719, Ziegenbalg had translated the Old Testament from Genesis to Joshua. The Tamil Virtual University account previously consulted describes a different extent (Genesis through Ruth). These accounts are not identical. Until the discrepancy is resolved against manuscript/catalogue evidence, the app should avoid specifying the exact final Old Testament book reached and instead say that Ziegenbalg had begun substantial Old Testament translation before his death, with successors continuing and revising the work.
- Jeyaraj dates the start of New Testament translation to 17 October 1708; a first draft was completed 31 March 1711; the four Gospels and Acts were printed 25 September 1714; the entire New Testament was printed by September 1715. This sequence helps explain why sources sometimes give 1714 or 1715 as the “first printed” date: the initial portions appeared in 1714, while the complete New Testament was in print by 1715.
- Schultze and Christoph Theodosius Walther revised and continued the work. Jeyaraj describes Schultze's method of consulting multiple European versions and Tamil scholars, dictating Tamil to Malaiyappan and checking it through oral reading and comprehension. Fabricius and later successors revised the texts; Jeyaraj calls the 1758–1777 period the “Golden Translation” period.
- Editorial safeguard: do not frame this as a lone European achievement. Equally, do not erase the named European translators and editors. The accurate story is a sustained, cross-cultural translation process involving named Tamil collaborators, teachers, readers and scholars.

Primary research reference: Daniel Jeyaraj, *Embodying Memories: Early Bible Translations in Tranquebar and Serampore*, especially pp. 3–8 of the PDF (https://hira.hope.ac.uk/id/eprint/1022/1/Essay%20Embodying%20Memories%20-%20Daniel%20Jeyaraj.pdf).


### Research update — Waldensian chronology and episode separation (31 December 2026)

#### 1532: Chanforan as a turning point, not an instant or total identity change
- The American Waldensian Society's account notes that the label “Synod of Chanforan” was applied retrospectively in 1847 to the 1532 meeting; the surviving record describes propositions disputed at Angrogna. The scholarly MDPI study likewise cautions that the meeting was a turning point in a gradual process, not an instantaneous, complete adoption of every Reformed doctrine and structure.
- Editorial wording: “In 1532, Alpine Waldensian leaders met with Swiss reformers at Chanforan/Angrogna. Their discussions began a closer alignment with the Reformation that developed over time.” Avoid “the Waldensians became Protestants overnight” and avoid presenting medieval Waldensianism as identical to later Protestantism.
- Sources: American Waldensian Society, https://www.waldensian.org/history/encounters-with-the-reformation-in-the-1530s/; *Religions* 14 (2023), “From Heretical Beggars to Protestant Organizers,” https://www.mdpi.com/2077-1444/14/1/4; Cambridge, “A Waldensian Pastor Between the Confessional Myth and National Genealogy,” https://www.cambridge.org/core/journals/church-history/article/waldensian-pastor-between-the-confessional-myth-and-national-genealogy-history-and-religious-reform-in-emilio-comba-18391904/CE2A8986AEBBBF6F815960603D7C2048.

#### Calabria: a distinct community episode, with a date discrepancy to resolve
- The Musée protestant overview dates the Inquisition's campaign in Calabria to 1560 and names pastors Jacques Bonello and Giovanni Luigi Pascale. The University of Teramo's digital history page describes the violent suppression and Pascale's execution in Rome, while a 2023 scholarly chapter in a Renaissance companion describes the combined secular/ecclesiastical campaign and massacre in 1561.
- Do not collapse the dates into a falsely precise single day/year. A draft may say “around 1560–1561” pending closer study of the local records and the distinction between arrests, trials, executions and military repression. Name Bonello and Pascale only with the source-specific caveat that individual biographies need independent corroboration.
- Responsibility should be attributed to the documented inquisitorial, ecclesiastical and secular authorities, not to Catholics as a whole. The communities were already established in Calabria and had developed links with Reformation networks; do not imply they were all recent Alpine refugees.
- Sources: Musée protestant, https://museeprotestant.org/en/notice/a-history-of-the-waldensians/; University of Teramo, https://digitalhistory.unite.it/en/territories/regional-routes/calabria/montalto-uffugo/the-waldensian-community-in-calabria/; *A Companion to the Renaissance in Southern Italy* (2023), chapter excerpt, https://www.iris.unina.it/retrieve/14b43b3e-7033-486f-9d75-2fd69490496f/de%20Divitiis_Companion%20on%20the%20Renaissance%20in%20SI_2023_offprint_low_compressed.pdf.

#### 1655: Piedmont Easter — keep the legal and political context visible
- The 1655 violence followed a renewed enforcement of restrictions on Waldensian settlement outside the tolerated valleys. A recent Oxford University Press chapter explains that the legal status of these settlements was contested and that previous negotiations and concessions had created an unstable pattern. It describes the attack by forces under Savoyard command and the destruction of villages; Nicole Greenspan's 2025 article studies how news of the massacre circulated and was used in Cromwellian diplomacy.
- For an app entry, identify the Duke of Savoy's government and Savoyard military command as the political/military authorities. Avoid implying that every Catholic person or every church member was responsible. Avoid dramatic details or casualty figures unless the final story needs them and the figure can be independently reconciled; the devotional point does not depend on a number.
- Sources: Oxford Scholarship Online chapter, https://academic.oup.com/book/47104/chapter/415946241; Nicole Greenspan, “News, diplomacy and the 1655 Piedmont massacre in Cromwellian England,” *Historical Research* 98 (2025), https://academic.oup.com/histres/article-abstract/98/280/244/7945815.

#### 1686–1694: expulsion, return and legal toleration are separate stages
- Musée protestant describes the January 1686 decree under Duke Victor Amadeus II, the prohibition of public worship and the imprisonment of Waldensians; it reports that 8,500 were imprisoned and that Swiss intervention enabled some to escape to Geneva. Treat the figure as source-specific, not a universally settled total. The exiles' return in 1689 was a separate military and refugee episode led by pastor Henri Arnaud; Musée protestant describes the arrival of about 900 men and their first public service on 8 September 1689. A later settlement/toleration arrangement should not be dated automatically to the return itself: the same source describes subsequent political pressure and civil rights, while other historical accounts date a formal edict to 1694.
- Arnaud's role is historically significant but contested: he advocated armed resistance and became both religious and military leader. Present this without glorifying violence or implying that all Waldensians agreed on every tactical choice. A spiritual reflection may emphasize community solidarity, endurance and the preservation of worship while acknowledging the moral complexity of armed resistance.
- Sources: Musée protestant, https://museeprotestant.org/en/notice/a-history-of-the-waldensians/; American Waldensian Society, https://www.waldensian.org/history/henri-arnaud/; Giovanni Tarantino, “I Am Contented to Die: The letters from prison” (Routledge chapter), https://www.taylorfrancis.com/chapters/edit/10.4324/9780429354335-8/letters-prison-giovanni-tarantino; University of Cambridge, “The Poor Men of Lyon” historical display, https://www.westminster.cam.ac.uk/wp-content/uploads/2019/07/The-Poor-Men-of-Lyon.pdf.

#### Candidate calendar structure (not yet numbered)
- Entry A: Chanforan and the Waldensians' gradual Reformation alignment — **Community / Historical Episode**.
- Entry B: Waldensian communities in Calabria, c.1560–1561 — **Community History**; date and named pastor details need final source reconciliation.
- Entry C: Piedmont Easter, 1655 — **Community History**.
- Entry D: Waldensian expulsion, 1686 — **Community History**.
- Entry E: Henri Arnaud and the Glorious Return, 1689 — **Biography / Historical Episode**, with military leadership treated critically and the 1690/1694 legal developments distinguished.
- These may form separate daily entries only if the complete calendar has room and each provides a distinct, meaningful story. Avoid fragmenting one episode into repetitive entries merely to increase the count. All remain research candidates, not publishable drafts.
\n\n## Engineering update — 31 December 2026\n\n- Added `scripts/validate-faithful-pioneers.mjs` to check starter draft JSON shape, required English/Tamil fields, supported categories, unique day numbers, source URL format, and unpublished status. It explicitly does not claim to validate historical truth or Tamil language quality.\n- Updated the Faithful Pioneers CI workflow to run the structural validator before the application build.\n- Improved reader search to include biographies, documented opposition, spiritual lessons and Bible references, not only titles and story bodies.\n- Adjusted the progress indicator to count only completed stories currently visible as published, preventing old progress rows from making the displayed total exceed the published story count.\n- The five initial records remain unpublished drafts; they are not a completed 365-day calendar and must not be presented as such.\n