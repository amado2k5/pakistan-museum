# P-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-03; E-03; the engine command `museum private:check` (an engine pull request that was not merged on 26 December 2026); the manifest lines for `index/` |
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
- Schema files to write: `schema/rulers.json` (the slice's rows stay), `schema/states.json`, `schema/wikidata-types.json`, `schema/values.json`, `schema/names-guard.json`, `schema/living.json` (the slice's `born_from` 1916 stays).
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `holder`. Example of a person, `data/person/selected-first-00.jsonl`: `{"id":"person/akbar","kind":"person","label":"Akbar",…,"start":{"y":1542},"end":{"y":1605},"rel":[["ruler_of","state/mughal-empire",{"from":1556,"to":1605}],…],"ext":{"wikidata":"Q8597"},…}`; of a state, `data/state/selected-first-00.jsonl`; of a monument, `data/monument/selected-first-00.jsonl`.
- The slice has no example of the classes `event`, `group` and `work`. See the engine's `docs/engineering/02-architecture.md`, section 5, and its made-up records in `fixture/data/event/test-00.jsonl`, `fixture/data/group/test-00.jsonl` and `fixture/data/work/test-00.jsonl`.
- Not to be touched: records with `own: "im"`.

## Steps

1. `node .engine/bin/museum.ts private:check`. An import without the lists stops.
2. **`schema/states.json`: every state, dynasty and era of the harvest stands in one of five lists.** `line`, `dynasties` and `eras` have rows `[record id, Q number, label]`; `others` has rows `[record id, Q number, label, what ties it to this land]`; `out` has rows `[Q number, label, reason]`. A label of `out` is the label of the item, letter by letter, or the run stops. There are no years in the file: they come from the item. The record id is `state/` and the English label in small letters with hyphens; the slice's `state/mughal-empire` stays.
   - `line`, the states that ruled the greater part of the land, in this order: the Achaemenid Empire Q389688; the Maurya Empire Q62943; the Kushan Empire Q25979; the Ghaznavid Empire Q249578; the Ghurid dynasty Q199443; the Delhi Sultanate Q229411; the Mughal Empire Q33296; the Durrani Empire Q467627; the British Raj Q129286; the Dominion of Pakistan Q2006542; Pakistan Q843.
   - `dynasties`: the Habbari Q5636647, Soomra Q3042057, Samma Q27260, Lodi Q11709, Arghun Q4789547, Tarkhan Q2910509, Kalhora Q6352367, Talpur Q19569014, the Hindu Shahis Q4955540.
   - `eras`: the Indus Valley Civilization Q42534; Gandhara, the early kingdom, Q112980583.
   - `others`, with the tie: the Indo-Greek Kingdom Q215643 (Taxila was one of its seats), the Indo-Scythians Q240123 and the Indo-Parthian kingdom Q1255614 (both ruled at Taxila), the Alchon Huns Q21050766 (coins and inscriptions in the Punjab), the Taank Kingdom Q110442770 (Punjab), the Langah Sultanate Q110608382 (Multan), the Sikh Empire Q83572 (Lahore), the Timurid Empire Q484195 and the Hotak dynasty Q627449 (each held a part for a time), the Khanate of Kalat Q139948, Bahawalpur Q800236, Hunza Q14957246, Kharan Q2989491, Makran Q2989469, Las Bela Q1806438, West Pakistan Q2342822. Each tie is a sentence that the item or its article states; one that you cannot read there is a question.
   - The items of Q389688, Q62943, Q229411, Q21050766, Q25979 and Q467627 came on request on 26 December 2026: they stand in `wikidata/entities-extra/part-requests-2026-12-26.jsonl.gz`, and not yet in the files of `index/`. A row without its item makes no record and stops nothing.
