# P-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-03; E-03; the manifest lines for `index/` |
| May run beside | P-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026 in `index/must-not-miss/summary.json`: 74 states and dynasties, 21 of them with rulers, 4,766 ruler rows, 1,478 persons, 249 events, 88 works. In `index/wikidata/compact.jsonl.gz`: 15,097 items with a year of birth, 4,950 with an office. Records estimated: 10,000 to 40,000, from `contracts/wikidata.md`, with `max_records` 80000 |
| Second reader | yes: the whole join report, the dropped names, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled each part of this land, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a ruler to a city, a father, a battle or a building.

## Read

- The engine's `contracts/wikidata.md`, whole; `docs/engineering/03-data-and-ingest.md`, sections 6a and 7; `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the shapes of `schema/states.json` and `schema/caution.json`.
- `docs/engineering/05-editorial-frames.md`, sections 2 and 3: which events and persons stand under a frame or have no record.
- “Run an import” and “Records by hand” of this folder's README.

## Inputs

- Manifest source `wikidata`, `entities` 229 and `entities-extra` 5; the compact file and the six lists of `index/must-not-miss/`.
- Schema files to fill: `schema/rulers.json` (the slice's rows stay), `schema/states.json`, `schema/wikidata-types.json`, `schema/values.json`, `schema/names-guard.json`, `schema/living.json` (the slice's `born_from` 1916 stays); step 7 says how each is filled. `ingest/selected/fixed.json`, step 8.
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `holder`. Example of a person, `data/person/selected-first-00.jsonl`: `{"id":"person/akbar","kind":"person","label":"Akbar",…,"start":{"y":1542},"end":{"y":1605},"rel":[["ruler_of","state/mughal-empire",{"from":1556,"to":1605}],…],"ext":{"wikidata":"Q8597"},…}`; of a state, `data/state/selected-first-00.jsonl`; of a monument, `data/monument/selected-first-00.jsonl`.
- The slice has no example of the classes `event`, `group` and `work`. See the engine's `docs/engineering/02-architecture.md`, section 5, and its made-up records in `fixture/data/event/test-00.jsonl`, `fixture/data/group/test-00.jsonl` and `fixture/data/work/test-00.jsonl`.
- Not to be touched: records with `own: "im"`.
- **Files that this order writes:** `schema/states.json`; `schema/rulers.json`; `schema/values.json`; `schema/names-guard.json`; `schema/wikidata-types.json`; `schema/living.json`; `schema/first-rank.json`; `schema/picture-links.json`; `ingest/selected/fixed.json`; `ingest/wikidata.json`; `ingest/places.json`, only `contested`; `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened; `docs/work-orders/proof/P-04-must-not-miss.md`; `docs/work-orders/proof/P-04-reader.md`; `ingest/reports/joins.md` and `ingest/reports/wikidata.md` by the import; `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json`, `site/addresses.lock` and the records and reports that the import changes.

## Steps

1. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
2. **`schema/states.json`: every state, dynasty and era of the harvest stands in one of five lists.** `line`, `dynasties` and `eras` have rows `[record id, Q number, label]`; `others` has rows `[record id, Q number, label, what ties it to this land]`; `out` has rows `[Q number, label, reason]`. A label of `out` is the label of the item, letter by letter, or the run stops. There are no years in the file: they come from the item. **Each id is fixed here and is written to the letter:** twelve of them are shared subjects of the registry (“The shared subjects” of this folder's README), and later orders name the others. `label` in a row is the label of the item.
   - `line`, the states that ruled the greater part of the land, in this order: `state/achaemenid-empire` Q389688; `state/maurya-empire` Q62943; `state/kushan-empire` Q25979; `state/ghaznavids` Q249578; `state/ghurids` Q199443; `state/delhi-sultanate` Q229411; `state/mughal-empire` Q33296; `state/durrani-empire` Q467627; `state/british-rule-in-india` Q129286; `state/dominion-of-pakistan` Q2006542; `state/pakistan` Q843.
   - `dynasties`: `state/habbari-dynasty` Q5636647; `state/soomra-dynasty` Q3042057; `state/samma-dynasty` Q27260; `state/lodi-dynasty` Q11709; `state/arghun-dynasty` Q4789547; `state/tarkhan-dynasty` Q2910509; `state/kalhora-dynasty` Q6352367; `state/talpur-dynasty` Q19569014; `state/hindu-shahis` Q4955540.
   - `eras`: `state/indus-civilisation` Q42534; `state/gandhara` Q112980583 (the early kingdom).
   - `others`, with the tie: `state/indo-greek-kingdom` Q215643 (Taxila was one of its seats); `state/indo-scythians` Q240123 (ruled at Taxila); `state/indo-parthian-kingdom` Q1255614 (ruled at Taxila); `state/alchon-huns` Q21050766 (coins and inscriptions in the Punjab); `state/taank-kingdom` Q110442770 (Punjab); `state/langah-sultanate` Q110608382 (Multan); `state/sikh-empire` Q83572 (Lahore); `state/timurids` Q484195 (held a part for a time); `state/hotak-dynasty` Q627449 (held a part for a time); `state/khanate-of-kalat` Q139948; `state/bahawalpur` Q800236; `state/hunza` Q14957246; `state/kharan` Q2989491; `state/makran` Q2989469; `state/las-bela` Q1806438; `state/west-pakistan` Q2342822. Each tie is a sentence that the item or its article states; one that you cannot read there is a question.
   - The items of Q389688, Q62943, Q229411, Q21050766, Q25979 and Q467627 came on request on 26 December 2026: they stand in `wikidata/entities-extra/part-requests-2026-12-26.jsonl.gz`, and not yet in the files of `index/`. A row without its item makes no record and stops nothing.
3. **`out`.** Three rows stand here from the start: Q12536 “Abbasid Caliphate”, “has its record by hand, in ingest/selected/fixed.json”; Q161205 “Safavid dynasty” and Q866716 “Jalayirid Sultanate”, “no tie to this land in our sources”. The check list calls 74 rows “states and dynasties”. 35 have the kind `Q133311`, a tribe, and 3 the kind `Q8436`, a family: each gets a row in `out` with the reason “a tribe, no state” or “a family, no state”. A tribe with an article of its own may be a `group`; its page belongs to P-53. Of the rest these are no state either: Swat District Q389161, Tehsil Municipal Administration Q55634867, Sardars of Vahali Q7423770. Sindh Sultanate Q125565157 is a question: read the item, and put it into `others` or `out` with the reason. **Q21076338 has no label in any language** (`wikidata/entities/part-00040.jsonl.gz`), so no row can be written for it: leave it out; its question stands in `docs/work-orders/QUESTIONS.md`. After the plan the importer names every state that stands in no list: put each into one, but for this one.
4. **The flag `contested` comes from two lists,** `contested` of `ingest/places.json` for places and `contested` of `ingest/wikidata.json` for persons, events and all others (it comes with E-03), with rows `["Q…","label as it stands in the data","reason"]`. A record made by hand has `"flags":["contested"]` in its list. `schema/caution.json` flags nobody: it stays as P-01 wrote it. A flagged record has no page until its frame is written and read. The rule: every event, person and state that section 2 of the frames names, and every event of 1947, of 1971, of the Kashmir dispute and of the violence since 1979 that the harvest has. At least these rows, each with the row of the frames as its reason:
   - 1947: the partition of India Q129053. 1971: the Bangladesh Liberation War Q371394, the Indo-Pakistani War of 1971 Q1922071, Operation Searchlight Q2985554.
   - Kashmir: the Kashmir conflict Q1413732, the wars of 1947–1948 Q652285 and 1965 Q233583, the Air War of 1965 Q6025537, the Kargil War Q404517, the group “Indo-Pakistani wars and conflicts” Q3119132, the Siachen conflict Q2000527, Operation Meghdoot Q3445917, the clashes of 2019 Q61896704.
   - The north-west and Balochistan: the insurgency in Khyber Pakhtunkhwa Q179275, the insurgency in Balochistan Q590605, the operation of the 1970s Q4574282, human rights violations in Balochistan Q5938554, the drone strikes Q1260080, the war of 2026 with Afghanistan Q138414208, and every attack since 1979 that `index/must-not-miss/events-top-800.json` lists.
   - Karachi and Sindh: the killings of July and August 2011 Q3633991, human rights abuses in Sindh Q5938063.
   - Rulers and 711: Aurangzeb Q485547, Ranjit Singh Q332620, the Umayyad conquest of Sindh Q112182472 and Mahmud of Ghazni Q189271 (both items came on request, in the file of step 2). The items of step 8, part (b), with a flag stand here too, and their records carry the flag in the list by hand. A row for an item that the harvest lacks can stop the run.
   The siege of Debal and the battle of Aror are not flagged: P-18 names them with their dates and links to the frame. A person who only took part in such an event is not flagged: the frame stands on the event. Ayub Khan, Yahya Khan, Zulfikar Ali Bhutto, Zia-ul-Haq and Pervez Musharraf keep their pages with their offices and years; the sentences on military rule and on the trial stand on P-50b's pages alone.
5. `schema/first-rank.json`, which P-01 began: `person`, `event` and `monument` get the slug of every person, event and monument that stands under “Names that must have a page” in P-10 to P-19e and whose item has 25 sitelinks or more in `index/wikidata/compact.jsonl.gz` (the ten items that came on request are not there; counted in their own file: Alexander 267, Ashoka 180, Achaemenid Empire 113, Maurya Empire 96, Kushan Empire 90, Delhi Sultanate 80, Mahmud of Ghazni 66, Durrani Empire 58, Alchon Huns 20, the conquest of Sindh 6). The engine gives importance 1 to these alone. For each write the entry under `none` of `schema/picture-links.json`, as P-01 did, until P-06 has its picture.
6. Write `ingest/wikidata.json`: `v` 1; `max_records` 80000; `aliases` {"en":8,"other":4}; `imp` [40,10]; `person_needs` ["enwiki","arwiki","office"]; `living_needs` ["must-not-miss","imp-1","imp-2"]; `patterns` true; `keep` empty; `contested` with the rows of step 4; `leave_out` with three rows, each with the label as it stands in the data and the reason “has its record by hand”: the Grand Trunk Road Q300701 (P-07 makes `route/grand-trunk-road`), the Brahui Q1258854 and the Burusho Q367765 (P-53).
7. **The files that decide what a word means.** The plan prints what it cannot read. Fill each file by its rule, and give the whole of each to the second reader:
   - `schema/rulers.json`, `offices`, in the shape of `RuleOffice` in the engine's `tools/ingest/lib/rule.ts`: an office is rule when its holder was the highest person of a state of `line`, `dynasties` or `others`: emperor, king, shah, sultan, maharaja, nawab, khan, mir, wali. `index/must-not-miss/rulers-by-state.json` names the persons; take the offices from their items. Since 1947: the governor-general to 1956, the president after. Not rule, and so `held_office`: a viceroy, a governor, a governor-general before 1947, a prime minister, a minister, a chief minister, a general. `about_dates`: `qualifier` `P1480`, and each value whose label in the harvest is “circa”. `reigns` stays empty until a book gives one.
   - `schema/values.json`: every word that the plan prints. `known`: an occupation, an office or a title. `as`: the same in another language or spelling, with the English word. `out`, with the reason: anything that is none of these, and every charge, crime or judgment.
   - `schema/names-guard.json`: `insults` and `slurs` in the languages of `name_languages`, as hashes made by `wordHash` of the engine's `tools/ingest/lib/names-guard.ts` with the museum's `salt`. The words themselves stand in `$MUSEUM_WORK` alone, never in the repository, the pull request or a message. `reviewed` and `wrong`: only what a reader has looked at, by id.
   - `schema/wikidata-types.json`: one row `[Q, label, class, kind]` for each type that the plan lists without a class and that ten items or more have. The kind is one of the engine's `schema/kinds.json`; a type that fits none is a question, and its items wait.
8. **The records whose id and words are fixed before the import:** `ingest/selected/fixed.json`, with the head `{"v":1,"about":"The records whose id is fixed: shared subjects of the registry, and records of the editorial frames.","by":"<who>","model":"claude-sonnet-5-6","records":[]}`, and the step `{ "name": "fixed", "run": "selected", "stage": "wikidata", "list": "fixed" }` in `ingest/order.json`, directly **before** the step `wikidata`: an item that a record has already gives no second record. There is a reason for a list by hand: no importer writes `x.frame`, and a framed page without it fails `check frames`. `imp` is 2. The sentence of `desc` is the museum's own; `x.s` says on which source `desc`, `ext` and `tie` rest, and where a source says it otherwise, write what the source says. Names in other scripts come from the item.

   **(a) Shared subjects.** `own` stands on a record whose home is another museum, and on no other.

   | `id` | `kind` | `label` | `own` | `desc` | Years | `tie`, to be read in a source | Item |
   |---|---|---|---|---|---|---|---|
   | `event/campaign-of-alexander-the-great` | `expedition` | Campaign of Alexander the Great | no key `own` | The march of Alexander of Macedon and his army from Macedon to the Indus, and back to Babylon. | the first and the last year, from the article | “He crossed the Indus with his army and fought on the Jhelum.” | none: Q4200795 is the Indian part of the campaign alone, and keeps its own record |
   | `person/alexander-the-great` | `person` | Alexander the Great | no key `own` | A king of Macedon who led his army across the Indus and down the river to the sea. | birth and death, from the item | “He crossed the Indus with his army and fought on the Jhelum.” | Q8409, `wikidata/entities-extra/part-requests-2026-12-26.jsonl.gz` |
   | `state/umayyad-caliphate` | `caliphate` | Umayyad Caliphate | `"syria"` | The caliphate of the Umayyad family, which ruled from Damascus. | from the article | “An army of this caliphate took Sindh.” | none in the harvest |
   | `state/abbasid-caliphate` | `caliphate` | Abbasid Caliphate | `"iraq"` | The caliphate of the Abbasid family, which ruled from Baghdad and for a time from Samarra. | 750 to 1258, from the item | “Its governors ruled Sindh from Mansura.” | Q12536, `wikidata/entities-extra/part-00000.jsonl.gz` |
   | `state/parthian-empire` | `empire` | Parthian Empire | `"iraq"` | An empire of Iran and Mesopotamia between the Seleucids and the Sasanians. | from the article | “A branch of its great families ruled at Taxila.” | none in the harvest |
   | `state/sasanian-empire` | `empire` | Sasanian Empire | `"iraq"` | An empire of Iran and Mesopotamia, from its founding by Ardashir to the Arab conquest. | from the article | “Kings of its house ruled the Kushan lands around Peshawar.” | none in the harvest |
   | `state/seleucid-empire` | `empire` | Seleucid Empire | `"turkey"` | An empire that a general of Alexander founded, from the Aegean to the edge of India. | from the article | “Its first king gave the lands on the Indus to Chandragupta.” | none in the harvest |

   “The article” is that of the English Wikipedia with the title of the label, with its revision; its page gets a line in `ingest/own-manifest.jsonl`. The registry holds the numbers of Umayyad, Parthian, Sasanian and Seleucid; a list by hand takes a number only from a file, so `ext` is left out there. `event/partition-1947` is the first row of (b).

   **(b) Records of the frames and of the communities.** “Flag” goes into `flags`: `contested` holds a record without a frame out of the build; it stays for good, also when the page is there. `below-floor` gives a record no page, so that its name stands in the lists without a link; the order of its page takes it out when both readers' line stands. `x.frame` is **not** written here: the order of the frame writes it together with the frame.

   | `id` | `kind` | `label` | `desc` | What binds it to this land | Item and its file | Flag |
   |---|---|---|---|---|---|---|
   | `event/partition-1947` | `event` | The partition of 1947 | The division of British India into two states, India and Pakistan, in August 1947. | `start` 1947 | Q129053, `wikidata/entities/part-00000.jsonl.gz` | `contested`, `below-floor` |
   | `event/the-war-of-1971` | `war` | The war of 1971 | The war of 1971, after which East Pakistan became Bangladesh. | `start` 1971 | Q1922071, `wikidata/entities/part-00002.jsonl.gz` | `contested`, `below-floor` |
   | `topic/the-line-of-control` | `political` | The Line of Control | The line of 1972 between the parts of Jammu and Kashmir that India and Pakistan administer. | `tie`: “The line runs between the parts of Jammu and Kashmir that India and Pakistan administer.” | Q1366583, `wikidata/entities/part-00002.jsonl.gz` | `contested`, `below-floor` |
   | `topic/the-durand-line` | `political` | The frontier with Afghanistan | The border drawn in 1893, called the Durand Line. | `tie`: “The line runs between Afghanistan and Pakistan.” | Q288292, `wikidata/entities/part-00000.jsonl.gz` | `contested`, `below-floor` |
   | `monument/gurdwara-janam-asthan` | `shrine` | The birthplace of Guru Nanak at Nankana Sahib | The gurdwara at Nankana Sahib that Sikhs visit as the birthplace of Guru Nanak. | `["located_in","place/nankana-sahib"]` | Q3695654, `wikidata/entities/part-00005.jsonl.gz` | `contested`, `below-floor` |
   | `monument/hinglaj-mata` | `shrine` | Hinglaj | A shrine in a valley of Las Bela to which Hindu pilgrims walk. | `tie`: “Hinglaj lies in Balochistan.” | Q2722882, `wikidata/entities/part-00003.jsonl.gz` | `contested`, `below-floor` |
   | `monument/katas-raj` | `temple` | Katas Raj | A group of temples around a pool in the Salt Range. | `tie`: “Katas Raj lies in the Salt Range of the Punjab.” | Q3629175, `wikidata/entities/part-00005.jsonl.gz` | `contested`, `below-floor` |
   | `monument/shrine-of-baha-ud-din-zakariya` | `shrine` | Shrine of Baha-ud-din Zakariya | The shrine at Multan that people visit as the tomb of Baha-ud-din Zakariya. | `["located_in","place/multan"]` | Q39061227, `wikidata/entities/part-00093.jsonl.gz` | `contested`, `below-floor` |
   | `monument/shrine-of-lal-shahbaz-qalandar` | `shrine` | Shrine of Lal Shahbaz Qalandar | The shrine at Sehwan that people visit as the tomb of Lal Shahbaz Qalandar. | `["located_in","place/sehwan"]` | Q28793115, `wikidata/entities/part-00047.jsonl.gz` | `contested`, `below-floor` |
   | `monument/shrine-of-baba-farid` | `shrine` | Shrine of Baba Farid | The shrine at Pakpattan that people visit as the tomb of Baba Farid. | `tie`: “The shrine stands at Pakpattan in the Punjab.” | Q38251923, `wikidata/entities/part-00093.jsonl.gz` | `contested`, `below-floor` |
   | `event/sindh-in-711-and-712` | `event` | Sindh in 711 and 712 | The campaign of an Umayyad army in Sindh, from the coast to Aror and Multan. | `start` 711, `end` 712 | Q112182472, `wikidata/entities-extra/part-requests-2026-12-26.jsonl.gz` | `contested`, `below-floor` |
   | `group/kashmiris` | `people` | Kashmiris | A people of the valley of Kashmir and of the lands around it. | `tie`: “Kashmiris live in Azad Jammu and Kashmir.” | Q1196649, `wikidata/entities/part-00002.jsonl.gz` | `below-floor` |
   | `group/pashtuns` | `people` | Pashtuns | A people of today's Pakistan and Afghanistan whose language is Pashto. | `tie`: “Pashtuns live in Khyber Pakhtunkhwa and in Balochistan.” | Q2556103, `wikidata/entities/part-00003.jsonl.gz` | `below-floor` |
   | `group/hazaras` | `people` | Hazaras | A people of central Afghanistan, many of whom live in Quetta. | `tie`: “Hazaras live in Quetta.” | Q115473, `wikidata/entities/part-00000.jsonl.gz` | `below-floor` |
   | `group/kalash` | `people` | The Kalash | A people of three valleys of Chitral, with a language and a faith of their own. | `tie`: “The Kalash live in valleys of Chitral.” | Q845748, `wikidata/entities/part-00001.jsonl.gz` | `below-floor` |
   | `group/punjabis` | `people` | Punjabis | The people of the Punjab, on both sides of the border of 1947. | `tie`: “Punjabis live in the Punjab.” | Q854323, `wikidata/entities/part-00001.jsonl.gz` | `below-floor` |
   | `group/sindhis` | `people` | Sindhis | The people of Sindh, whose language is Sindhi. | `tie`: “Sindhis live in Sindh.” | Q1258074, `wikidata/entities/part-00002.jsonl.gz` | `below-floor` |
   | `group/sheedis` | `people` | Sheedis | A people of Sindh and Balochistan whose forebears came from East Africa. | `tie`: “Sheedis live in Sindh and in Balochistan.” | Q13685, `wikidata/entities/part-00000.jsonl.gz` | `below-floor` |
   | `group/muhajirs` | `people` | Muhajirs | People who came from India to Pakistan after 1947, and their children. | `tie`: “Muhajirs live in Karachi and in other towns of Sindh.” | Q12644212, `wikidata/entities/part-00027.jsonl.gz` | `below-floor` |

   **(c) Two persons of other lands:** `person/ashoka`, `person`, “Ashoka”, “A Maurya emperor whose edicts were cut into rocks from Afghanistan to the south of India.”, Q8589 in the file of step 2 (the item Q85743309 has his name and is somebody else's: do not take it), `tie` “His edicts stand at Shahbaz Garhi and Mansehra.”; `person/gautama-buddha`, `person`, “The Buddha”, “The teacher of northern India on whose words Buddhism rests.”, Q9441 in `wikidata/entities-extra/part-00000.jsonl.gz`, `tie` “The books of the pilgrims tell of him in Gandhara.” Their years come from their items.
9. Add the step `wikidata` after `fixed`. Plan, read, import, as “Run an import” says. In the plan no item of step 8 may give a second record.
10. The offices of today are not the museum's subject: a holder of a present office is kept only by the test of the living. The report counts them; do not lift the test.
11. Read `ingest/reports/joins.md` whole, and the list “the test of must-not-miss” of `ingest/reports/wikidata.md`. Write `docs/work-orders/proof/P-04-must-not-miss.md`: one row for each state, person, event and work of the lists **that has a record.** Under the table stands one sentence for all others: “<number> rows of the lists have no record.” No name, no kind, no reason (“Nobody can read here who was left out” of this folder's README). Only a state or a work that is missing may be named, in `docs/work-orders/QUESTIONS.md`. The sample of the second reader goes into `docs/work-orders/proof/P-04-reader.md`.
12. **The true ids:** `python3 -I docs/work-orders/proof.py ids`, and replace as “Ids that an importer makes” of this folder's README says. `ingest/selected/fixed.json` names two places: look at both.
13. Second reader, then repair, then the end of “Run an import”.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The engine leaves out whom it must. The report says one number, and nobody adds a word to it.
- An event of the kinds `massacre`, `expulsion`, `famine` or `persecution` has a record and no text until its frame's order writes it.
- The label of an event uses the museum's words: “The partition of 1947”, “The war of 1971”, “Sindh in 711 and 712”. A word of the engine's method, section 5, never stands in a label.
- Relations of kin of persons who may be living are dropped.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two rulers hold one office in the same years and both statements have a source;
- an item is a party that a court has banned: write its number, not its name.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py shared P-04` | 0 missing: each shared subject that this order makes is there under its exact id, with `own` where the README's table has it, and no second record holds its number |
| `python3 -I docs/work-orders/proof.py ids` | 0 other, 0 without a record |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-04-must-not-miss.md` | 0 open: Q number, label, class, and last the record. Its rows and the one number under it are together the rows of the four lists, counted on the day (1,889 on 26 December 2026; the lists have grown since) |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-04-reader.md 200` | 200 rows, 0 open; every fault is repaired in the settings |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the two lists without the flag. The rows without a record are one number; such a row for a person or an event is taken out of the list, without a word in the pull request |
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard and the odd-facts pass dropped, as numbers; the one number of the private lists.
