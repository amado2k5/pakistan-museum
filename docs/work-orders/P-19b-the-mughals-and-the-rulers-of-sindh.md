# P-19b · Age 12: The Mughals, and the rulers of Sindh

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 60 to 100 accounts: 46 persons of the check list died between 1526 and 1750, the most of any age before 1947. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and the accounts that touch the Gurus, Aurangzeb and the frontier |

## Goal

The page “The Mughals, and the rulers of Sindh” at `/age/the-mughals-and-the-rulers-of-sindh/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. The slice began it at Lahore; this order gives it Thatta, Multan, Peshawar, Kabul Road and the poets.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-mughals-and-the-rulers-of-sindh` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Jahangir's own memoirs, `tuzukijahangirio00jahauoft`, by page; Latif, Lahore, 1892, `in.ernet.dli.2015.107067`; Vogel 1920 on the picture wall, `in.ernet.dli.2015.104276`; Cousens 1929; Maclagan on the province of Multan, Zenodo 16470902; Cope on the inscriptions of Lahore, Zenodo 16210042; Raverty 1862 for the Pashto poets, `selectionsfrompo00raverich`. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` itself: 129 words today, which this order replaces; its seal exists and stays.
- **Files that this order writes:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` with its `.cites.json`; `content/notes/period/the-mughals-and-the-rulers-of-sindh.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; no seal; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-19b-the-mughals-and-the-rulers-of-sindh` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal** exists: the plan of a garden in four parts. Leave it.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: Lahore as a capital, 1584 to 1598, with its source; gardens, tombs, tiles and the picture wall; Thatta as a port and a city of books; the rulers of Sindh: Arghun, Tarkhan, Mughal governors, Kalhora; the Pashtun poets and their wars; the first Sikh Gurus and the birth of their community; Rohtas and the road; Nadir Shah's march of 1739.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Babur, Humayun and the slice's Akbar Q8597, Jahangir and Shah Jahan Q83672; Nur Jahan Q541530, Bahadur Shah I Q544228, Guru Nanak Q83322, Guru Arjan Q369920, Khushal Khan Khattak Q83794, Rahman Baba Q317408, Pir Roshan Q2658917, Sultan Bahu Q488539, Shah Hussain Q3626436, Mian Mir Q6827571, Wazir Khan Q1669415, Ahmad Lahori Q2551253, Dulla Bhatti Q5313437, Mirza Ghazi Beg Q6874847; the Arghun Q4789547, the Tarkhan Q2910509, the Kalhora Q6352367; the Badshahi Mosque Q330872, the Shah Jahan Mosque at Thatta Q4022334, the Mohabbat Khan Mosque Q2420356, Hiran Minar Q3785753, Makli Q155043, Rohtas Fort Q155188, the Chaukhandi tombs Q5088157. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. The card on the Koh-i-Noor belongs to P-55.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; keep the slice's notes.
8. Build, check at `/age/the-mughals-and-the-rulers-of-sindh/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The Mughal emperors are told in the museum's own voice; Aurangzeb's page belongs to P-54b.
- Aurangzeb's framed page belongs to P-54b, the birthplace of Guru Nanak to P-54a, the shrine of Data Ganj Bakhsh is done.
- A miniature that shows a prophet or a Companion keeps its record and its text, and no picture.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a text about a Guru has only Mughal sources: name what the Sikh account is, or that the museum has not read one;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-mughals-and-the-rulers-of-sindh.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-mughals-and-the-rulers-of-sindh.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-19b`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-19b`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/the-mughals-and-the-rulers-of-sindh/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
