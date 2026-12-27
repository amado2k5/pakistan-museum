# P-72 · After the founder's first deploy

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-71; the founder's first deploy to production |
| May run beside | P-81 |
| Model | Sonnet |
| Size | one deploy; a second one of at most 50 changed files |
| Second reader | no |

## Goal

The open museum is looked at with the eyes of a visitor, and a small second deploy proves that a change costs few writes.

## Read

- The engine's `docs/runbook.md`, steps 9 and 10, “When a run fails” and “R2 writes are shared”.

## Inputs

- The run of the founder's deploy on GitHub, read only; `https://pakistan.islam.museum/`; `docs/work-orders/launch.md`.
- Record classes: none is changed. Files that this order writes: one small, true repair in the museum, `ingest/reports/private-lists.json` and `docs/work-orders/launch.md`.

## Steps

1. Read the log of the deploy and the result of the smoke test. Copy the numbers of files and writes into `docs/work-orders/launch.md`.
2. Look at the site as step 9 of the runbook lists it: one page of each of the 27 types of the information architecture (the first page, the map and a quiet page are among them), the field with a name in Urdu, a wrong address, the preview card: 30 looks, at 390 and at 1440 pixels, one row each in `docs/work-orders/proof/P-72-looks.md`.
3. Compare ten pages with the build: the same text and the same stamp.
4. Prepare a small second change that is worth making, for example ten repaired accounts. Predict the number of writes from the build's list of changed files, and write the number down **before** the founder runs it.
5. After the founder ran it: compare. A difference of more than 10% gets a cause, or a row for `engine` in `docs/work-orders/QUESTIONS.md`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The founder starts both deploys. This order starts none.
- If the smoke test failed: stop, and write to the founder with the log's own words and the runbook's step.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a page shows something that must not be public: tell the founder at once, by the page's address, without repeating what it shows;

## Done when

| Command | Result |
|---|---|
| `gh run view <the run> -R amado2k5/pakistan-museum --log` piped to `grep -i smoke` | passed; the lines stand in the pull request |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-72-looks.md 60` | the 30 looks of step 2 on two screens, and last what was seen; 0 open |
| `grep -c 'second deploy' docs/work-orders/launch.md` | 1: the predicted writes, the real ones, and the difference: within 10%, or its cause |
| `node .engine/bin/museum.ts private:check --on <today>`, when the second change touches `content/`, `data/`, `schema/`, `ingest/` or `site/` | 0; `ingest/reports/private-lists.json` is committed |

## Hand back

“Hand back, in every order” of this folder's README. Also: both numbers of writes.
