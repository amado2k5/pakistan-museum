# P-13 · Age 4: After the cities

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-12 for the shared tension card |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 6 to 15 accounts, from six names of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, because the origin of the Vedic peoples is a subject of the frames |

## Goal

The page “After the cities” at `/age/after-the-cities/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. It runs from the last Indus cities to the Persian kings: villages, graves, iron and the first hymns.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/after-the-cities` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Olivieri 2022 on Swat, in the harvest: `$MUSEUM_RAW/articles/edizionicafoscari.unive.it/stoneyards-gandhara.pdf` (CC BY 4.0; `https://edizionicafoscari.unive.it/it/edizioni/libri/978-88-6969-577-3/`); the survey of Elanai-kamar in Swat, `https://doi.org/10.1016/j.ara.2026.100739` (link and record only: “What the ground work saved on request” of this folder's README); the articles “Pirak”, “Gandhara grave culture” and “Cemetery H culture” of the English Wikipedia; Denisenko 2025 on the rock art of the upper Indus, `https://nguhist.elpub.ru/jour/article/view/2907`. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/after-the-cities.md` with its `.cites.json`; `content/notes/period/after-the-cities.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-13-after-the-cities` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: a plain jar with two bands): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `after-the-cities`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: what went on after the cities: villages, new crops, the horse and iron at Pirak; the graves of Swat, in words; the rivers that the Rigveda names, as the text's own geography; Gandhara and Taxila as first known names; the grammarian Panini, with what is and what is not known of where he lived.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Pirak Q4363252, Jhukar Q52084093, Gandhara (the early kingdom) Q112980583, Pushkalavati Q625407, Panini Q189725, the Rigvedic rivers Q3478959. Cemetery H is a part of Harappa's page. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. It shows the card of P-12, `who-the-people-of-the-indus-cities-were`, once that card has its line.
7. **The margin:** 6 to 10 notes on marked words of the text of the age.
8. Build, check at `/age/after-the-cities/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- The Rigveda is told as the text of a living tradition: “the hymns say”.
- The graves of Swat are human remains: words, no picture.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source uses the word “invasion” for the coming of the Vedic peoples: it is that source's word and goes under its label;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/after-the-cities.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/after-the-cities.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-13`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-13`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/after-the-cities/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
