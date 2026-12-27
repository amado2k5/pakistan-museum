# P-24 · The land Punjab

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 150 to 220 accounts of places: half of the 416 best-known places at most. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Punjab” at `/area/punjab/` tells this land with its rivers, towns, languages and ages, and its best-known places, routes and sites can be read about. A visitor whose family comes from here finds their town, with its name in its own language.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.2, 2.9, 2.10, 2.11 and 4.1. A land stands at `/area/<slug>/` (decision D13 of `docs/engineering/decisions.md`).
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/punjab` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose land it is.
- **Measured on 26 December 2026** with the outline of geoBoundaries over `index/wikidata/compact.jsonl.gz` and the check lists: 7,974 items with a position; 416 of the 1,000 best-known places and 90 sites of the check lists: the most of the seven lands.
- **Sources, in the order in which they are opened:** the district gazetteers of Lahore `in.ernet.dli.2015.105616`, Multan `in.ernet.dli.2015.181748`, Sialkot `in.ernet.dli.2015.105634`, Jhang `in.ernet.dli.2015.105608`, Montgomery `in.ernet.dli.2015.105623`, Rawalpindi `in.ernet.dli.2015.35248`, Gujranwala `in.ernet.dli.2015.281430`, Shahpur `in.ernet.dli.2015.281436`, Gujrat `in.ernet.dli.2015.35649`, Bahawalpur `in.ernet.dli.2015.105641`, Dera Ghazi Khan `gazetteer-dera-ghazi-khan-1883`; Baden-Powell 1872 on the crafts, `in.ernet.dli.2015.83443`; Irrigation in India 1923, `irrigationinindi00harruoft`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/lahore.md`, `content/notes/place/lahore.json`, `data/place/selected-first-00.jsonl`.
- **Files that this order writes:** `content/en/area/punjab.md` with its `.cites.json`; `content/notes/area/punjab.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-24-punjab` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: five rivers and the land between them; the Salt Range; the Cholistan desert; canals and the colony towns; Lahore, Multan, Uch and Taxila; shrines and gurdwaras; wheat, cotton and kinnow; the crafts of Chiniot, Multan and Sialkot; Punjabi and Saraiki.
3. **The languages,** with a cited count and its year: Punjabi Q58635, Saraiki Q33902, Pahari-Pothohari Q115823263, Urdu Q1617. Look at `/area/punjab/`: the names stand under “In its own tongue” in the order of section 4.1 of the information architecture.
4. **Towns and nature that must have a page** (Q numbers read in the harvest): Faisalabad Q173985, Multan Q185453, Rawalpindi Q93230, Gujranwala Q243322, Sialkot Q643883, Bahawalpur Q318156, Jhelum Q121551, Uch Q532244, Chiniot Q1017651, Nankana Sahib Q2353077, Attock Q1973073, the Ravi Q317899, the Khewra Salt Mine Q2504719. Lahore Q11739 is done.
5. **Sites and buildings that must have a page:** Harappa Q185562, Taxila Q156093, the Badshahi Mosque Q330872, Lahore Museum Q1640876, the tomb of Bibi Jawindi Q7818612, Katas Raj Q3629175, Sirkap Q1340954, Mankiala Q25379332, Ganeriwala Q3095220, the Amb temples Q40889216, Nandana Fort Q6963180, Rohtas Fort Q155188, Derawar Fort Q2474542, Hiran Minar Q3785753, Tilla Jogian Q1383096, the shrines of Baba Farid Q38251923, Mian Mir Q39061135 and Baha-ud-din Zakariya Q39061227, Gurdwara Janam Asthan Q3695654, Gurdwara Dera Sahib Q39053987, Gurdwara Darbar Sahib at Kartarpur Q5619951, Gurdwara Panja Sahib Q2619968, Minar-e-Pakistan Q996962. The Wazir Khan Mosque, the fort and Shalamar are done. One that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and routes. The account of a monument belongs to its age.
7. **The pages of the ages** at `/area/punjab/<age>/`: open each that the build made (an age without a record in this land has no page: its seal says “nothing recorded yet” and is no link), compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The margin, the build, and the look at `/area/punjab/`: the last note leads to Balochistan. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- Whether the south should be a province of its own is a question of politics: name it as such with who asks and who answers, in one sentence.
- The violence of 1947 belongs to P-50a; a town's account gives one dated line.
- Seminaries and charities known for a tie to a listed organisation have no account and no record.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than 150 accounts fall to this order: finish the places of importance 1 first, hand back, and ask for a second order P-24a;
- the census and another source differ by more than a fifth on the speakers of a language: both stand, with their years.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/punjab.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/punjab.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-24`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-24`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/punjab/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
