# P-20 · The land Gilgit-Baltistan

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 45 to 60 accounts of places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no. The Kashmir note and the words for the status are read by the second reader of P-51 |

## Goal

The page “Gilgit-Baltistan” at `/area/gilgit-baltistan/` tells this land with its rivers, towns, languages and ages, and its best-known places, routes and sites can be read about. A visitor whose family comes from here finds their town, with its name in its own language.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.2, 2.9, 2.10, 2.11 and 4.1. A land stands at `/area/<slug>/` (decision D13 of `docs/engineering/decisions.md`).
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.
- “The Kashmir note” of this folder's README; `docs/engineering/05-editorial-frames.md`, the row “Jammu and Kashmir”.

## Inputs

- The record `area/gilgit-baltistan` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose land it is.
- **Measured on 26 December 2026** with the outline of geoBoundaries over `index/wikidata/compact.jsonl.gz` and the check lists: 1,366 items with a position; 110 of the 1,000 best-known places and 8 sites of the check lists.
- **Sources, in the order in which they are opened:** Biddulph 1880, `in.ernet.dli.2015.40611`; Leitner, `dardistanin1866100gwle`; the Gazetteer of Kashmir and Ladak 1890, `in.ernet.dli.2015.43256`; De Filippi 1912, `karakoramwestern00defiuoft`; Workman 1917, `twosummersinicew00work`; Denisenko 2025 on the rock art, `https://nguhist.elpub.ru/jour/article/view/2907`; The Empty Granary of Ishkoman 2025, `https://ojs.soap2.ch/roadsides/article/view/8243` (link and record only: “What the ground work saved on request” of this folder's README); the government's own page, `https://gilgitbaltistan.gov.pk/` (a link). A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/lahore.md`, `content/notes/place/lahore.json`, `data/place/selected-first-00.jsonl`.
- **Files that this order writes:** `content/en/area/gilgit-baltistan.md` with its `.cites.json`; `content/notes/area/gilgit-baltistan.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-20-gilgit-baltistan` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: three mountain ranges and the Indus between them; glaciers, irrigation channels and terraces; the forts and wooden mosques of Hunza, Khaplu and Shigar; the carved rocks, from ibex to Buddhist donors; the former states of Hunza, Nagar, Khaplu and Skardu by their dates; the Karakoram Highway; faith communities side by side: Ismaili, Twelver Shi'i, Noorbakhshi and Sunni.
3. **The languages,** with a cited count and its year: Shina, Balti Q33086, Burushaski Q216286, Wakhi Q34208, Khowar Q938216, Urdu Q1617. Look at `/area/gilgit-baltistan/`: the names stand under “In its own tongue” in the order of section 4.1 of the information architecture.
4. **Towns and nature that must have a page** (Q numbers read in the harvest): Gilgit Q609024, Skardu Q976955, Khaplu Q1740561, Shigar Q7496305, Nanga Parbat Q130736, K2 Q43512, Broad Peak Q180996, Gasherbrum I Q187138, Rakaposhi Q933778, Masherbrum Q854295, the Hunza River Q1362563, Attabad Lake Q780770, Deosai National Park Q2641970, Fairy Meadows Q5430974.
5. **Sites and buildings that must have a page:** Baltit Fort Q1247039, Altit Fort Q1438427, Khaplu Palace Q14655881, Skardu Fort Q1438714, the Chaqchan Mosque Q13424935, the Amburiq Mosque Q14762423, the Khanaq-e-Mullah Noorbakshia Q20069899, the Kargah Buddha Q18126603, the Manthal Buddha Rock Q22053014, the Sacred Rock of Hunza Q18353187, the Alam Bridge inscriptions Q18109512, the Danyore inscriptions Q18111546, Shatial Q15277023. One that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and routes. The account of a monument belongs to its age.
7. **The pages of the ages** at `/area/gilgit-baltistan/<age>/`: open each that the build made (an age without a record in this land has no page: its seal says “nothing recorded yet” and is no link), compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The margin, the build, and the look at `/area/gilgit-baltistan/`: the last note leads to Azad Jammu and Kashmir. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- Every page of this land carries the Kashmir note of this folder's README and the words “the part of Jammu and Kashmir that Pakistan administers”. No sentence says what the land's status is or should be; the frame is P-51's.
- The mountains have their own names in Balti, Burushaski and Shina first, where a source gives them; the surveyors' names come second.
- The carved rocks threatened by the reservoir of Diamer-Bhasha: the plan and the numbers with their source, no verdict.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source calls the land a province, a disputed area or a part of a state as a settled fact;
- the census and another source differ by more than a fifth on the speakers of a language: both stand, with their years.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/gilgit-baltistan.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/gilgit-baltistan.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-20`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-20`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/gilgit-baltistan/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | empty, or the rows of the repair and the records that they changed |
| `grep -L "final status of Jammu and Kashmir" dist/area/gilgit-baltistan/index.html dist/area/gilgit-baltistan/*/index.html` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
