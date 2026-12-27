# P-21 · The land Azad Jammu and Kashmir

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 15 to 25 accounts of places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no. The Kashmir note and the words for the status are read by the second reader of P-51 |

## Goal

The page “Azad Jammu and Kashmir” at `/area/azad-jammu-and-kashmir/` tells this land with its rivers, towns, languages and ages, and its best-known places, routes and sites can be read about. A visitor whose family comes from here finds their town, with its name in its own language.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.2, 2.9, 2.10, 2.11 and 4.1. A land stands at `/area/<slug>/` (decision D13 of `docs/engineering/decisions.md`).
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- “The Kashmir note” of this folder's README; `docs/engineering/05-editorial-frames.md`, the row “Jammu and Kashmir”.

## Inputs

- The record `area/azad-jammu-and-kashmir` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose land it is.
- **Measured on 26 December 2026** with the outline of geoBoundaries over `index/wikidata/compact.jsonl.gz` and the check lists: 767 items with a position; 41 of the 1,000 best-known places and one site of the check lists: the thinnest of the seven lands.
- **Sources, in the order in which they are opened:** the Gazetteer of Kashmir 1873, `in.ernet.dli.2015.181583`; the Imperial Gazetteer, Kashmir and Jammu 1909, `in.ernet.dli.2015.207011`; Lawrence 1895, `valleyofkashmir00lawruoft`; Kalhana's Rajatarangini in Stein's English for Sharada, `RajataranginiVol1`; the government's own page, `https://ajk.gov.pk/` (a link); the articles of the towns, by revision. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/lahore.md`, `content/notes/place/lahore.json`, `data/place/selected-first-00.jsonl`.
- **Files that this order writes:** `content/en/area/azad-jammu-and-kashmir.md` with its `.cites.json`; `content/notes/area/azad-jammu-and-kashmir.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-21-azad-jammu-and-kashmir` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: the valleys of the Neelum and the Jhelum; the hills of Poonch, Kotli and Mirpur; Sharada, a temple and a seat of learning, by the texts that name it; the reservoir of Mangla, the people who were moved, and the many who went to Britain; the earthquake of 8 October 2005, with its counts and who counted.
3. **The languages,** with a cited count and its year: Pahari-Pothohari Q115823263, Gujari, Kashmiri Q33552, Hindko Q382273, Urdu Q1617. Look at `/area/azad-jammu-and-kashmir/`: the names stand under “In its own tongue” in the order of section 4.1 of the information architecture.
4. **Towns and nature that must have a page** (Q numbers read in the harvest): Muzaffarabad Q461307, Mirpur Q2579925, Bagh Q3321319, Kotli Q2586558, Rawalakot Q2985170, Sharda Q7489457, Bhimber Q3631249, Athmuqam Q4815616, the Neelum River Q3696512, the Poonch River Q7228711, the Mangla Dam Q1286541.
5. **Sites and buildings that must have a page:** Sharada Peeth Q3765487. The forts of Muzaffarabad, Mangla and Ramkot, where P-02 made them. One that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and routes. The account of a monument belongs to its age.
7. **The pages of the ages** at `/area/azad-jammu-and-kashmir/<age>/`: open each that the build made (an age without a record in this land has no page: its seal says “nothing recorded yet” and is no link), compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The margin, the build, and the look at `/area/azad-jammu-and-kashmir/`: the last note leads to Khyber Pakhtunkhwa. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- Every page of this land carries the Kashmir note of this folder's README and the words “the part of Jammu and Kashmir that Pakistan administers”. No sentence says what the land's status is or should be; the frame is P-51's.
- Sharada Peeth is told as each tradition tells it, and by what stands there.
- The ceasefire line and the Line of Control are named in one plain sentence. Battles belong to P-51.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the land has fewer than 20 record pages: say so at the head of the pull request, with the classes that are thin;
- the census and another source differ by more than a fifth on the speakers of a language: both stand, with their years.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/azad-jammu-and-kashmir.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/azad-jammu-and-kashmir.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-21`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-21`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/azad-jammu-and-kashmir/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | empty, or the rows of the repair and the records that they changed |
| `grep -L "final status of Jammu and Kashmir" dist/area/azad-jammu-and-kashmir/index.html dist/area/azad-jammu-and-kashmir/*/index.html` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
