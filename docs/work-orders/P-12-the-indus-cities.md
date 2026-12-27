# P-12 · Age 3: The Indus cities

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 20 to 35 accounts, from 13 names of the check lists and the objects of P-05. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page of the age, both tension cards, and every sentence about the signs and about where people came from |

## Goal

The page “The Indus cities” at `/age/the-indus-cities/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. It is the age of Harappa and Mohenjo-daro, whose signs nobody reads yet.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-indus-cities` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Green 2022, `https://www.frontiersin.org/articles/10.3389/fpos.2022.823071/full`; James and others 2024, `https://doi.org/10.15184/aqy.2024.196` (link and record only: “What the ground work saved on request” of this folder's README); Yadav and others 2010 on the script, in the harvest: `$MUSEUM_RAW/articles/journals.plos.org/indus-ngrams.pdf` (CC BY 4.0; `https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0009506`); Mukhopadhyay 2023, `https://doi.org/10.1057/s41599-023-02320-7` (link and record only: “What the ground work saved on request” of this folder's README); the annual reports of 1922 to 1926, `in.ernet.dli.2015.73107`, `in.ernet.dli.2015.35514`, `in.ernet.dli.2015.35492`; the reports on conservation, `isprs-archives.copernicus.org`. Marshall 1931 is read and cited, without a plate. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/the-indus-cities.md` with its `.cites.json`; `content/notes/period/the-indus-cities.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-12-the-indus-cities` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: the plan of streets: a square cut by two streets one way and one the other): keep it, or improve it. No sign and no animal of a real seal. One path of plain lines, in `seals` of `site/data/seals.json` under `the-indus-cities`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: streets, drains, wells and brick of one measure; weights; the seals and that their signs are not read; trade by sea and land; that no palace and no king is known, and what scholars conclude from it; how the cities were found and by whom, the Indian excavators by name; why they emptied, with more than one view.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Indus Valley Civilization Q42534, Mohenjo-daro Q5725, Harappa Q185562, the Great Bath Q3346415, Chanhu-daro Q1062208, Ganeriwala Q3095220, Sutkagan Dor Q2369920, Sokhta Koh Q1568926, Allahdino Q4730348, Lakhueen-jo-daro Q6479625, Priest-King Q60847016, Dancing Girl Q17008494, Daya Ram Sahni Q18750216. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** two, in `content/tensions/what-the-indus-signs-say.json` (“What the Indus signs say”: each proposed reading with its evidence; `Academic consensus` that they are not read) and `content/tensions/who-the-people-of-the-indus-cities-were.json` (“Who the people of the Indus cities were, and where the Vedic peoples came from”: `Academic consensus`; `Academic debate`; `As Hindu tradition tells it`). They stand on this page; the second also on the page of P-13.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one explains a seal, one the word “undeciphered” in plain words.
8. Build, check at `/age/the-indus-cities/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- The signs are shown only as part of an object. No sign is typed, drawn or used as ornament.
- Where the two best-known figures are kept, and the claim to them, is told in P-55. This page gives the holder and links there.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source gives a reading of the signs as settled: it stands on the card as a proposal, never in the text;
- a study of ancient DNA names a people of today as heir or stranger: write the question;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-indus-cities.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-indus-cities.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-12`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-12`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/the-indus-cities/index.html && echo there` | there |
| `node .engine/bin/museum.ts check second-reader` | passes: each card of this order has its line |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
