# P-19d · Age 14: British rule

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 60 to 100 accounts, from 44 persons of the check list who died between 1850 and 1947, 13 wars and battles, and the buildings. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, and every account of a person who was killed, hanged or banished, or who stands for a community |

## Goal

The page “British rule” at `/age/british-rule/` tells this age in the museum's voice, with its seal, its notes and its sources, and its best-known people, places, things and events have their accounts. Canals, railways, census and prison: the land is measured, and its people organise.

## Read

- “An age”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.8 and 4.3; `docs/engineering/04-design-system.md` for the seal.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/british-rule` of `schema/periods.json`; every record whose age it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the gazetteers of `books-by-order.md`; the censuses of 1901 and 1911, `in.ernet.dli.2015.55952`, `in.ernet.dli.2015.55929`, `in.ernet.dli.2015.116053`; Irrigation in India 1923, `irrigationinindi00harruoft`; the guide to the railways, `touristsguidetoa00unse_0`; the Indian Independence Act, manifest source `legislation.gov.uk`; Iqbal in Nicholson's English, `secretsofselfasr00iqbauoft`. Where a source is named by its number at archive.org, no scan of it was in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/period/the-mughals-and-the-rulers-of-sindh.md` (129 words, below the floor of 300; this age needs the full text), `site/data/seals.json`, `content/notes/place/lahore.json`.
- **Files that this order writes:** `content/en/period/british-rule.md` with its `.cites.json`; `content/notes/period/british-rule.json`; the accounts and their notes; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; one row of `site/data/seals.json`; the tension cards below. Nothing under `data/`: a record is repaired as “A repair of a record” of this folder's README says; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-19d-british-rule` from `main`. List the records of the age by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The seal is there** (order P-01 drew it: a railway bridge: a deck, three piers and one row of triangles): keep it, or improve it. One path of plain lines, in `seals` of `site/data/seals.json` under `british-rule`.
3. **The text of the age,** as “An age”, step 3, says. It must tell, each with a source: the annexations of Sindh and the Punjab with dates and treaties; 1857 in the Punjab; canals and the colony towns; railways and Karachi's port; the frontier wars, by place and year, with both sides' dead where a source counts them; the princely states; schools, presses and reform movements of Muslims, Hindus and Sikhs; Iqbal; the movements for independence; the resolution of Lahore of March 1940.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): the British Raj Q129286, the battle of Miani Q3246392, the Second Anglo-Sikh War Q243590, the siege of Multan Q7510255, the Hunza–Nagar campaign Q1129079, the siege of Malakand Q64879, the Tirah campaign Q17025641, the third Anglo-Afghan war Q1259237, Rai Ahmad Nawaz Khan Kharal Q760001, Duleep Singh Q333140, Jind Kaur Q2753670, Muhammad Iqbal Q484141, Khwaja Ghulam Farid Q60803, Mirza Ghulam Ahmad Q312952, Bhagat Singh Q377808, Hemu Kalani Q5712828, Ganga Ram Q150465, Amrita Sher-Gil Q150312, Daya Ram Sahni Q18750216, the Lahore Museum Q1640876, Frere Hall Q3924620, Mohatta Palace Q3456819, the Lansdowne Bridge Q3396616, Islamia College Q3695156. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. Persons and events without a record are one number in the pull request, and no more (“Nobody can read here who was left out” of this folder's README).
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. The cards on the dead of 1947 and on the speech of 11 August 1947 belong to P-50a.
7. **The margin:** 6 to 10 notes on marked words of the text of the age; one explains a canal colony, one the census and what its categories did.
8. Build, check at `/age/british-rule/` that every land stands in the fixed order with its count or “nothing recorded yet”, and that the ages before and after are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept.
- The seal is a drawing of the museum, copied from no object, coin, inscription or photograph.
- “annexed” may stand with the date and the document; “mutiny”, “uprising” and “war of independence” for 1857 each belong to those who use them.
- The partition of 1947 belongs to P-50a: here the act, the dates and the link.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a law or a trial has a reading by one side alone;
- a source of the time counts tribes as criminal by birth: name the law, not the people as such;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/british-rule.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/british-rule.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py accounts P-19d`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names P-19d`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; the last number is that of the persons and events without a record |
| `test -f dist/age/british-rule/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; names that are not in the import.
