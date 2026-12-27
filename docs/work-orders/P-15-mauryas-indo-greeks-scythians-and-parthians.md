# P-15 · Age 6: Mauryas, Indo-Greeks, Scythians and Parthians

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 20 to 35 accounts, from 16 names of the check lists and the coins of P-05. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Mauryas, Indo-Greeks, Scythians and Parthians” at `/age/mauryas-indo-greeks-scythians-and-parthians/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. It is the age of the rock edicts in Kharoshthi and of kings who are known from their coins.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/mauryas-indo-greeks-scythians-and-parthians` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Hultzsch 1925, Inscriptions of Asoka, by page; Konow 1929, `in.ernet.dli.2015.32007`; Whitehead 1914, coins of the Panjab Museum, `catalogueofcoins01lahouoft`; Gardner 1886, `cu31924022932382`; Marshall 1918, `cu31924024121125`; the Aramaic inscription of Taxila, Zenodo 1615836. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/mauryas-indo-greeks-scythians-and-parthians.md` with its `.cites.json`; `content/notes/period/mauryas-indo-greeks-scythians-and-parthians.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-15-mauryas-indo-greeks-scythians-and-parthians` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: a standing rock with three lines of writing, drawn as three plain strokes that are no letters): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `mauryas-indo-greeks-scythians-and-parthians`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: the edicts at Shahbaz Garhi and Mansehra, their script and what they ask; Taxila as a seat of the Mauryas; kings whose names stand on coins in Greek and Kharoshthi; Menander and the Buddhist book that names him; the plan of Sirkap; Gondophares, and the Christian story that names him, as that tradition tells it.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Chanakya Q9045, Ashoka Q8589, the Edicts of Ashoka Q779933, Shahbaz Garhi Q7461477, Mansehra Q6751573, Menander I Q347878, Antialcidas Q574812, Agathoclea Q391427, Strato I Q724127, Zoilus I Q118612, Hippostratus Q1387449, the Indo-Scythians Q240123, the Indo-Parthian kingdom Q1255614, Gondophares Q1397542, Sirkap Q1340954, Jandial Q28163477, the Dharmarajika stupa Q5269314. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **No tension card** belongs to this age by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one shows how a coin with two scripts was read, and links to the pages of Kharoshthi and Greek (P-31).
8. Build, check at `/age/mauryas-indo-greeks-scythians-and-parthians/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- The story of the apostle Thomas and Gondophares stands under “As Christian tradition tells it” only if the list of labels has that form; it has not today: write “a Christian book of the third century tells”, with its source.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the order or the years of two Indo-Greek kings differ by more than 30 years between Gardner, Whitehead and a later study: both are named;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/mauryas-indo-greeks-scythians-and-parthians.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/mauryas-indo-greeks-scythians-and-parthians.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-15`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-15`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/mauryas-indo-greeks-scythians-and-parthians/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
