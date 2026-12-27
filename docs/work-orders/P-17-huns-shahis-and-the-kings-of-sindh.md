# P-17 · Age 8: Huns, Shahis, and the kings of Sindh

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 12 to 25 accounts, from 12 names of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Huns, Shahis, and the kings of Sindh” at `/age/huns-shahis-and-the-kings-of-sindh/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. It runs from the first Hun coins to the year in which an Arab army came to Sindh.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/huns-shahis-and-the-kings-of-sindh` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Cribb and Bracey 2025 for the coins of the Kidarites; Xuanzang, `siyukibuddhistre01hsuoft`, by page; the Chachnama in English, `in.ernet.dli.2015.285133`, with its distance from the events; Kalhana, `RajataranginiVol1`; Cousens 1929, `in.ernet.dli.2015.36039`; the epigraphic articles of `research-A.md`, section 2. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/huns-shahis-and-the-kings-of-sindh.md` with its `.cites.json`; `content/notes/period/huns-shahis-and-the-kings-of-sindh.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-17-huns-shahis-and-the-kings-of-sindh` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: a tower in five steps on a terrace): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `huns-shahis-and-the-kings-of-sindh`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: who the Huns were, by their own coins; what Xuanzang saw of the monasteries, in his words; the kings of Kabul and Hund; the stone temples of the Salt Range; the thousands of carvings and names on the rocks of the upper Indus; the kings of Aror as the Chachnama tells them, a book in Persian of 1216 that says it follows an older Arabic one.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): the Huna people Q4895847, the Hindu Shahis Q4955540, Vasubandhu Q316343, Jayapala Q1568049, the Amb temples Q40889216, the Katas Raj temples Q3629175, the Kargah Buddha Q18126603, Shatial Q15277023, the Danyor inscriptions Q18111546, Hund Q3695597, Aror Q4795587, Dahir of Aror Q3249936. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **No tension card** belongs to this age by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one explains why the rocks at Chilas and Shatial have names in many scripts.
8. Build, check at `/age/huns-shahis-and-the-kings-of-sindh/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- Katas Raj has its framed page in P-54a: here one sentence and the link.
- The age ends with 711, the year in which the Arab campaign began (P-01, the note of the row). Dahir is told here as a king, to that year; the battle of 712 in which he died lies in age 9, and the events of 711 and 712 belong to P-54b.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the Hindu Shahis outlast this age: their last kings and Mahmud belong to P-19 and P-54b;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/huns-shahis-and-the-kings-of-sindh.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/huns-shahis-and-the-kings-of-sindh.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-17`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-17`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/huns-shahis-and-the-kings-of-sindh/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
