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
- The clean-up script of islam.museum: read on GitHub, never edited.
- Record classes: all, counted. Files that this order writes: `museum.json`, `docs/work-orders/launch.md`.

## Steps

1. Branch `wo/P-71-ready-to-open` from `main`. Set the floors in `museum.json` from the real counts, each at 80% to 90% of what is there, and give a reason for each that becomes lower than it is today. The present `min_nodes`, 15000, is Egypt's number and not a target: take the proposal of P-62, compared with a new `graph:plan`.
2. `node .engine/bin/museum.ts check:launch`. Repair each finding, or name the order that owes it and stop.
3. The fresh reader walks the eight journeys on the built site, one by one, as the person that each describes, and writes where it was lost, what it did not understand and what it missed. Repair, and let the reader walk the failed ones again.
4. Look that the folder `pakistan` is on the protected list of islam.museum's clean-up script. If it is not, write the line for the founder; do not edit.
5. Write `docs/work-orders/launch.md`: the steps of the runbook with their order for this museum; the table of “The fields of each workflow” with every field that is known, and **“the founder reads it from the plan-only run”** where the runbook asks for one, because plan-only runs are the founder's too; the pictures to delete; the estimate of writes (new files of pages, pictures and tiles, counted from the build) against the budget that the museums share; the secrets **by name only**.
6. The open rows of `docs/work-orders/QUESTIONS.md` with what the site does until each is answered.
7. Send the message to the founder through the session that leads this folder. Start nothing.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No workflow, no deploy, no upload and no dry run is started.
- No secret is asked for, read, printed or written down.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- `check:launch` fails for a reason that no order owns;
- the estimate of writes is above `floors.max_writes`;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check:launch` | passes |
| the reader's report | eight journeys, each walked to its end |
| `docs/work-orders/launch.md` | every field of the runbook's table has a value or the words of step 5 |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the message for the founder, as it was sent.
