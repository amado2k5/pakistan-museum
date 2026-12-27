# P-06 · Pictures

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-05; E-14 |
| May run beside | P-07 and P-08; all three write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet for the import; Opus for every look |
| Size | Measured on 26 December 2026: 400 pictures of `met`. Planned by the ground work: 163 sets of Commons, 13,745 files at most (`sources-raw/commons-sets-B.json`), none of them here yet |
| Second reader | yes: an independent reader for a sample of 300 pictures that passed, and for every flag that looks wrong; two readers where the rule asks for two |

## Goal

Pages have pictures with their maker, licence and a description for people who cannot see them. Before anything is uploaded, every picture that could show a prophet, a Companion, the dead or a living private person has been looked at.

## Read

- The engine's `contracts/commons.md`, whole; `contracts/objects.md`, section 7; `docs/runbook.md`, step 3.
- The code that reads the files of this order: `tools/media/look.ts` of E-14 for the looking copies; for the words of a picture `ingest/alt.json`, which the engine's gate reads (`docs/engineering/03-data-and-ingest.md` of the engine, section 7a).
- `docs/engineering/03-information-architecture.md`, section 2.0, “Pictures” and “Preview cards”; `docs/engineering/01-concept.md`, section 10; `docs/engineering/decisions.md`, D10.
- “The look at a picture” and “Run an import” of this folder's README.

## Inputs

- Manifest source `met`, `image` 400 (`cc0`); `wikimedia-commons` when it has lines; `nasa` when it has lines.
- Record class: `media`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/media/test-00.jsonl`. `content/reviews/media.json` exists and is empty.
- **Examples:** the engine's `fixture/data/media/test-00.jsonl` for a record; `{"path":"<path of the manifest line>","label":"A map of the Punjab, 1849","credit":"<maker>, <year>, Wikimedia Commons"}` for a row of `labels` in `ingest/commons.json`; `["media/met-<number>","<title of the file>","A stone relief: a seated man in a pleated robe, two standing men beside him."]` for a row of `ingest/alt.json`.
- Work folder: `$MUSEUM_WORK/media`. No picture goes into git.
- **Files that this order writes:** `ingest/commons.json`; `ingest/alt.json`; `ingest/order.json`; `content/reviews/media.json`; `schema/picture-links.json`; `docs/work-orders/pictures-to-delete.md`; `ingest/reports/commons-queue.jsonl` by the import; `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json`, `site/addresses.lock` and the records and reports that the import changes.

## Steps

1. Read the state. If Commons has no line yet, do the 400 pictures of `met` and send the request; the sets come with P-80.
2. Write `ingest/commons.json`: `v` 1; `sources` ["wikimedia-commons","nasa"]; `group_a_sets` []; `leave_out_sets` ["audio-files","sindhi-pronunciation","urdu-pronunciation","pashto-pronunciation","videos","stamps","imperial-gazetteer-1931-atlas"]; `not_the_country` ["hyderabad, india","punjab, india"]; `depicts` empty; `labels` empty but for the maps of step 5.
3. Add the steps `media` after the objects, plan, import.
4. Look at every picture that waits, as “The look at a picture” says. **Two lists, one for each road by which a picture comes:**
   - **The pictures of the holders (`met`):** `node docs/work-orders/waiting.mjs met` prints each record that waits after the import, with the reason and the object, by the engine's own rule. `ingest/reports/commons-queue.jsonl` holds none of them. Their copies to look at: `node .engine/tools/media/derive.ts --all met`.
   - **Wikimedia Commons:** `ingest/reports/commons-queue.jsonl` lists the pictures that have no record yet, and `node .engine/tools/media/look.ts` (it comes with E-14) makes the copies; `node docs/work-orders/waiting.mjs commons` prints those that have a record and wait.
   Whatever the rule lets pass, a reader also looks at every picture of a religious subject with a human figure, Gandhara's reliefs of the life of the Buddha included, at every picture of human remains, and at every picture from 1900 or later with people in it: these are the first rows of the second reader's table (step 10). For Gandhara the answer says that the figure is the Buddha or a donor and no prophet of Islam.
5. The sets `partition-maps`, `maps-of-kashmir`, `old-maps-of-kashmir` and `maps-of-pakistan`: each map that draws a border gets a row in `labels` of `ingest/commons.json`, `{ "path", "label", "credit" }`: the label has the year, the credit the maker and the year, and the words “Its borders are those of its maker and its year.” The Kashmir note is printed by the page: look that `site/templates/` prints it on a media page whose picture is a map, and add it there if it does not. A map without a maker or a year is refused at its look.
6. Write the alt text of each picture that is the first of a record of importance 1 or 2 into `ingest/alt.json`, rows `["media/<id>", "<title of the file>", "<alt text>"]` (never into `data/`; the title is the label of the media record, or the run stops): what is seen, in one or two sentences, without a judgment. The others take the engine's line from their record.
7. Import again. `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `node .engine/tools/media/share.ts`, `node .engine/tools/media/pack.ts --family cards`. Then `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
8. In `schema/picture-links.json` take away each entry under `none` whose record has a picture now; the check `licences` finds one that is forgotten.
9. Write `docs/work-orders/pictures-to-delete.md`: the files that must not be in the bucket, by file name and reason, for the founder. If there is none, the file says so with the day. It names no person.
10. Second reader: 300 pictures that passed (all of them when there are fewer), and every picture whose flag looks wrong. No flag is taken out: a wrong one is a row in `docs/work-orders/QUESTIONS.md` with the id of the picture (“A flag stays” of this folder's README). Repair, and run step 7 again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A picture that waits is not shown. Nobody shortens the wait by changing the words of a record.
- No upload. The founder starts the media workflow.
- The first pictures of the Kalash, of shrines and of processions show people: a private person who may be alive and can be known is refused.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the rule and your eyes disagree: write the picture's id and what is seen;
- a licence template that no list of the engine knows.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check depiction` and `check licences` | both pass |
| `python3 -I docs/work-orders/proof.py pictures` | 0 waiting pictures without a row in `docs/work-orders/QUESTIONS.md` (a picture that waits for an answer has its row there, with its id); 0 rows of `ingest/alt.json` without its three parts; 0 first pictures of importance 1 and 2 without a row |
| `grep -c '20[0-9][0-9]-[01][0-9]-[0-3][0-9]' docs/work-orders/pictures-to-delete.md` | 1 or more: the day |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-06-reader.md 300` | 300 rows or more (all pictures that passed when there are fewer); 0 open. `git diff origin/main -- schema/flags.lock.json` shows no line that is gone |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures by source: lines, passed, refused, waiting, by reason as a number; the size of the packs.
