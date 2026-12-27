# P-19c · Age 13: Durranis, Sikhs and the khans of Kalat

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 40 to 60 accounts, from 15 persons who died between 1751 and 1849, 9 states and the sites of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and the accounts of Ranjit Singh, Syed Ahmad Barelvi and the Khans of Kalat |

## Goal

The page “Durranis, Sikhs and the khans of Kalat” at `/age/durranis-sikhs-and-the-khans-of-kalat/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. Three powers share the land, and Punjabi and Sindhi verse has its great century.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/durranis-sikhs-and-the-khans-of-kalat` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Osborne 1840, `courtcampofrunje00osboiala`; Shahamat Ali 1847, `sikhsafghansinco00shahrich`; Latif, History of the Panjab, `in.ernet.dli.2015.34649`; the Bahawalpur gazetteer, `in.ernet.dli.2015.105641`; the Balochistan gazetteers; Burton 1851, `in.ernet.dli.2015.22744`; Gidvani 1922 on Shah Abdul Latif, `shahabdullatif00gidv`. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/durranis-sikhs-and-the-khans-of-kalat.md` with its `.cites.json`; `content/notes/period/durranis-sikhs-and-the-khans-of-kalat.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-19c-durranis-sikhs-and-the-khans-of-kalat` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: a gate between two round towers): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `durranis-sikhs-and-the-khans-of-kalat`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: Ahmad Shah and the wars for the Punjab; the Sikh confederacies and the kingdom of Lahore; Peshawar between Kabul and Lahore; the Khans of Kalat and their confederacy; the Talpur Mirs; the poets Waris Shah, Bulleh Shah, Shah Abdul Latif and Sachal Sarmast; the wars of 1845 to 1849 and the end of the kingdom.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): the Durrani Empire Q467627, the Sikh Empire Q83572, the Khanate of Kalat Q139948, the Talpur dynasty Q19569014, Bahawalpur Q800236, Hunza Q14957246, Las Bela Q1806438, Makran Q2989469, Kharan Q2989491; Ranjit Singh Q332620, Sada Kaur Q7397465, Hari Singh Nalwa Q3631373, Kharak Singh Q6400556, Chand Kaur Q5070876, Sher Singh Q7494639, Syed Ahmad Barelvi Q4165463; Waris Shah Q3631344, Bulleh Shah Q3351571, Shah Abdul Latif Bhittai Q1396312, Sachal Sarmast Q732446; Derawar Fort Q2474542, the Samadhi of Ranjit Singh Q3383698, the tombs of the Talpur Mirs Q7818706. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. The card “Was Ranjit Singh's kingdom tolerant” belongs to P-54b.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one explains the Risalo and links to P-32 when Verse is open.
8. Build, check at `/age/durranis-sikhs-and-the-khans-of-kalat/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- Ranjit Singh's framed page belongs to P-54b; Kalat after 1947 to P-51.
- The Koh-i-Noor: one dated sentence and the link to P-55.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two peoples claim one ruler or poet: name both claims with who makes them;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/durranis-sikhs-and-the-khans-of-kalat.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/durranis-sikhs-and-the-khans-of-kalat.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-19c`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-19c`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/durranis-sikhs-and-the-khans-of-kalat/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
