# P-19a · Age 11: The sultanates

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 25 to 40 accounts, from 15 names of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and each account of a saint or a shrine |

## Goal

The page “The sultanates” at `/age/the-sultanates/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. Between Aibak and Babur, Multan and Uch become cities of shrines, and Sindh has kings of its own.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-sultanates` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Juzjani, `in.ernet.dli.2015.23988`; Elliot and Dowson; Tuhfat ul-Kiram in English, Zenodo 16270817 and 16393119; Cousens 1929, `in.ernet.dli.2015.36039`; Maclagan, Gazetteer of Multan, `in.ernet.dli.2015.181748`; Epigraphia Indo-Moslemica, `epigraphiaindomo014756mbp`; Rajatarangini for Kashmir. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/the-sultanates.md` with its `.cites.json`; `content/notes/period/the-sultanates.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-19a-the-sultanates` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: a dome on an eight-sided drum with sloping walls): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `the-sultanates`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: Lahore and Multan between Delhi and the Mongols; the Suhrawardi saints of Multan and Uch and the Chishti saint of Pakpattan; the brick and blue tile of the tombs; the Soomra and Samma kings and the first tombs of Makli; the Langah of Multan; Kashmir's first sultans, as far as this land goes.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Qutb-ud-din Aibak Q311151, Nasir-ud-Din Qabacha Q6967114, Muhammad ibn Tughluq Q381830, Bahlul Khan Lodi Q2747189, Kaidu Q558670, the Soomra Q3042057, the Samma Q27260, the Langah sultanate Q110608382, the tomb of Bibi Jawindi Q7818612, Jalaluddin Surkh-Posh Bukhari Q6126003, Lalleshwari Q2667861, Shah Mir Q7461311, the Makli necropolis Q155043, the battle of the Indus of 1221 Q3269760, the battle of the Ravi of 1306 Q24963774. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one explains kashi, the glazed tile, with its Q or its source.
8. Build, check at `/age/the-sultanates/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- The shrines of Baha-ud-din Zakariya, Lal Shahbaz Qalandar and Baba Farid have framed pages in P-54a: here one sentence each and the link.
- “is told”, “pilgrims visit”, “the inscription says”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a saint's year of death differs between traditions by more than ten years: both years and their holders;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-sultanates.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-sultanates.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-19a`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-19a`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/the-sultanates/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
