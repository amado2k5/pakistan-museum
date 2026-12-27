# P-18 · Age 9: Arab Sindh and Multan

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-54b for the framed page, whose link waits until it is read |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 12 to 25 accounts, from ten names of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and each sentence that touches 711 and 712 |

## Goal

The page “Arab Sindh and Multan” at `/age/arab-sindh-and-multan/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. It is the age of Mansura and Multan, two capitals on the edge of the caliphate that soon ruled themselves.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/arab-sindh-and-multan` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** al-Baladhuri in Arabic, `FutuhAlBoldan`, and English, `originsofislamic02albauoft`, by page: written about 150 years after the events; Elliot and Dowson, `cu31924024066593`; the extracts of the Chachnama on Zenodo, 16140704 and 16211689; Cousens 1929, `in.ernet.dli.2015.36039`; the survey of Banbhore, `https://openheritage3d.org/project.php?id=D6T881` (link only). Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/arab-sindh-and-multan.md` with its `.cites.json`; `content/notes/period/arab-sindh-and-multan.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-18-arab-sindh-and-multan` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: the plan of a square court with two rows of pillars, drawn as points): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `arab-sindh-and-multan`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: the governors and then the Habbari emirs of Mansura; Multan, its temple and its Ismaili rulers, in the words of the geographers; the mosque of Banbhore, by its dated inscriptions; trade by sea with Oman and Basra; the scholars who came from Sindh; Hindus, Buddhists and Muslims under one rule, by what the chronicles state of taxes and treaties.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Dahir of Aror Q3249936, Debal Q26890, Banbhore Q491993, the Grand Mosque of Banbhore Q97735100, Mansura Q6751906, the Habbari dynasty Q5636647, Abd Allah al-Ashtar Q4666063, Musa ibn Yahya Q6940000, the siege of Debal Q120496147, the battle of Aror Q122382759. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. The card “Sindh in 711 and 712: whose story is told” belongs to P-54b and stands here too once it has its line.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one says how far each chronicle stands from the events.
8. Build, check at `/age/arab-sindh-and-multan/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- The title of the events is “Sindh in 711 and 712”. “conquered” may stand with who conquered what; “invader”, “liberator” and “first Pakistani” belong to those who use them.
- Sunni sources first, then the academic view, then the Shi'i view of Multan's rulers under its label.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- Debal is placed at Banbhore as certain by one source and as likely by another: say who holds it, and leave both;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/arab-sindh-and-multan.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/arab-sindh-and-multan.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-18`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-18`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/arab-sindh-and-multan/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
