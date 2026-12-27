# P-09 · Flags, gaps, and the sharing out of the accounts

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-03; P-04; P-05; P-06; P-07; P-08 |
| May run beside | P-09a, which touches no record; nothing else, because it reads every record |
| Model | Sonnet; the second reader Opus |
| Size | every record of `data/`, counted with `wc -l data/*/*.jsonl`; estimated 15,000 to 50,000 after P-04. The slice has 27 records in ten classes |
| Second reader | yes: every record that is flagged never shown, human remains, modern dead or contested, and a sample of 200 that were not flagged |

## Goal

Every record carries the flags that protect it, before anybody writes about it. The museum knows what it lacks, and each later order knows exactly which records are its own to tell.

## Read

- The engine's `docs/engineering/03-data-and-ingest.md`, sections 6 and 7; `docs/engineering/08-editorial-method.md`, sections 6, 7 and 11.
- `docs/engineering/05-editorial-frames.md`, sections 2, 3 and 6.
- “The look at a picture” and “How the accounts are shared out” of this folder's README.

## Inputs

- `data/`, `ingest/reports/`, `schema/flags.lock.json`, `contested` of `ingest/places.json` and `ingest/wikidata.json`, `schema/living.json`, and the six lists of `index/must-not-miss/`.
- **Files that this order writes:** `docs/work-orders/accounts.md`, `ingest/reports/missing.json`, `docs/work-orders/missing.md`.
- Example of a record that carries a frame: `monument/shrine-of-data-ganj-bakhsh` in `data/monument/selected-first-00.jsonl`, with its frame in `schema/perspectives.json`.

## Steps

1. Run the whole import once more with every step, and `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
2. List every flag with its number, and every flagged record by class. The second reader reads each of these records against its sources.
3. For each row of the frames, section 2, find the records that it covers, and look that each has `contested` or its frame: persons, events, places, monuments, groups. What is missing goes into `contested` of `ingest/places.json` (a place) or of `ingest/wikidata.json` (a person, an event, a state, a work, a group), or as `"flags":["contested"]` into the list of a record by hand; then the import runs again. `schema/caution.json` leaves people out and flags nobody: it is not touched.
4. Read 200 records that have no flag, chosen as every n-th over all classes, and look for a prophet, a Companion, remains, the modern dead, a tie to a blocked organisation, and a living private person.
5. Every picture that waits gets its look, and the import and the packing run again.
6. Write `docs/work-orders/accounts.md` as “How the accounts are shared out” says: one table with the columns record (the id between backticks), label, class, age, land, importance, order. The order is the last column, and nothing else stands in it: the proof of each later order reads it. One order for each record. A record of two ages goes to the age of its beginning, a record of two lands to the first in the fixed order.
7. Write `docs/work-orders/missing.md` from `ingest/reports/missing.json`: for each class, how many records have no date, place, picture, licence or second source; for each age and each land, how many records there are; which **states, places, buildings and works** of `index/must-not-miss/` have no record, and why; the persons and the events without one are one number together, without a reason. Send it to `ground-work` as one request. **What the orders name and the harvest lacks** was asked for on 26 December 2026. Six files and ten items came; “What the ground work saved on request” of this folder's README names them. Ask again, unless they have come since, for these:
   - al-Baladhuri, The Origins of the Islamic State, part II, translated by Murgotten, 1924, `originsofislamic02albauoft` (P-07, P-18, P-54b).
   - The data of the Hindu Kush Areal Typology, `https://hindukush.clld.org/`, CC BY 4.0 (P-53).
   Do not ask again for the five works that the README lists as “link and record only”: a person saves them by hand or nobody does.
8. Second reader, repair in the settings, import again, check, build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No protective flag is taken out, `contested` neither (“A flag stays” of this folder's README).
- The reports name no private person and no id of a private list.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a record carries a flag that no rule explains;
- an age or a land has fewer than 20 record pages (`floors.chapter_pages`): name the class that is missing and the source that could fill it.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-09-reader.md 200` | one row for each flagged record and for 200 others, by id; 0 open |
| `python3 -I docs/work-orders/proof.py accounts all` | no record twice, no order that this folder lacks, the number for each order; the records of importance 1 without a row are ages, lands, sources and records under a frame: name any other |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of flags; the table of records by age and land; the table of accounts by order: it is the size of each order of group B.
