# P-23 · The land Islamabad

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 10 to 20 accounts of places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Islamabad” at `/area/islamabad-territory/` tells this land with its rivers, towns, languages and ages, and its best-known places, routes and sites can be read about. A visitor whose family comes from here finds their town, with its name in its own language.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.2, 2.9, 2.10, 2.11 and 4.1. A land stands at `/area/<slug>/` (decision D13 of `docs/engineering/decisions.md`).
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/islamabad-territory` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose land it is.
- **Measured on 26 December 2026** with the outline of geoBoundaries over `index/wikidata/compact.jsonl.gz` and the check lists: 255 items with a position; 7 of the 1,000 best-known places and 13 sites of the check lists. By the rough outline Rawalpindi Q93230 falls in here; it belongs to Punjab.
- **Sources, in the order in which they are opened:** the articles “Islamabad” and “Doxiadis plan of Islamabad” of the English Wikipedia, by revision; the Rawalpindi gazetteer 1894, `in.ernet.dli.2015.35248`, for the villages before the city; Marshall 1918, `cu31924024121125`, for Giri and the Margalla; the Department of Archaeology and Museums, `https://doam.gov.pk/` (a link); Lok Virsa, `https://lokvirsa.org.pk/` (a link). A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/lahore.md`, `content/notes/place/lahore.json`, `data/place/selected-first-00.jsonl`.
- **Files that this order writes:** `content/en/area/islamabad-territory.md` with its `.cites.json`; `content/notes/area/islamabad-territory.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-23-islamabad-territory` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: why a new capital was planned, and when the government moved; the plan of sectors and its planner; the villages that were there, Saidpur among them, and what happened to their people; the shrines of Golra and Nurpur Shahan; the Faisal Mosque and its architect; the hills and their leopards.
3. **The languages,** with a cited count and its year: Punjabi Q58635, Pashto Q58680, Urdu Q1617, Pahari-Pothohari Q115823263. Look at `/area/islamabad-territory/`: the names stand under “In its own tongue” in the order of section 4.1 of the information architecture.
4. **Towns and nature that must have a page** (Q numbers read in the harvest): Islamabad Q1362, Saidpur Q7399985, Golra Sharif Q3695133. The Margalla Hills and Rawal Lake, where P-02 made them.
5. **Sites and buildings that must have a page:** the Faisal Mosque Q500983, Aiwan-e-Sadr Q4699379, the Pakistan Monument Museum Q86452047, Giri Q66134819. One that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and routes. The account of a monument belongs to its age.
7. **The pages of the ages** at `/area/islamabad-territory/<age>/`: open each that the build made (an age without a record in this land has no page: its seal says “nothing recorded yet” and is no link), compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The margin, the build, and the look at `/area/islamabad-territory/`: the last note leads to Punjab. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- The label on every page is “Islamabad”; the record's id says `islamabad-territory`, and the city is `place/islamabad` at its own address.
- The Faisal Mosque is told for its building. An event there or in another mosque of the city that a frame covers belongs to P-52.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- fewer than 20 record pages come together: this is one city, not a province. Report the number.
- the census and another source differ by more than a fifth on the speakers of a language: both stand, with their years.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/islamabad-territory.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/islamabad-territory.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-23`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-23`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/islamabad-territory/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
