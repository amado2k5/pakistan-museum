# P-10 · Age 1: The first people

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 5 to 15 accounts, from two sites of the check list and the deep-time sites of P-02. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The first people” at `/age/the-first-people/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. It is the age before the first farmers: tools, camps and rock shelters, and no writing.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-first-people` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Biagi on thirty years of surveys in Sindh and Las Bela, in the harvest: `$MUSEUM_RAW/articles/edizionicafoscari.unive.it/biagi-sindh-lasbela.pdf` (CC BY 4.0; `https://doi.org/10.30687/978-88-6969-252-9/010`); the articles “Riwat” and “Soanian” of the English Wikipedia; `p3k14c`, open radiocarbon dates (CC0), by its rows; the gazetteers for the places. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/the-first-people.md` with its `.cites.json`; `content/notes/period/the-first-people.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-10-the-first-people` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: a struck stone: a drop shape with three facets drawn as lines): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `the-first-people`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: what the oldest stone tools are and how they were dated, with the doubt that the sources state about Riwat; the camps of the Rohri hills and the flint that was worked there; the caves of Sanghao; the coast; that nothing is known of names, languages or beliefs.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Riwat Q3938071, Sanghao Q17113866. The Soan valley, the Rohri hills and the coast of Sindh have a page where P-02 made one. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **No tension card** belongs to this age by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one of them explains how a stone tool is dated.
8. Build, check at `/age/the-first-people/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources give dates for Riwat that are more than 500,000 years apart: both stand in the text, and the row goes to the question list if one of them was withdrawn;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-first-people.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-first-people.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-10`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-10`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/the-first-people/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
