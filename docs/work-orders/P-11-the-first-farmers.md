# P-11 · Age 2: The first farmers

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 8 to 20 accounts, from six sites of the check list. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “The first farmers” at `/age/the-first-farmers/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. It runs from the first village of Mehrgarh to the towns before the Indus cities.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-first-farmers` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the articles “Mehrgarh” and “Rehman Dheri” of the English Wikipedia; Memoir 35 on Nal, `in.ernet.dli.2015.35489`; Stein in Waziristan and northern Balochistan, `in.ernet.dli.2015.35549`; `p3k14c`; James and others 2024 on Harappa from 3700 BCE, `https://doi.org/10.15184/aqy.2024.196` (CC BY 4.0). Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/the-first-farmers.md` with its `.cites.json`; `content/notes/period/the-first-farmers.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-11-the-first-farmers` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: an ear of barley: one stem and three pairs of grains): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `the-first-farmers`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: barley, wheat, cattle and goats at Mehrgarh; mud-brick houses and stores; the first pots, with the time before them; the small clay figures; the towns with walls at Rehman Dheri and Kot Diji; how the graves of Mehrgarh are told: in words alone.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Mehrgarh Q242148, Kili Ghul Mohammad Q107547379, Amri Q477620, Kot Diji Q1017084, Rehman Dheri Q4393874, Nausharo Q2039702. Nal (Sohr Damb) where P-02 made it. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **No tension card** belongs to this age by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one of them explains what “before pottery” means.
8. Build, check at `/age/the-first-farmers/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Read the page once more aloud against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- The graves are human remains: words, no picture.
- The age begins about 5200 BCE, by the study of 2025 that the row of P-01 names. Older books give about 7000 BCE for Mehrgarh: both stand in the text, each with its source and its year, and the page does not say that one is wrong.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a picture shows a grave of Mehrgarh: it is not used;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-first-farmers.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-first-farmers.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-11`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-11`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/the-first-farmers/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
