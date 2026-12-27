# P-62 · The graph

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/pages.json` (“Files that several orders write”) |
| Model | Haiku |
| Size | the number of records after P-09; limits 170,000 nodes and 340,000 relations (85% is 144,500 and 289,000). `min_nodes` 16 in `museum.json` is 80% of the 21 nodes of the slice; P-71 sets the floors |
| Second reader | no |

## Goal

The connections of the museum fit into the graph database with room to spare, and “How are these two connected” finds a path between the things that a visitor picks.

## Read

- The engine's `docs/engineering/05-graph.md`; `docs/engineering/03-information-architecture.md`, section 2.25.
- `schema/graph.json`, `floors` in `museum.json`.

## Inputs

- `data/`; `node .engine/bin/museum.ts graph:plan`; the three pairs `between` in `site/data/pages.json`.
- **Example:** the three pairs of the slice in `between`; the slice's own plan: run it on `main` first, and note the number.
- Not to be touched: the database. This order writes no node.

## Steps

1. Branch `wo/P-62-graph` from `main`. `node .engine/bin/museum.ts graph:plan --summary "$MUSEUM_WORK/graph.md"`. Write down nodes, relations and the largest classes.
2. If a number is above 85%: leave out of the projection first the villages without a relation of their own beyond `in_area`, then the works without a page, through `schema/graph.json`. Plan again.
3. Write the planned numbers into `docs/work-orders/STATE.md` as the proposal for `floors.min_nodes`: 80% of the planned nodes, rounded down to a thousand. `museum.json` is not changed here: P-71 sets the floors.
4. Choose twelve pairs for `between` in `site/data/pages.json`: records that a visitor would think far apart, of different ages and lands, with a path of three to six steps. No pair has a page under a frame at an end. Read each path aloud: every step is a true sentence with a source. One row for each pair in `docs/work-orders/proof/P-62-pairs.md`: the two ids, the path as `/between/` prints it, its steps, and last “true, each step has a source”.
5. Check, build, look at `/between/` with and without scripts.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The projection leaves records out of the graph, never out of the museum.
- A relation that a frame governs (who conquered, who belongs to whom) is not used as a step of a chosen pair.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is above the limit after both cuts of step 2;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations |
| `grep P-62 docs/work-orders/STATE.md` | the planned nodes and relations, and the proposal for `floors.min_nodes` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-62-pairs.md 12` | 12 rows, 0 open; each path was read from the built site |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the numbers of the plan before and after; the classes that were cut.
