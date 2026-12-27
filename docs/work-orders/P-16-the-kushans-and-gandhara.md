# P-16 · Age 7: The Kushans and Gandhara

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 30 to 60 accounts, from 16 names of the check lists and the objects of `met` whose place is Gandhara, Taxila or Swat. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every sentence about the Buddha, about relics and about how sculpture left the country |

## Goal

The page “The Kushans and Gandhara” at `/age/the-kushans-and-gandhara/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. It is the age of the monasteries of Taxila and Swat and of the first images of the Buddha.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/the-kushans-and-gandhara` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Cribb and Bracey 2025, `https://zenodo.org/records/17184078` (CC BY 4.0); Olivieri 2022 on Saidu Sharif and Olivieri and Iori 2021, both in the harvest: `$MUSEUM_RAW/articles/edizionicafoscari.unive.it/stoneyards-gandhara.pdf` and `swat-stairs-gates.pdf` beside it (CC BY 4.0; the second is `https://doi.org/10.30687/annor/2385-3042/2021/01/009`); the study of colour and gilding, Pathways to Nirvana 2025 and the other open articles of `research-B.md`, section 9; Hargreaves 1930, `handbooktothescu031002mbp`; Foucher 1905, `lartgrcobouddh02foucuoft`; Faxian and Xuanzang for what later pilgrims saw. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/the-kushans-and-gandhara.md` with its `.cites.json`; `content/notes/period/the-kushans-and-gandhara.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-16-the-kushans-and-gandhara` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: a stupa in profile: a square base, a half circle and a mast): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `the-kushans-and-gandhara`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: the Kushan kings by their coins and the debate on the first year of Kanishka; the monasteries and who paid for them, by inscriptions; the images: what they show, who made them, their colour and gilding; the birch-bark books, the oldest of their kind; trade by road and sea; what now stands in museums abroad, with a link to P-55.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Kanishka Q312544, Huvishka Q1396420, Vima Takto Q1280448, Asanga Q379905, Takht-i-Bahi Q117623, Seri Bahlol Q1511531, Jamal Garhi Q6127550, Ranigat Q7293050, Butkara Q5002535, Saidu stupa Q40795218, Jaulian Q593411, Kalawan Q48728025, Mankiala Q25379332, Shaji-ki-Dheri Q28163493, Bhamala Q18110458, the Kanishka stupa Q842918. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. The page of the Buddha in Gandhara belongs to P-54a.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one explains a stupa, one a bodhisattva, in the words of Buddhist tradition.
8. Build, check at `/age/the-kushans-and-gandhara/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- What an image shows is told “as Buddhist tradition tells it”. The museum does not say what the Buddha really was.
- The words “excavated”, “bought”, “exported” and “seized” follow the holder's statement.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an image of the Buddha is called an idol by a source: that word is not repeated;
- a thing is without a findspot and is on sale or was seized: note it for P-55;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/the-kushans-and-gandhara.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/the-kushans-and-gandhara.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-16`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-16`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/the-kushans-and-gandhara/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
