# P-14 · Age 5: Persian provinces, and Alexander

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 8 to 18 accounts, from nine names of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Persian provinces, and Alexander” at `/age/persian-provinces-and-alexander/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. Three provinces of the Persian empire lay on the Indus before Alexander crossed it.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/persian-provinces-and-alexander` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** McCrindle's translations of Arrian, Curtius, Diodorus, Plutarch and Justin, `cu31924028252546`, by page and author; Marshall, A guide to Taxila, 1918, `cu31924024121125`; Cunningham 1871, `cu31924023029485`, for the places; the article “Achaemenid conquest of the Indus Valley” of the English Wikipedia. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/persian-provinces-and-alexander.md` with its `.cites.json`; `content/notes/period/persian-provinces-and-alexander.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-14-persian-provinces-and-alexander` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: a column: a base of two steps, a shaft, and a plain capital): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `persian-provinces-and-alexander`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: the names of the provinces as the Persian inscriptions give them, Gandara, Hindush and Sattagydia; the tribute that Herodotus reports; Taxila as a town that opened its gates; the battle with Poros on the Jhelum; the way down the Indus; the march through Makran; that all accounts of Alexander are Greek and Latin and were written later, with the years.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Taxila Q156093, Bhir Mound Q854989, Alexander Q8409, the Battle of the Hydaspes Q213074, Alexander's campaign in India Q4200795, the campaign against the Malli Q6744162, Poros Q28935, Calanus Q929260, Hund Q3695597, Barikot Ghundai Q100371614. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **No tension card** belongs to this age by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one says who wrote about Alexander, and how many years after him.
8. Build, check at `/age/persian-provinces-and-alexander/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- “conquered”, “besieged” and “killed” with a number where a source gives one. No “great”, no “barbarian”: “Alexander” is enough.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a place of Alexander's march is claimed for two towns of today: name both, each with its source;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/persian-provinces-and-alexander.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/persian-provinces-and-alexander.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-14`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-14`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/persian-provinces-and-alexander/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
