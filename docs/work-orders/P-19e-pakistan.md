# P-19e · Age 15: Pakistan

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-50a, P-50b, P-51 and P-52 for the links, which wait until those pages are read |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 80 to 150 accounts. The check list has 658 persons who died in 1948 or later; the half of importance 2 decides which of them get one. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page and every account of a person who died after 1947 or may be living |

## Goal

The page “Pakistan” at `/age/pakistan/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. It is the age from August 1947 to the present, for a reader who knows it from the news and for one who lived it.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/pakistan` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the constitution of 1973 as the National Assembly prints it, by article; the Constituent Assembly debates, `CAPD_I_1` and `CAPD_V_1` (read and cite); the Indus Waters Treaty, `ielrc.org`; Foreign Relations of the United States, by document number; the open articles on women, schools, sport and cinema of `research-B.md`, sections 6 to 8; the census as the Bureau of Statistics publishes it, by a link; the flood reports of 2022. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/pakistan.md` with its `.cites.json`; `content/notes/period/pakistan.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-19e-pakistan` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: seven equal squares in a square: the seven lands, none in the middle and none larger): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `pakistan`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: how a state was made in two wings, with its capital at Karachi; constitutions of 1956, 1962 and 1973; one unit and its end; dams, the green revolution and the canals; Islamabad, a new capital; music, film, cricket and hockey; science; women in law, medicine and politics; migration to the Gulf and to Britain; the earthquake of 2005 and the floods of 2010 and 2022, with counts and who counted.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Pakistan Q843, the Dominion of Pakistan Q2006542, West Pakistan Q2342822, Mohammad Ali Jinnah Q160554, Fatima Jinnah Q464947, Liaquat Ali Khan Q295713, Benazir Bhutto Q34413, Abdus Salam Q28189, Abdul Sattar Edhi Q317465, Ruth Pfau Q77128, Asma Jahangir Q1522527, Nusrat Fateh Ali Khan Q299073, Faiz Ahmad Faiz Q381296, Sadequain Q732347, Abdur Rahman Chughtai Q28483, Jogendra Nath Mandal Q6214713, Abdul Ghaffar Khan Q312966; the Objectives Resolution Q7075079, the Indus Waters Treaty Q1661917, the Gwadar purchase of 1958 Q27813457, the Tarbela Dam Q1551258, the Mangla Dam Q1286541, the Karakoram Highway Q217099, the Faisal Mosque Q500983, Mazar-e-Quaid Q2571455, Minar-e-Pakistan Q996962. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. It shows “What Jinnah meant on 11 August 1947” of P-50a once that card has its line.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one explains the two wings.
8. Build, check at `/age/pakistan/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- Every sentence on 1947, 1971, Kashmir, Balochistan, military rule, Karachi and the violence since 1979 belongs to P-50a to P-52. This page gives the date in one plain line and links, once the page is read.
- No armed group is named. The words are those of the frames: “militants”, “an armed group”.
- The living: no day of birth, no kin, no private address, no health. A person of today has an account only when importance 1 or the shared list gives one.
- The age has not ended: “to the present”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a fact of the last ten years has only news reports as its source;
- a person may be living and a source tells a private matter: leave it out;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/pakistan.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/pakistan.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-19e`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-19e`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/pakistan/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
