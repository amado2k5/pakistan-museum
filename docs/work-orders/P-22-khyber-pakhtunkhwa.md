# P-22 · The land Khyber Pakhtunkhwa

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other lands when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 80 to 100 accounts of places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Khyber Pakhtunkhwa” at `/area/khyber-pakhtunkhwa/` tells this land with its rivers, towns, languages and ages, and its best-known places, routes and sites can be read about. A visitor whose family comes from here finds their town, with its name in its own language.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.2, 2.9, 2.10, 2.11 and 4.1. A land stands at `/area/<slug>/` (decision D13 of `docs/engineering/decisions.md`).
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/khyber-pakhtunkhwa` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose land it is.
- **Measured on 26 December 2026** with the outline of geoBoundaries over `index/wikidata/compact.jsonl.gz` and the check lists: 7,500 items with a position; 152 of the 1,000 best-known places and 56 sites of the check lists.
- **Sources, in the order in which they are opened:** the gazetteers of Peshawar 1899 `in.ernet.dli.2015.35247`, Hazara 1908 `in.ernet.dli.2015.31463`, Bannu `gaz-bannu-district-1883` and Dera Ismail Khan `gaz-dera-ismail-khan-1883`; Stein in Upper Swat, `in.ernet.dli.2015.35509`; Olivieri 2022 on Swat, in the harvest: `$MUSEUM_RAW/articles/edizionicafoscari.unive.it/stoneyards-gandhara.pdf` (CC BY 4.0); the directorate's own page, `https://kparchaeology.gkp.pk/` (a link). A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/place/lahore.md`, `content/notes/place/lahore.json`, `data/place/selected-first-00.jsonl`.
- **Files that this order writes:** `content/en/area/khyber-pakhtunkhwa.md` with its `.cites.json`; `content/notes/area/khyber-pakhtunkhwa.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-22-khyber-pakhtunkhwa` from `main`. List the records of the land by class, age and importance.
2. **The text of the land,** as “A land”, step 1, says. It must tell, each with a source: the valley of Peshawar between two passes; Swat, Chitral and Hazara; Gandhara under the fields; Pashtun poetry and the bazaars of Peshawar, Hindko beside Pashto; the province's name before and after 2010; the former tribal districts, joined in 2018, by the law's date.
3. **The languages,** with a cited count and its year: Pashto Q58680, Hindko Q382273, Khowar Q938216, Saraiki Q33902, Kalasha Q33416, Torwali Q2665246, Palula Q2449549, Indus Kohistani Q33399, Urdu Q1617. Look at `/area/khyber-pakhtunkhwa/`: the names stand under “In its own tongue” in the order of section 4.1 of the information architecture.
4. **Towns and nature that must have a page** (Q numbers read in the harvest): Peshawar Q1113311, Abbottabad Q170315, Mardan Q993859, Mingora Q31356, Chitral Q12126543, Kohat Q1195983, Dera Ismail Khan Q1249888, Charsadda Q1642808, Bannu Q806916, Mansehra Q2662991, the Swat River Q2372276, Terich Mir Q207132, the Khyber Pass Q191333, the Tarbela Dam Q1551258.
5. **Sites and buildings that must have a page:** Takht-i-Bahi Q117623, Seri Bahlol Q1511531, the Mohabbat Khan Mosque Q2420356, Pushkalavati Q625407, Peshawar Museum Q1416493, Rehman Dheri Q4393874, Ranigat Q7293050, Jamal Garhi Q6127550, the Mansehra edicts Q6751573, Shahbaz Garhi Q7461477, Hund Q3695597, All Saints Church Q4729512, Barikot Ghundai Q100371614, Sanghao Q17113866, Akra Q6665783, Gorkhatri Q5586577, Bhamala Q18110458, Kalasha Dur Q48730555, Islamia College Q3695156. One that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and routes. The account of a monument belongs to its age.
7. **The pages of the ages** at `/area/khyber-pakhtunkhwa/<age>/`: open each that the build made (an age without a record in this land has no page: its seal says “nothing recorded yet” and is no link), compare ten records with their sources for the right land and age. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The margin, the build, and the look at `/area/khyber-pakhtunkhwa/`: the last note leads to Islamabad. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- The army's operations, the militants' attacks and the school in Peshawar belong to P-52. This page has no such event but one dated line.
- “Tribal” is a word of laws and districts here, never a rank of people.
- “Kafir” is not used for the Kalash or their valleys.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a site is known only for a tie to an organisation that the hard block covers: no record, and no name in the question;
- the census and another source differ by more than a fifth on the speakers of a language: both stand, with their years.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/khyber-pakhtunkhwa.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/khyber-pakhtunkhwa.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-22`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-22`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/khyber-pakhtunkhwa/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose land or age was repaired, as a number by importer.
