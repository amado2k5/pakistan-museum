# P-71 · Ready to open

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-70 |
| May run beside | nothing |
| Model | Sonnet; the reader Opus |
| Size | 8 journeys, 5 workflows, one list of launch checks |
| Second reader | yes: a fresh reader who has seen nothing of this folder walks the eight journeys of `02-journeys.md` and reports where it got lost |

## Goal

The founder gets one message with everything that is needed to open the museum: what is ready, what to start in which order, with which fields, and what to look at afterwards.

## Read

- The engine's `docs/runbook.md`, from “Before anything” to “Roll back”; `docs/engineering/02-journeys.md`, section 2: eight journeys.
- `docs/engineering/06-registry.md` of the engine: the head of the page and the registry.

## Inputs

- `museum.json` with its floors; `docs/work-orders/pictures-to-delete.md`; `docs/work-orders/QUESTIONS.md`; `.github/workflows/` of the museum.
- The clean-up script of islam.museum, `scripts/r2-cleanup.mjs` in `amado2k5/islam-museum`: read on GitHub, never edited.
- **Example** of the table of the fields: the engine's `docs/runbook.md`, “The fields of each workflow”, the rows of Pakistan.
- Record classes: all, counted. Files that this order writes: `museum.json`, `docs/work-orders/launch.md`.

## Steps

1. Branch `wo/P-71-ready-to-open` from `main`. Set these seven numbers of `floors` in `museum.json` from the real counts, each at 80% to 90% of what is there, and give a reason for each that becomes lower than it is today: `min_nodes` (the present 15000 is Egypt's number and no target: take the proposal of P-62, compared with a new `graph:plan`), `min_pages`, `chapter_pages`, `stories`, `guides`, `start_people`, `typed_queries`. The others stay: `major_accounts` 0.5 and `cornerstone_accounts` 1 are shares, `connections`, `chapter_words` and `chapter_citations` are the least that one page needs, and `same_point` is a most.
2. **`max_writes` is a ceiling and no floor:** above it a deploy stops. It is 2000 today, for the slice. Take the number of files of the build, `find dist -type f -not -path 'dist/_meta/*' | wc -l`, and set `max_writes` to it, rounded up to the next thousand: a first deploy writes every file once. The pictures and the tiles have their own runs, whose number the founder reads from the plan and types into the field. Compare the sum of all (the pages twice, for UAT and production) with “R2 writes are shared” of the runbook.
3. `node .engine/bin/museum.ts check:launch`. Repair each finding, or name the order that owes it and stop.
4. The fresh reader walks the eight journeys on the built site, one by one, as the person that each describes, and writes where it was lost, what it did not understand and what it missed. Repair, and let the reader walk the failed ones again.
5. Look that the folder `pakistan` is on the protected list (`SEPARATE`) of islam.museum's clean-up script, `scripts/r2-cleanup.mjs` in `amado2k5/islam-museum`: `gh api repos/amado2k5/islam-museum/contents/scripts/r2-cleanup.mjs -H 'Accept: application/vnd.github.raw' | grep -n pakistan`. `check:launch` asks the same. If it is not there, write the line for the founder; do not edit.
6. Write `docs/work-orders/launch.md`: the steps of the runbook with their order for this museum; the table of “The fields of each workflow” with every field that is known, and **“the founder reads it from the plan-only run”** where the runbook asks for one, because plan-only runs are the founder's too; the pictures to delete; the estimate of writes (new files of pages, pictures and tiles, counted from the build) against the budget that the museums share; the secrets **by name only**.
7. The open rows of `docs/work-orders/QUESTIONS.md` with what the site does until each is answered.
8. Write the message to the founder as the first part of `docs/work-orders/launch.md`, under “To the founder”, at most 300 words, and copy it into the pull request. The session that leads this folder reads the pull request and hands the message on. Start nothing.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No workflow, no deploy, no upload and no dry run is started.
- No secret is asked for, read, printed or written down.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- `check:launch` fails for a reason that no order owns;
- the sum of all writes does not fit into what is left of the month's free million, less the fifth that the runbook keeps for repairs;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check:launch` | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-71-journeys.md 8` | eight journeys: who, the way that was walked, where the reader was lost, and last what was repaired; 0 open |
| `grep -c 'the founder reads it from the plan-only run' docs/work-orders/launch.md` | 3 or more: `max_writes` of the runs for UAT, production and media, as the runbook's table has them |
| `find dist -type f -not -path 'dist/_meta/*'` piped to `wc -l`, and `grep max_writes museum.json` | the second is the first, rounded up to the next thousand |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the message for the founder, as it was sent.
