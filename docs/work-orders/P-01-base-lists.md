# P-01 · The base lists

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | the thin slice (merged as pull request 12) |
| May run beside | nothing: every other order of this folder waits for it |
| Model | Sonnet |
| Size | 15 ages, 7 lands, 15 holders, about 45 sources; 25 files of the slice (counted with `wc -l ingest/own-manifest.jsonl`). The sources are estimated from the lists in “Steps” |
| Second reader | no |

## Goal

The museum has its fifteen ages with their years, its seven lands, its holders and its first sources, each row with a source. Every later order files its records under these lists, so a visitor finds the same ages and lands on every page.

## Read

- `docs/engineering/01-concept.md`, sections 4 and 5: the names of the ages and the fixed order of the lands. Its years are working spans; no page takes a year from them.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.3 and 4.3; `docs/engineering/decisions.md`, D13: a land stands at `/area/<slug>/`.
- `schema/periods.json`, `schema/areas.json`, `schema/admin.json`, `schema/holders.json`, `schema/sources.json`: the slice's rows, which stay.
- “The engine”, “Work folders” and “Count the harvest” of this folder's README.

## Inputs

- Record classes made by the step `base`: `period`, `area`, `holder`, `source`.
- Example of a period, `schema/periods.json`: `{"n":1,"id":"period/the-mughals-and-the-rulers-of-sindh","label":"The Mughals, and the rulers of Sindh","start":1526,"end":1747,"src":{"start":{"wikidata":"Q33296","label":"Mughal Empire","note":"Wikidata gives 1526 as the year in which it began."}, …}}`.
- Example of a holder, `schema/holders.json`: `{"id":"holder/cleveland-museum-of-art","label":"The Cleveland Museum of Art","short":"Cleveland Museum of Art","city":"Cleveland","country":"United States","url":"https://www.clevelandart.org/","source":"source/cleveland-museum-of-art"}`.
- Example of a source, `schema/sources.json`: `{"id":"source/wikidata","kind":"dataset","label":"Wikidata","lic":"cc0","url":"https://www.wikidata.org/","publisher":"Wikimedia Foundation","terms":"CC0 1.0", …}`.
- Not to be touched: `data/` by hand (the step `base` writes it), `ingest/selected/first.json`, the harvest.

## Steps

1. Branch `wo/P-01-base-lists` from `main`. Get the engine as “The engine” of the README says.
2. The 25 files that `ingest/own-manifest.jsonl` names are saved in `/Volumes/country-build/work/pakistan/own/`. Check them, and fetch nothing: each `local_path` is there and its `sha256` is that of the manifest (on 26 December 2026: 25 of 25). A file that is missing or differs is a question, not a new fetch.
3. Write the fifteen rows of `chapters` in `schema/periods.json`, in this order, with `n` 1 to 15. The slice's row becomes `n` 12 and keeps its id. The years are read from the source that is named; a source that gives another year than the working span wins, and the difference goes into the pull request.

   | n | `id` | `label` | Where the first year is read | Where the last year is read |
   |---|---|---|---|---|
   | 1 | `period/the-first-people` | The first people | the oldest stone tools that a source dates, in thousands of years ago (`ka`): Riwat, Q3938071 and its article | the first level of Mehrgarh, Q242148 |
   | 2 | `period/the-first-farmers` | The first farmers | Mehrgarh, Q242148 and its article | the first year of age 3 |
   | 3 | `period/the-indus-cities` | The Indus cities | Green 2022, `https://www.frontiersin.org/articles/10.3389/fpos.2022.823071/full` (in the harvest, source `www.frontiersin.org`), for the time of the cities. Wikidata Q42534 gives -3000 to -1800 for the whole civilisation: name both in `note` | the same |
   | 4 | `period/after-the-cities` | After the cities | the last year of age 3 | the first year of age 5 |
   | 5 | `period/persian-provinces-and-alexander` | Persian provinces, and Alexander | the Achaemenid conquest of the Indus valley, English Wikipedia, revision noted | the Seleucid–Mauryan war, Q7447941 |
   | 6 | `period/mauryas-indo-greeks-scythians-and-parthians` | Mauryas, Indo-Greeks, Scythians and Parthians | the last year of age 5 | the first Kushan rule: Cribb and Bracey 2025, `https://zenodo.org/records/17184078` |
   | 7 | `period/the-kushans-and-gandhara` | The Kushans and Gandhara | Cribb and Bracey 2025 | the first Kidarite coins, the same book |
   | 8 | `period/huns-shahis-and-the-kings-of-sindh` | Huns, Shahis, and the kings of Sindh | the same book | 711: al-Baladhuri in English, `originsofislamic02albauoft`, by its page; until the scan is in, Q3249936 (Dahir of Aror, died 712) |
   | 9 | `period/arab-sindh-and-multan` | Arab Sindh and Multan | the same | Mahmud's taking of Multan and Sindh: Elliot and Dowson 1867, `cu31924024066593`; until the scan is in, Q249578 |
   | 10 | `period/ghaznavids-and-ghurids` | Ghaznavids and Ghurids | the battle of Peshawar, 1001, Q4872019 | the death of Muhammad of Ghor, 1206, Q1647182 |
   | 11 | `period/the-sultanates` | The sultanates | 1206, Q311151 (Qutb-ud-din Aibak) | 1526, Q11709 (Lodi dynasty) |
   | 12 | `period/the-mughals-and-the-rulers-of-sindh` | as it is | as it is | as it is |
   | 13 | `period/durranis-sikhs-and-the-khans-of-kalat` | Durranis, Sikhs and the khans of Kalat | 1747, Q467627 | 1849, Q243590 (Second Anglo-Sikh War) |
   | 14 | `period/british-rule` | British rule | 1843, Q3246392 (Battle of Miani) | 1947: the Indian Independence Act, manifest source `legislation.gov.uk` |
   | 15 | `period/pakistan` | Pakistan | 1947, Q843 | none: `end` is left out, and the page prints “to the present” |

