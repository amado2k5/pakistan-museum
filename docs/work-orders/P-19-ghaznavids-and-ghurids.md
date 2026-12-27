# P-19 · Age 10: Ghaznavids and Ghurids

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 15 to 25 accounts, from 13 names of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and each sentence on Mahmud of Ghazni and on Ali al-Hujwiri |

## Goal

The page “Ghaznavids and Ghurids” at `/age/ghaznavids-and-ghurids/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. Lahore becomes a capital and a city of Persian verse.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/ghaznavids-and-ghurids` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** al-Biruni in Sachau's English, `alberunisindiaac01biru`; Juzjani, Tabakat-i-Nasiri, `in.ernet.dli.2015.23988`; Elliot and Dowson, `cu31924024066593`; Browne on Masʿud Saʿd Salman, Zenodo 1690350 and 2043609; Nicholson 1911, `kashfalmahjub00usmauoft`, as the slice uses it. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/ghaznavids-and-ghurids.md` with its `.cites.json`; `content/notes/period/ghaznavids-and-ghurids.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-19-ghaznavids-and-ghurids` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: an eight-pointed star of two squares): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `ghaznavids-and-ghurids`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: the wars between Ghazna and the Shahis; Lahore under governors and then as the last Ghaznavid capital; al-Biruni in the Salt Range and what he measured there; Persian poetry at Lahore; the shrine and book of Ali al-Hujwiri, with the link to the slice's page; the coming of the Ghurids and the death of Muhammad of Ghor.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): the Ghaznavid Empire Q249578, the Ghurid dynasty Q199443, the battle of Peshawar of 1001 Q4872019, the battle of Chach Q23043477, Jayapala Q1568049, Malik Ayaz Q3775679, Masʿud Saʿd Salman Q1647943, Ali al-Hujwiri Q2733487, Bahram-Shah Q141094, Khosro of Ghazni Q12210505, Muhammad of Ghor Q1647182, the Mahmud Ghaznavi mosque in Swat Q17009210. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none. The slice's card on the year in which Ali al-Hujwiri died stays on the page of his shrine.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one explains Nandana, Q6963180, where al-Biruni measured the earth.
8. Build, check at `/age/ghaznavids-and-ghurids/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- Mahmud's framed page belongs to P-54b. Here only dated facts: which towns, which years.
- Year numbers in Hijri are the engine's.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a chronicle's number of the dead or of the booty stands alone: give it as that chronicle's number;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/ghaznavids-and-ghurids.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/ghaznavids-and-ghurids.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-19`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-19`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/ghaznavids-and-ghurids/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
