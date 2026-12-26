# P-06 · Pictures

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-05; E-14; the engine command `museum flags:lock` and the rule of `tools/safety/pictures/rule.ts` (engine pull request 30, open on 26 December 2026) |
| May run beside | P-07 and P-08, in their own files |
| Model | Sonnet for the import; Opus for every look |
| Size | Measured on 26 December 2026: 400 pictures of `met`. Planned by the ground work: 163 sets of Commons, 13,745 files at most (`sources-raw/commons-sets-B.json`), none of them here yet |
| Second reader | yes: an independent reader for every protective flag that was removed, and for a sample of 300 pictures that passed; two readers where the rule asks for two |

## Goal

Pages have pictures with their maker, licence and a description for people who cannot see them. Before anything is uploaded, every picture that could show a prophet, a Companion, the dead or a living private person has been looked at.

## Read

- The engine's `contracts/commons.md`, whole; `contracts/objects.md`, section 7; `docs/runbook.md`, step 3.
- `docs/engineering/03-information-architecture.md`, section 2.0, “Pictures” and “Preview cards”; `docs/engineering/01-concept.md`, section 10; `docs/engineering/decisions.md`, D10.
- “The look at a picture” and “Run an import” of this folder's README.

## Inputs

- Manifest source `met`, `image` 400 (`cc0`); `wikimedia-commons` when it has lines; `nasa` when it has lines.
- Record class: `media`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/media/test-00.jsonl`. `content/reviews/media.json` exists and is empty.
- Work folder: `$MUSEUM_WORK/media`. No picture goes into git.

## Steps

1. Read the state. If Commons has no line yet, do the 400 pictures of `met` and send the request; the sets come with P-80.
2. Write `ingest/commons.json`: `v` 1; `sources` ["wikimedia-commons","nasa"]; `group_a_sets` []; `leave_out_sets` ["audio-files","sindhi-pronunciation","urdu-pronunciation","pashto-pronunciation","videos","stamps","imperial-gazetteer-1931-atlas"]; `not_the_country` ["hyderabad, india","punjab, india"]; `depicts` and `labels` empty.
3. Add the steps `media` after the objects, plan, import.
4. Look at every picture that waits, as “The look at a picture” says. Always looked at, whatever the rule says: a religious subject with a human figure, Gandhara's reliefs of the life of the Buddha included; every picture of human remains; every picture from 1900 or later with people in it. For Gandhara the answer says that the figure is the Buddha or a donor and no prophet of Islam.
5. The sets `partition-maps`, `maps-of-kashmir`, `old-maps-of-kashmir` and `maps-of-pakistan`: each map that draws a border gets the credit with its maker and year, and the Kashmir note. A map without a maker or a year is left out.
6. Write the alt text of each picture that is the first of a record of importance 1 or 2: what is seen, in one or two sentences, without a judgment. The others take the engine's line from their record.
7. Import again. `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `node .engine/tools/media/share.ts`, `node .engine/tools/media/pack.ts --family cards`. Then `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
8. In `schema/picture-links.json` take away each entry under `none` whose record has a picture now; the check `media` finds one that is forgotten.
9. Write `docs/work-orders/pictures-to-delete.md`: the files that must not be in the bucket, by file name and reason, for the founder. If there is none, the file says so with the day. It names no person.
10. Second reader: every protective flag that was removed, and 300 pictures that passed (all of them when there are fewer). Repair, and run step 7 again.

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
| the number of waiting pictures in the report of the rule | 0, or each has a row in `docs/work-orders/QUESTIONS.md` |
| `docs/work-orders/pictures-to-delete.md` | exists, with a day |
| the second reader's table | 300 pictures and every removed flag, each with an answer |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures by source: lines, passed, refused, waiting, by reason as a number; the size of the packs.
