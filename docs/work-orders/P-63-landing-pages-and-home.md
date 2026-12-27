# P-63 · The landing pages and the first page

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-10, P-11, P-12, P-13, P-14, P-15, P-16, P-17, P-18, P-19, P-19a, P-19b, P-19c, P-19d, P-19e; P-20, P-21, P-22, P-23, P-24, P-25, P-26 |
| May run beside | P-50a to P-55, P-61, P-62; it shares `site/data/pages.json` with them (“Files that several orders write”) |
| Model | Opus for the words; Sonnet for the templates |
| Size | the ten landing pages of `docs/engineering/03-information-architecture.md`, sections 2.1 to 2.7, 2.18, 2.22 and 2.24, and the pages of an age in a land: at most 105 (15 ages by 7 lands), and one only where the land has a record of that age |
| Second reader | no; a fresh reader comes in P-71 |

## Goal

The first page and each page behind a header word show the real museum: true numbers, all fifteen seals, seven lands as equals, and a way on from everywhere.

## Read

- `docs/engineering/03-information-architecture.md`, sections 1.1 to 2.7, 2.18, 2.22, 2.24, 3 to 6; `docs/engineering/04-design-system.md`, sections on the frame, the seals and the themes; `docs/engineering/02-journeys.md`, section 1.

## Inputs

- The slice's templates `site/templates/landings.ts`, `site/templates/lists.ts`, `site/museum.ts`, `site/strings/en.json`; `site/data/pages.json`, `site/data/seals.json` with fifteen seals; `content/notes/home/index.json`.
- **Example:** the slice's own first page and landing pages: `npm run build`, then `dist/index.html`, `dist/place/index.html`, `dist/age/index.html`.
- The records and texts of groups A and B. Record classes: all; none is changed.
- Not to be touched: a text of another order. A fault in one goes to its order as a line in the pull request.

## Steps

1. Branch `wo/P-63-landing-pages-and-home` from `main`.
2. The first page, section 2.1: the short text about the land, 80 to 140 words, written anew from the texts of the lands and ages, with five to eight marked words and their notes in `content/notes/home/index.json`; the start of the fifteen seals; the seven lands from north to south; the ways on in `home` of `site/data/pages.json`.
3. Places, Ages, People, Things and Tongues, sections 2.2 to 2.6, each with its blocks in the order written there. Each number is counted from the data and has its `data-claim`, as section 6 asks.
4. Look at the fifteen seals side by side at 24 pixels in both themes: each can be told from the others. Two that are too near each other: change the one of the later age in plain lines, and tell its order.
5. The pages `/area/<land>/<age>/`: each that exists leads on to the next age and the next land that have records. A land without a record of an age has no such page: its seal says “nothing recorded yet” and is no link. Count both, together 105.
6. The stories page, the list of all names and the map page with real records.
7. Walk from every header word to a record and back without the browser's Back key. Repair in the theme.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No number is typed. No “largest”, “oldest” or “first” without a source.
- The seven lands have the same size, weight and order everywhere.
- A page that waits for its readers is named without a link.
- The picture of the first page passed its look and shows no person who is never shown, and no subject of a frame.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a landing page has a block that no record can fill: leave it out as section 2 allows, or ask when section 2 does not say;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check:built` | passes; every `data-claim` equals its count |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: every address and file that `site/promises.json` names is there |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-63-blocks.md 10` | one row for each landing page: address, the blocks that its section names, the blocks in the built page in their order, and last “the same” or what was left out by which rule; 0 open |
| `ls -d dist/area/*/*/` piped to `wc -l`, and `grep -o 'nothing recorded yet' dist/area/*/index.html` piped to `wc -l` | 105 together |
| `grep -o 'href="/age/[a-z-]*/"' dist/age/index.html` piped to `sort -u` and `wc -l`; the same for `dist/index.html` | 15, and 15 |
| `npm run check`, `npm run build`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures of the first page at 390 and 1440 pixels in both themes.
