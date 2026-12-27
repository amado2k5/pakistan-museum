# P-26 · The land Sindh

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 65 to 90 accounts of places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Sindh” at `/area/sindh/` tells this land with its rivers, towns, languages and ages, and its best-known places, routes and sites can be read about. A visitor whose family comes from here finds their town, with its name in its own language.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.2, 2.9, 2.10, 2.11 and 4.1. A land stands at `/area/<slug>/` (decision D13 of `docs/engineering/decisions.md`).
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/sindh` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose land it is.
- **Measured on 26 December 2026** with the outline of geoBoundaries over `index/wikidata/compact.jsonl.gz` and the check lists: 38,209 items with a position, most of them schools and villages of a list; 132 of the 1,000 best-known places and 57 sites of the check lists.
- **Sources, in the order in which they are opened:** the gazetteers of Sindh 1874 `agazetteerprovi00unkngoog`, 1907 `in.ernet.dli.2015.181584`, Karachi `in.ernet.dli.2015.280098`, Hyderabad `in.ernet.dli.2015.281433`; Cousens 1929, `in.ernet.dli.2015.36039`; Kincaid 1922, `talesofoldsindby00kinc`; the articles on the Empress Market and on Saddar, by their pages in `research-B.md`, section 8; the directorate's own page, `https://antiquities.sindhculture.gov.pk/` (a link). A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/lahore.md`, `content/notes/place/lahore.json`, `data/place/selected-first-00.jsonl`.
- **Files that this order writes:** `content/en/area/sindh.md` with its `.cites.json`; `content/notes/area/sindh.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-26-sindh` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: the river that made the land and moved its towns; the delta and the sea; Thar; Mohenjo-daro, Mansura, Thatta, Hyderabad and Karachi as one line of cities; the shrines and their music; ajrak, tile and lacquer; Karachi's growth after 1947, by the census; Hindus and Muslims of Thar; the floods of 2010 and 2022.
3. **The languages,** with a cited count and its year: Sindhi, Urdu Q1617, Saraiki Q33902, Balochi Q33049, Brahui Q33202, Dhatki Q32480, Kutchi Q56487, Gujarati. Look at `/area/sindh/`: the names stand under “In its own tongue” in the order of section 4.1 of the information architecture.
4. **Towns and nature that must have a page** (Q numbers read in the harvest): Karachi Q8660, Hyderabad Q1640079, Sukkur Q868631, Rohri Q33687, Larkana Q696605, Thatta Q27212, Khairpur Q1179634, Shikarpur Q1250069, Sehwan Q3308397, Umerkot Q2625910, the Indus Q7348, Manchar Lake Q2977085, the Kirthar National Park Q1743664.
5. **Sites and buildings that must have a page:** Mohenjo-daro Q5725, Kot Diji Q1017084, Amri Q477620, Chanhu-daro Q1062208, Banbhore Q491993, Mansura Q6751906, Makli Q155043, the Shah Jahan Mosque Q4022334, the Chaukhandi tombs Q5088157, Ranikot Fort Q2131024, Frere Hall Q3924620, Mohatta Palace Q3456819, the Lansdowne Bridge Q3396616, the shrines of Shah Abdul Latif Bhittai Q30593539 and Lal Shahbaz Qalandar Q28793115, the tombs of the Talpur Mirs Q7818706, Allahdino Q4730348, Jhukar Q52084093, Mazar-e-Quaid Q2571455. One that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and routes. The account of a monument belongs to its age.
7. **The pages of the ages** at `/area/sindh/<age>/`: open each that the build made (an age without a record in this land has no page: its seal says “nothing recorded yet” and is no link), compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The margin, the build, and the look at `/area/sindh/`: the last note leads to Gilgit-Baltistan. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- The violence in Karachi from 1985 to 2016 and the unrest of 1983 and 1986 belong to P-50b: one dated line and the link once that page is read.
- “Sindh in 711 and 712” belongs to P-54b.
- Sindhi names are read from the harvest (4,185 labels), never typed.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a shrine that was attacked is the subject of a source: its page tells the shrine; the attack belongs to P-52;
- the census and another source differ by more than a fifth on the speakers of a language: both stand, with their years.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/sindh.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/sindh.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-26`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-26`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/sindh/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
