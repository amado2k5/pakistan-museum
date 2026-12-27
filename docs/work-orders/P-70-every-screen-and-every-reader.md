# P-70 · Every screen and every reader

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | all of group B: P-10 to P-19e, P-20 to P-26, P-30a to P-30d, P-31, P-32, P-40 to P-40c, P-50a to P-55, P-60 to P-65 |
| May run beside | nothing: it reads and repairs the whole site |
| Model | Sonnet; Opus for what a screen reader hears |
| Size | six screens by two themes by 30 kinds of pages: 360 looks, and the whole site by `check:browser` |
| Second reader | no |

## Goal

The museum can be read on a small phone in the sun, on a school computer, with a keyboard, by a screen reader, on a slow line, and without scripts, in every script that it shows.

## Read

- `docs/engineering/03-information-architecture.md`, section 5; `docs/engineering/04-design-system.md`; `docs/engineering/02-journeys.md`, the parts on access.
- The engine's `docs/engineering/01-pitfalls.md`.

## Inputs

- The built site: `npm run build` then `node .engine/bin/museum.ts serve`; `site/check-pages.json`.
- Screens: 390×844, 844×390, 740×360, 768×1024, 1440×900, 1920×1080; themes “Paper” and “Lamp black”.
- **Example** of a row of the table of looks: `| /age/the-indus-cities/ | 740×360 | Lamp black | the row of seals runs beside the screen | repaired in site/styles/ |`.
- Record classes: none is changed. Repairs stand in `site/styles/`, `site/templates/` and `site/strings/en.json`.

## Steps

1. Branch `wo/P-70-every-screen-and-every-reader` from `main`. Choose for each of the 27 page types of the information architecture one real page, and three more: the longest text, the page with the most names, the page with the longest word. Add them to `site/check-pages.json`.
2. Look at each at the six screens in both themes, one row for each look in `docs/work-orders/proof/P-70-looks.md`: nothing is cut, nothing lies on something else, no line runs beside the screen; Nastaliq is whole above and below its line; a name of right-to-left script does not turn its neighbour.
3. With the keyboard alone: skip link, header, field, notes, “In its own tongue”, the row of seals, the map's list, the theme switch. The focus is always seen.
4. The outline that a screen reader gets: one first heading, headings in order, each foreign string with its language, each seal with the name of its age, each picture with its text.
5. Without scripts: the eight journeys of `docs/engineering/02-journeys.md` can be walked. On a slow line (1.5 megabits, 300 milliseconds): the text stands before the pictures and nothing jumps.
6. With reduced motion, with 200% text, and printed: the page keeps its text and its sources.
7. Repair in the museum's theme. A fault of the engine is written into the pull request, with the page, the screen and what is seen, and as one row for `engine` into `docs/work-orders/QUESTIONS.md`: no order opens an issue in another repository.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A page that waits for an answer of the founder, or an order that is held by one, does not hold this order: list it in the pull request, and look at it when it comes.
- A check is never weakened, no page is taken out of `site/check-pages.json`, and no text is shortened to fit.
- A repair of a colour keeps the contrast that the design system states.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a repair would change a decision of `docs/engineering/decisions.md`;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-70-looks.md 360` | 360 rows (30 pages, 6 screens, 2 themes): page, screen, theme, what is seen, and last “right” or its repair; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-70-journeys.md 8` | the eight journeys without scripts, and last what was repaired; 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check:browser` | passes on all pages of `site/check-pages.json` |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the faults by kind; the faults of the engine, with their rows in `docs/work-orders/QUESTIONS.md`.