4. The ages 9 and 10 overlap, and so do 13 and 14. Give each age one line `long`, in plain words, without a word that judges. Set `first_sure_year` and `first_dated_year` from the sources of ages 1 and 5. Add to `words` one word for each age that names it and no other (for example `kushan`, `ghaznavid`, `sultanate`).
5. `schema/areas.json` and `schema/admin.json` stay as they are. Read them against the concept, section 5: seven lands, in the order Gilgit-Baltistan, Azad Jammu and Kashmir, Khyber Pakhtunkhwa, Islamabad, Punjab, Balochistan, Sindh. The outlines wait for the ground work (step 9).
6. `schema/holders.json`: keep Cleveland and add fourteen, each with `city`, `country`, `url` and `source`, read from the holder's own page or from its Wikidata item: The Metropolitan Museum of Art (New York), The Walters Art Museum (Baltimore), Smithsonian Institution (Washington), Penn Museum (Philadelphia), Art Institute of Chicago (Chicago), Minneapolis Institute of Art (Minneapolis), Wellcome Collection (London), Rijksmuseum (Amsterdam), National Museum of Pakistan (Karachi, Q1967486), Lahore Museum (Lahore, Q1640876), Peshawar Museum (Peshawar, Q1416493), Taxila Museum (Taxila, Q7689656), Swat Museum (Saidu Sharif, Q25112785), National Museum (New Delhi).
7. `schema/sources.json`: keep the slice's six and add one row for each `source` value of “Count the harvest”, for each holder of step 6 that has open data, and for the books of step 3. Each row has the licence words as the holder prints them. An article of the 13 hosts gets its own row with `lic` as its page states it; the class `unknown` of the manifest means that nothing is copied.
8. Write the empty lists that the importers ask for: `schema/states.json` and `schema/caution.json`, each with `about` and an empty list. P-04 fills them.
9. Send one message to `ground-work` with these requests: `manifests/harvest_manifest-index.jsonl` for the files of `index/` (the importers `places` and `wikidata` stop without it); an outline of the seven units under a licence that the engine opens (geoBoundaries' first level says “public domain” without a reason, and its second and third levels speak of the licence of the metadata alone); the rows for Pleiades, Natural Earth, Copernicus and ESA WorldCover; the extract of OpenStreetMap; the books of step 3.
10. **Two repairs of the slice, through the import and never by hand in `data/`.** (a) Lahore Fort has importance 1 in `ingest/selected/first.json` and 2 in `data/monument/selected-first-00.jsonl`. The cause: the engine gives the first rank among persons, events and monuments only to the slugs of `schema/first-rank.json` (`tools/ingest/lib/rank.ts`), and the museum has no such file. Write it with `about`, `person` [], `event` [] and `monument` ["lahore-fort"]; the import of step 11 then writes 1. The check `media` asks of a record of the first rank a picture or a reason: write `schema/picture-links.json` with `about`, `not` [], `lead` [], `add` [] and, under `none`, `monument/lahore-fort` with `why` “No picture is imported yet; order P-06 brings the pictures.” (b) The note in `data/area/schema-00.jsonl` says that an area is “a natural and historical region, not an administrative one”, which is false here. The sentence stands in the engine, `tools/ingest/base.ts`, for every museum. Look whether your engine still has it; if so, open an issue in `amado2k5/museum-engine` that asks for the note from the museum's `schema/areas.json`, and write a row for `engine` into `docs/work-orders/QUESTIONS.md`.
11. Run the step `base`: `node .engine/bin/museum.ts ingest --plan`, then `node .engine/bin/museum.ts ingest --on <today>`. Then `npm run check`, `npm run build`, `node .engine/bin/museum.ts addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year is written without its source in `src`. A year that is a convention has `"p":"circa"` and “c.” on the page.
- The label of an age is that of the concept, letter by letter.
- The seal of each age, its text and its records belong to P-10 to P-19e. Until then an age page says “nothing recorded yet”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source gives an age limit that would leave an age empty or put it out of order;
- the engine cannot be fetched and no tag of it exists (README, “The engine”).

## Done when

| Command | Result |
|---|---|
| `node -e "console.log(JSON.parse(require('fs').readFileSync('schema/periods.json')).chapters.length)"` | 15 |
| `wc -l data/period/schema-00.jsonl data/area/schema-00.jsonl data/holder/schema-00.jsonl` | 15, 7 and 15 lines |
| the 25 `local_path` and `sha256` values of `ingest/own-manifest.jsonl` against `/Volumes/country-build/work/pakistan/own/` | 25 of 25 |
| `grep -c '"imp":1' data/monument/selected-first-00.jsonl` | 1: Lahore Fort |
| `npm run check` | passes |
| `npm run build`, then `npm run check:built` | both pass; `/age/` lists fifteen ages |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of step 3 with the year that each source gave, and the text of the message of step 9.
