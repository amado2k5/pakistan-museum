# P-09 · Flags, gaps, and the sharing out of the accounts

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-03; P-04; P-05; P-06; P-07; P-08; the engine command `museum flags:lock` (engine pull request 30, open on 26 December 2026) |
| May run beside | nothing: it reads every record |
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

- `data/`, `ingest/reports/`, `schema/flags.lock.json`, `schema/caution.json`, `schema/living.json`, and the six lists of `index/must-not-miss/`.
- Files to write: `docs/work-orders/accounts.md`, `ingest/reports/missing.json`, `docs/work-orders/missing.md`.
- Example of a record that carries a frame: `monument/shrine-of-data-ganj-bakhsh` in `data/monument/selected-first-00.jsonl`, with its frame in `schema/perspectives.json`.

## Steps

1. Run the whole import once more with every step, and `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
2. List every flag with its number, and every flagged record by class. The second reader reads each of these records against its sources.
3. For each row of the frames, section 2, find the records that it covers, and look that each has `contested` or its frame: persons, events, places, monuments, groups. What is missing goes into `schema/caution.json`, and the import runs again.
4. Read 200 records that have no flag, chosen as every n-th over all classes, and look for a prophet, a Companion, remains, the modern dead, a tie to a blocked organisation, and a living private person.
5. Every picture that waits gets its look, and the import and the packing run again.
6. Write `docs/work-orders/accounts.md` as “How the accounts are shared out” says: a table with record, label, class, age, land, importance, order. One order for each record. A record of two ages goes to the age of its beginning, a record of two lands to the first in the fixed order.
7. Count, for each district, the ages that have records there: the table “districts and ages” in the pull request. It is the material for question 5 of the README.
8. Write `docs/work-orders/missing.md` from `ingest/reports/missing.json`: for each class, how many records have no date, place, picture, licence or second source; for each age and each land, how many records there are; which rows of `index/must-not-miss/` have no record, and why. Send it to `ground-work` as one request.
9. Second reader, repair in the settings, import again, check, build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A protective flag is never removed by whoever gains from its removal. A second, independent reader decides, with a line in the review file.
- The reports name no private person and no id of a private list.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a record carries a flag that no rule explains;
- an age or a land has fewer than 20 record pages (`floors.chapter_pages`): name the class that is missing and the source that could fill it.

## Done when

| Command | Result |
|---|---|
| the second reader's table | every flagged record and 200 others; no open row |
| the rows of `docs/work-orders/accounts.md` | one for each record of importance 1, and for half of importance 2; no record twice; no order that this folder lacks |
| the import run a second time, then `git status --short` | no new change |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts private:check` | 0 |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of flags; the table of records by age and land; the table of accounts by order: it is the size of each order of group B.
