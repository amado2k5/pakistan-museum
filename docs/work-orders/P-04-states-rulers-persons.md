# P-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-03; E-03; the engine command `museum private:check` (an engine pull request that was not merged on 26 December 2026); the manifest lines for `index/` |
| May run beside | P-08, in its own files |
| Model | Sonnet |
| Size | Measured on 26 December 2026 in `index/must-not-miss/summary.json`: 74 states and dynasties, 21 of them with rulers, 4,766 ruler rows, 1,478 persons, 249 events, 88 works. In `index/wikidata/compact.jsonl.gz`: 15,097 items with a year of birth, 4,950 with an office. Records estimated: 10,000 to 40,000, from `contracts/wikidata.md`, with `max_records` 80000 |
| Second reader | yes: the whole join report, the dropped names, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled each part of this land, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a ruler to a city, a father, a battle or a building.

## Read

- The engine's `contracts/wikidata.md`, whole; `docs/engineering/03-data-and-ingest.md`, sections 6a and 7.
- `docs/engineering/05-editorial-frames.md`, sections 2 and 3: which events and persons stand under a frame or have no record.
- “Run an import” and “Records by hand” of this folder's README.

## Inputs

- Manifest source `wikidata`, `entities` 229 and `entities-extra` 5; the compact file and the six lists of `index/must-not-miss/`.
- Schema files to write: `schema/rulers.json` (the slice's rows stay), `schema/states.json`, `schema/caution.json`, `schema/wikidata-types.json`, `schema/values.json`, `schema/names-guard.json`, `schema/living.json` (the slice's `born_from` 1916 stays).
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `holder`. Example of a person, `data/person/selected-first-00.jsonl`: `{"id":"person/akbar","kind":"person","label":"Akbar",…,"start":{"y":1542},"end":{"y":1605},"rel":[["ruler_of","state/mughal-empire",{"from":1556,"to":1605}],…],"ext":{"wikidata":"Q8597"},…}`; of a state, `data/state/selected-first-00.jsonl`; of a monument, `data/monument/selected-first-00.jsonl`.
- The slice has no example of the classes `event`, `group` and `work`. See the engine's `docs/engineering/02-architecture.md`, section 5, and its made-up records in `fixture/data/event/test-00.jsonl`, `fixture/data/group/test-00.jsonl` and `fixture/data/work/test-00.jsonl`.
- Not to be touched: records with `own: "im"`.

## Steps

1. `node .engine/bin/museum.ts private:check`. An import without the lists stops.
2. `schema/states.json`: the states that ruled a part of this land, in the order of the ages, each with its Q number and years read from the item. At least: Q42534, Q112980583, Q240123, Q1255614, Q4955540, Q110442770, Q5636647 (Habbari), Q249578, Q199443, Q3042057 (Soomra), Q27260 (Samma), Q110608382 (Langah), Q11709, Q4789547 (Arghun), Q2910509 (Tarkhan), Q33296, Q6352367 (Kalhora), Q467627 (Durrani), Q19569014 (Talpur), Q83572, Q139948 (Kalat), Q800236 (Bahawalpur), Q14957246 (Hunza), Q2989491 (Kharan), Q2989469 (Makran), Q1806438 (Las Bela), Q129286, Q2006542, Q843. Q467627 is not in the list; the slice's list `ingest/selected/first.json` uses it. The Achaemenid, Maurya, Indo-Greek, Kushan and Hun states and the Delhi sultanate are not in it either: name them with the number that an item of the harvest gives.
3. The check list calls 74 rows “states and dynasties”; 27 of them have the kind of a former state or a ruling dynasty (`Q3024240`, `Q164950`). 35 have the kind `Q133311`, a tribe, and 3 the kind `Q8436`, a family: they get a row in `leave_out` for the class `state`, with that reason. A tribe with an article of its own may be a `group`; its page belongs to P-53. Read the nine rows that are left one by one: a district, an office or an administration of today is no state.
4. `schema/caution.json`: every person and event of the subjects of the frames, section 2, by number, so that each gets the flag `contested` and waits for its frame.
5. `schema/first-rank.json`, which P-01 began: `person`, `event` and `monument` get the slug of every person, event and monument that stands under “Names that must have a page” in P-10 to P-19e and whose item has 25 sitelinks or more in `index/wikidata/compact.jsonl.gz`. The engine gives importance 1 to these alone. For each write the entry under `none` of `schema/picture-links.json`, as P-01 did, until P-06 has its picture.
6. Write `ingest/wikidata.json`: `v` 1; `max_records` 80000; `aliases` {"en":8,"other":4}; `imp` [40,10]; `person_needs` ["enwiki","arwiki","office"]; `living_needs` ["must-not-miss","imp-1","imp-2"]; `patterns` true; `keep` and `leave_out` with the rows of step 3.
7. Add the step `wikidata` after `im`. Plan, read, import, as “Run an import” says.
8. The offices of today are not the museum's subject: a holder of a present office is kept only by the test of the living. The report counts them; do not lift the test.
9. Read `ingest/reports/joins.md` whole, and the list “the test of must-not-miss” of `ingest/reports/wikidata.md`. A state, a person, an event or a work of the lists that has no record gets a reason.
10. Two persons that the ages need are not in the harvest: the emperor Ashoka (the item Q85743309 has his name and is somebody else's: do not take it) and Alexander. Ask `ground-work` for their items. The Buddha is there, Q9441. All three belong to other lands: each gets a short record with `tie` (section 5d of the engine's architecture).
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
| `ingest/reports/wikidata.md`, the test of must-not-miss | every row of the 74 states has a record or a reason; at least 90% of the 1,478 persons and of the 249 events have one or the other |
| the second reader's table of 200 persons | 200 lines; every fault repaired in the settings |
| `node .engine/bin/museum.ts private:check` | 0 |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard and the odd-facts pass dropped, as numbers; the one number of the private lists.