3. **`out`.** The check list calls 74 rows “states and dynasties”. 35 have the kind `Q133311`, a tribe, and 3 the kind `Q8436`, a family: each gets a row in `out` with the reason “a tribe, no state” or “a family, no state”. A tribe with an article of its own may be a `group`; its page belongs to P-53. Of the rest these are no state either: Swat District Q389161, Tehsil Municipal Administration Q55634867, Sardars of Vahali Q7423770. Sindh Sultanate Q125565157 is a question: read the item, and put it into `others` or `out` with the reason. **Q21076338 has no label in any language** (`wikidata/entities/part-00040.jsonl.gz`), so no row can be written for it: leave it out; its question stands in `docs/work-orders/QUESTIONS.md`. After the plan the importer names every state that stands in no list: put each into one, but for this one.
4. **The flag `contested` comes from two lists,** `contested` of `ingest/places.json` for places and `contested` of `ingest/wikidata.json` for persons, events and all others (it comes with E-03), with rows `["Q…","label as it stands in the data","reason"]`. A record made by hand has `"flags":["contested"]` in its list. `schema/caution.json` flags nobody: it stays as P-01 wrote it. A flagged record has no page until its frame is written and read. The rule: every event, person and state that section 2 of the frames names, and every event of 1947, of 1971, of the Kashmir dispute and of the violence since 1979 that the harvest has. At least these rows, each with the row of the frames as its reason:
   - 1947: the partition of India Q129053. 1971: the Bangladesh Liberation War Q371394, the Indo-Pakistani War of 1971 Q1922071, Operation Searchlight Q2985554.
   - Kashmir: the Kashmir conflict Q1413732, the wars of 1947–1948 Q652285 and 1965 Q233583, the Air War of 1965 Q6025537, the Kargil War Q404517, the group “Indo-Pakistani wars and conflicts” Q3119132, the Siachen conflict Q2000527, Operation Meghdoot Q3445917, the clashes of 2019 Q61896704.
   - The north-west and Balochistan: the insurgency in Khyber Pakhtunkhwa Q179275, the insurgency in Balochistan Q590605, the operation of the 1970s Q4574282, human rights violations in Balochistan Q5938554, the drone strikes Q1260080, the war of 2026 with Afghanistan Q138414208, and every attack since 1979 that `index/must-not-miss/events-top-800.json` lists.
   - Karachi and Sindh: the killings of July and August 2011 Q3633991, human rights abuses in Sindh Q5938063.
   - Rulers and 711: Aurangzeb Q485547, Ranjit Singh Q332620, the Umayyad conquest of Sindh Q112182472 and Mahmud of Ghazni Q189271 (both items came on request, in the file of step 2). A row for an item that the harvest lacks can stop the run.
   The siege of Debal and the battle of Aror are not flagged: P-18 names them with their dates and links to the frame. A person who only took part in such an event is not flagged: the frame stands on the event. Ayub Khan, Yahya Khan, Zulfikar Ali Bhutto, Zia-ul-Haq and Pervez Musharraf keep their pages with their offices and years; the sentences on military rule and on the trial stand on P-50b's pages alone.
5. `schema/first-rank.json`, which P-01 began: `person`, `event` and `monument` get the slug of every person, event and monument that stands under “Names that must have a page” in P-10 to P-19e and whose item has 25 sitelinks or more in `index/wikidata/compact.jsonl.gz` (the ten items that came on request are not there; counted in their own file: Alexander 267, Ashoka 180, Achaemenid Empire 113, Maurya Empire 96, Kushan Empire 90, Delhi Sultanate 80, Mahmud of Ghazni 66, Durrani Empire 58, Alchon Huns 20, the conquest of Sindh 6). The engine gives importance 1 to these alone. For each write the entry under `none` of `schema/picture-links.json`, as P-01 did, until P-06 has its picture.
6. Write `ingest/wikidata.json`: `v` 1; `max_records` 80000; `aliases` {"en":8,"other":4}; `imp` [40,10]; `person_needs` ["enwiki","arwiki","office"]; `living_needs` ["must-not-miss","imp-1","imp-2"]; `patterns` true; `keep` empty; `leave_out` empty at first; `contested` with the rows of step 4.
7. Add the step `wikidata` after `im`. Plan, read, import, as “Run an import” says.
8. The offices of today are not the museum's subject: a holder of a present office is kept only by the test of the living. The report counts them; do not lift the test.
9. Read `ingest/reports/joins.md` whole, and the list “the test of must-not-miss” of `ingest/reports/wikidata.md`. Write `docs/work-orders/proof/P-04-must-not-miss.md`: each state, person, event and work of the lists with its record, or the reason why it has none. The sample of the second reader goes into `docs/work-orders/proof/P-04-reader.md`.
10. The emperor Ashoka is Q8589 (the item Q85743309 has his name and is somebody else's: do not take it), Alexander is Q8409, both in `wikidata/entities-extra/part-requests-2026-12-26.jsonl.gz`; the Buddha is Q9441. All three belong to other lands: each gets a short record with `tie` (section 5d of the engine's architecture): “His edicts stand at Shahbaz Garhi and Mansehra.”, “He crossed the Indus with his army and fought on the Jhelum.”, “The books of the pilgrims tell of him in Gandhara.”, each read in the source that `x.s.tie` names.
11. Second reader, then repair, then the end of “Run an import”.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A member or a leader known only as such of an organisation that the hard block covers has no record. The report says a number.
- An event of the kinds `massacre`, `expulsion`, `famine` or `persecution` has a record and no text until its frame's order writes it.
- The label of an event uses the museum's words: “The partition of British India, 1947”, “The war of 1971”, “Sindh in 711 and 712”. A word of the engine's method, section 5, never stands in a label.
- Relations of kin of persons who may be living are dropped.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two rulers hold one office in the same years and both statements have a source;
- an item is a party that a court has banned: write its number, not its name.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-04-must-not-miss.md 1889` | one row for each of the 74 states, 1,478 persons, 249 events and 88 works: Q number, label, class, and last the record or the reason; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-04-reader.md 200` | 200 rows, 0 open; every fault is repaired in the settings |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the two lists without the flag; each row without a record is named in the pull request |
| `node .engine/bin/museum.ts private:check` | 0 |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard and the odd-facts pass dropped, as numbers; the one number of the private lists.
