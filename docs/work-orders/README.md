# The work orders of Naqsh, the museum of Pakistan

This folder holds 62 work orders that turn the thin slice into the whole museum: 10 for its foundation (A), 47 for its content (B)
and 5 for the opening and after it (C). Whoever takes an order needs that order, this file, and the documents that the order names, and nothing else.

The rules of `docs/work-orders/README.md` of the engine apply to every order. `docs/engineering/05-editorial-frames.md` stands above every order:
its words are used to the letter. No map draws the Line of Control or any other border line. An order that begins writes its line in `STATE.md`; a question goes into `QUESTIONS.md`.

## All orders, in the order of work

“Needs” names orders of this folder (P), orders of the engine (E), and answers. The full
wording stands in the head of each order.

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| P-01 | [The base lists](P-01-base-lists.md) | the thin slice (merged) | nothing: every other order of this folder waits for it | Sonnet | no | 15 ages, 7 lands, 15 holders, 24 sources; 25 files of the slice (counted with `wc -l … |
| P-02 | [Places: the gazetteer](P-02-places.md) | P-01, E-01, E-09, the lines of `index/` | P-08; both write `ingest/order.json` (“Files that several orders write”) | Sonnet | no | 116,490 items in `index/wikidata/compact.jsonl.gz` (`index/wikidata/compact-summary.json`), … |
| P-03 | [islam.museum's records of this land](P-03-islam-museum-records.md) | P-02, E-02 | P-08; both write `ingest/order.json` (“Files that several orders write”) | Haiku | no | estimated: 100 to 1,100 records, from the four counts of `contracts/im.md`, section 8 (472, … |
| P-04 | [States, rulers, persons, events and works](P-04-states-rulers-persons.md) | P-03, E-03, the lines of `index/` | P-08; both write `ingest/order.json` (“Files that several orders write”) | Sonnet | yes | in `index/must-not-miss/summary.json`: 74 states and dynasties, 21 of them with rulers, 4,766 … |
| P-05 | [Objects from the open collections](P-05-objects.md) | P-04, E-13 | P-08; both write `ingest/order.json` (“Files that several orders write”) | Sonnet | yes | `met` 401 records and 400 pictures, `walters` 265 records, `aic` 57, `smithsonian` 3, … |
| P-06 | [Pictures](P-06-pictures.md) | P-05, E-14 | P-07 and P-08; all three write `ingest/order.json` (“Files that several orders write”) | Sonnet for the import; Opus for every look | yes | 400 pictures of `met`. Planned by the ground work: 163 sets of Commons, 13,745 files at most … |
| P-07 | [Roads and crossings](P-07-routes.md) | P-02, E-12 | P-03 to P-06; all write `ingest/order.json` (“Files that several orders write”) | Sonnet | no | 13 routes by hand (the list of “Steps”); the roads of Itiner-e in this land were not measured, … |
| P-08 | [The library: books, articles, inscriptions](P-08-library.md) | P-01, E-10, E-11 | P-02 to P-07; all write `ingest/order.json` (“Files that several orders write”) | Sonnet | no | `zenodo` 48 paths, `huggingface` and `mendeley` 6, 26 articles with a link only, 3 files of … |
| P-09 | [Flags, gaps, and the sharing out of the accounts](P-09-flags-and-gaps.md) | P-03, P-04, P-05, P-06, P-07, P-08 | P-09a, which touches no record; nothing else, because it reads every record | Sonnet; the second reader Opus | yes | every record of `data/`, counted with `wc -l data/*/*.jsonl`; estimated 15,000 to 50,000 after … |
| P-09a | [Open sources for the framed pages](P-09a-open-sources-for-the-framed-pages.md) | P-01 | every other order of group A: it reads the harvest and the web, and changes no record. It … | Opus | yes | 36 pages with 55 needed accounts that are not in hand; at most 20 minutes a page, so 12 hours … |
| P-10 | [Age 1: The first people](P-10-the-first-people.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | no | estimated: 5 to 15 accounts, from two sites of the check list and the deep-time sites of P-02. |
| P-11 | [Age 2: The first farmers](P-11-the-first-farmers.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | no | estimated: 8 to 20 accounts, from six sites of the check list. |
| P-12 | [Age 3: The Indus cities](P-12-the-indus-cities.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 20 to 35 accounts, from 13 names of the check lists and the objects of P-05. |
| P-13 | [Age 4: After the cities](P-13-after-the-cities.md) | P-09, P-12 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 6 to 15 accounts, from six names of the check lists. |
| P-14 | [Age 5: Persian provinces, and Alexander](P-14-persian-provinces-and-alexander.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | no | estimated: 8 to 18 accounts, from nine names of the check lists. |
| P-15 | [Age 6: Mauryas, Indo-Greeks, Scythians and Parthians](P-15-mauryas-indo-greeks-scythians-and-parthians.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | no | estimated: 20 to 35 accounts, from 16 names of the check lists and the coins of P-05. |
| P-16 | [Age 7: The Kushans and Gandhara](P-16-the-kushans-and-gandhara.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 30 to 60 accounts, from 16 names of the check lists and the objects of `met` whose … |
| P-17 | [Age 8: Huns, Shahis, and the kings of Sindh](P-17-huns-shahis-and-the-kings-of-sindh.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | no | estimated: 12 to 25 accounts, from 12 names of the check lists. |
| P-18 | [Age 9: Arab Sindh and Multan](P-18-arab-sindh-and-multan.md) | P-09, P-54b | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 12 to 25 accounts, from ten names of the check lists. |
| P-19 | [Age 10: Ghaznavids and Ghurids](P-19-ghaznavids-and-ghurids.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 15 to 25 accounts, from 13 names of the check lists. |
| P-19a | [Age 11: The sultanates](P-19a-the-sultanates.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 25 to 40 accounts, from 15 names of the check lists. |
| P-19b | [Age 12: The Mughals, and the rulers of Sindh](P-19b-the-mughals-and-the-rulers-of-sindh.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 60 to 100 accounts: 46 persons of the check list died between 1526 and 1750, the … |
| P-19c | [Age 13: Durranis, Sikhs and the khans of Kalat](P-19c-durranis-sikhs-and-the-khans-of-kalat.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 40 to 60 accounts, from 15 persons who died between 1751 and 1849, 9 states and the … |
| P-19d | [Age 14: British rule](P-19d-british-rule.md) | P-09 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 60 to 100 accounts, from 44 persons of the check list who died between 1850 and … |
| P-19e | [Age 15: Pakistan](P-19e-pakistan.md) | P-09, P-50a, P-50b, P-51, P-52 | every other order of group B; it shares `site/data/seals.json`, `site/data/pages.json`, … | Opus | yes | estimated: 80 to 150 accounts. The check list has 658 persons who died in 1948 or later; the … |
| P-20 | [The land Gilgit-Baltistan](P-20-gilgit-baltistan.md) | P-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 45 to 60 accounts of places. |
| P-21 | [The land Azad Jammu and Kashmir](P-21-azad-jammu-and-kashmir.md) | P-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 15 to 25 accounts of places. |
| P-22 | [The land Khyber Pakhtunkhwa](P-22-khyber-pakhtunkhwa.md) | P-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 80 to 100 accounts of places. |
| P-23 | [The land Islamabad](P-23-islamabad-territory.md) | P-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 10 to 20 accounts of places. |
| P-24 | [The land Punjab](P-24-punjab.md) | P-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 150 to 220 accounts of places: half of the 416 best-known places at most. |
| P-25 | [The land Balochistan](P-25-balochistan.md) | P-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 35 to 45 accounts of places. |
| P-26 | [The land Sindh](P-26-sindh.md) | P-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 65 to 90 accounts of places. |
| P-30a | [Peoples of the mountains and the north-west: Kashmiri, the people of Gilgit-Baltistan, Pashtun, Hazara, Kalash](P-30a-peoples-of-the-mountains.md) | P-09, P-09a | every other order of group B but P-30a to P-30d: these four run one after the other, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the list of labels in … |
| P-30b | [Peoples of the plain, the plateau and the coast: Punjabi, Saraiki, Sindhi, Baloch, Sheedi](P-30b-peoples-of-the-plain-and-the-coast.md) | P-09, P-09a, P-30a | every other order of group B but P-30a to P-30d: these four run one after the other, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the list of labels in … |
| P-30c | [Muhajir, Bengali, Bihari, Hindu and Sikh](P-30c-muhajir-bengali-bihari-hindu-sikh.md) | P-09, P-09a, P-30b | every other order of group B but P-30a to P-30d: these four run one after the other, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the list of labels in … |
| P-30d | [Christian, Parsi, Ahmadi, Twelver Shi'i and Ismaili](P-30d-faiths-of-the-land.md) | P-09, P-09a, P-30c | every other order of group B but P-30a to P-30d: these four run one after the other, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the list of labels in … |
| P-31 | [Scripts and languages](P-31-scripts-and-languages.md) | P-08 | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl`, … | Opus for the texts; Sonnet for the records | no | 11 languages and 7 scripts: 17 new pages, because Urdu is done. Counted from the concept, … |
| P-32 | [Verse](P-32-verse.md) | P-08, P-31 | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl` … | Opus; the reader Sonnet, another agent | yes | the number of rows of `docs/work-orders/free-verse.md`, which P-08 makes. Four pairs of books … |
| P-40 | [Stories: the first walk, and the choice of the next nineteen](P-40-stories.md) | P-09, P-07 | every other order of group B; it shares `site/addresses.lock` (“Files that several orders … | Opus | no | 1 story and a list of 30 candidates; the floor of `museum.json` is 20 stories, so 19 are chosen |
| P-40a | [Stories 1 to 6](P-40a-stories-1-to-6.md) | P-40 | every other order of group B, the other two orders of stories among them; it shares … | Opus | no | Six stories of 600 to 1,200 words, each with five to eight parts |
| P-40b | [Stories 7 to 12](P-40b-stories-7-to-12.md) | P-40 | every other order of group B, the other two orders of stories among them; it shares … | Opus | no | Six stories of 600 to 1,200 words, each with five to eight parts |
| P-40c | [Stories 13 to 19](P-40c-stories-13-to-19.md) | P-40 | every other order of group B, the other two orders of stories among them; it shares … | Opus | no | Seven stories of 600 to 1,200 words, each with five to eight parts |
| P-50a | [1947 and 1971](P-50a-1947-and-1971.md) | P-09, P-09a | every other order of group B; it shares `schema/perspectives.json`, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 3 pages and 2 cards; the core of each page 400 to 600 words, each account 100 to 200 words. … |
| P-50b | [Military rule, Karachi, and the laws on blasphemy](P-50b-military-rule-karachi-and-the-laws-on-blasphemy.md) | P-09, P-09a | every other order of group B; it shares `schema/perspectives.json`, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 5 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the … |
| P-51 | [Jammu and Kashmir, the princely states, and the frontier](P-51-kashmir-the-states-and-the-frontier.md) | P-09, P-09a | every other order of group B; it shares `schema/perspectives.json`, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 4 pages and 1 card; the core of each 400 to 600 words, each account 100 to 200 words. Counted … |
| P-52 | [The wars since 1979, the attacks since 2001, and Balochistan since 1948](P-52-wars-and-attacks-since-1979.md) | P-09, P-09a | every other order of group B; it shares `schema/perspectives.json`, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 4 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the … |
| P-53 | [Peoples for whom the museum has no label yet](P-53-peoples-without-a-label.md) | P-09a, P-30a, P-30b, P-30c, P-30d | every other order of group B; it shares `schema/perspectives.json`, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | estimated: 10 to 20 peoples as records, and a page for each that has a published source of its … |
| P-54a | [The Buddha in Gandhara, and the places of pilgrimage](P-54a-places-of-pilgrimage.md) | P-09, P-09a | every other order of group B; it shares `schema/perspectives.json`, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 7 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the … |
| P-54b | [Sindh in 711 and 712, Mahmud of Ghazni, Aurangzeb, Ranjit Singh](P-54b-rulers-whose-memory-is-divided.md) | P-09, P-09a | every other order of group B; it shares `schema/perspectives.json`, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 4 pages and 2 cards; the core of each 400 to 600 words, each account 100 to 200 words. Counted … |
| P-54c | [Shi'i and Sunni, the schools, the shrines, and the question on the Ahmadis](P-54c-schools-shrines-and-the-question-on-the-ahmadis.md) | P-09, P-09a, P-30d | every other order of group B; it shares `schema/perspectives.json`, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 4 pages; the core of each 300 to 500 words, each account 100 to 200 words. Counted from the … |
| P-55 | [What was taken and what was divided](P-55-collections-and-remains.md) | P-05, P-09, P-09a | every other order of group B; it shares `schema/perspectives.json`, … | Opus writes; reader A is Opus and reader B is Sonnet, two … | yes | 5 pages and 2 cards; the core of each 300 to 600 words, each account 100 to 200 words. Counted … |
| P-60 | [The maps](P-60-maps.md) | P-02, E-09, E-15, extract, terrain | every order of groups A and B after P-02; it changes no record | Sonnet; the reader Opus | yes | frame `[60.5, 23.5, 78, 37.5]` of `museum.json`, zooms 4 to 12; the number of tiles comes from … |
| P-61 | [Search](P-61-search.md) | P-09, P-31 | every other order of group B; it changes `schema/search.json` and … | Sonnet | no | 50 guides, 12 typed queries and 40 known people (`floors` of `museum.json`), and a list of 200 … |
| P-62 | [The graph](P-62-graph.md) | P-09 | every other order of group B; it shares `site/data/pages.json` (“Files that several … | Haiku | no | the number of records after P-09; limits 170,000 nodes and 340,000 relations (85% is 144,500 … |
| P-63 | [The landing pages and the first page](P-63-landing-pages-and-home.md) | P-10 to P-19e, P-20 to P-26 | P-50a to P-55, P-61, P-62; it shares `site/data/pages.json` with them (“Files that … | Opus for the words; Sonnet for the templates | no | the ten landing pages of `docs/engineering/03-information-architecture.md`, sections 2.1 to … |
| P-64 | [The pages about the museum](P-64-pages-about-the-museum.md) | P-09, P-08, P-06, P-60 | every other order of group B; no other order writes `content/en/pages/` | Opus; the reader Sonnet, another agent | yes | 9 texts in `content/en/pages/`, counted with `ls content/en/pages` |
| P-65 | [The lines of the seven lands](P-65-the-lines-of-the-lands.md) | P-05, P-09 | every other order of group B; no other order of this group writes `ingest/unit-lines.json` | Opus; the reader Sonnet | yes | 7 lands by 15 ages: 105 entries, counted from `units` of `schema/admin.json` and `chapters` of … |
| P-70 | [Every screen and every reader](P-70-every-screen-and-every-reader.md) | all of group B | nothing: it reads and repairs the whole site | Sonnet; Opus for what a screen reader hears | no | six screens by two themes by 30 kinds of pages: 360 looks, and the whole site by … |
| P-71 | [Ready to open](P-71-ready-to-open.md) | P-70 (all of group B) | nothing | Sonnet; the reader Opus | yes | 8 journeys, 5 workflows, one list of launch checks |
| P-72 | [After the founder's first deploy](P-72-after-the-first-deploy.md) | P-71, the founder's first deploy | P-81 | Sonnet | no | one deploy; a second one of at most 50 changed files |
| P-80 | [The final import](P-80-final-import.md) | P-09, P-65, the state FINAL; its last step: all orders that fill a floor | P-70 to P-72 wait for it when it starts first; else nothing | Sonnet; Opus for the looks and the reader | yes | the difference between the count of that day and the counts in the pull requests of P-02 to … |
| P-81 | [A second language, proved on ten pages](P-81-second-language.md) | P-63, question 2 | P-72; P-80 | Opus; the reader Opus, and a person who speaks the language … | yes | 10 pages and the strings of `site/strings/en.json` (counted with `grep -c '": "' … |

## What can run at the same time

- **First P-01, alone.** Then **P-02,** which also writes the outline of the country, `schema/geo/units-1.json`: every later order that asks whether a place lies in this land reads it. Beside P-02 **P-08** may run, as soon as E-10 and E-11 are merged. **P-07** follows P-02 and may run beside P-03 to P-06.
- **P-03, P-04, P-05 and P-06 run one after the other,** because each reads the records of the one before. They and P-02, P-07 and P-08 all write
  `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json`: whoever merges second runs the import again on the new `main`.
- **P-09 stands alone,** but for P-09a, which touches no record. Nobody writes an account before P-09 is merged.
- **P-09a** may begin as soon as P-01 is merged, and runs beside all other orders of group A. Every framed order (P-30a to P-30d, P-50a to P-55, P-53) needs it.
- **After P-09 the orders of ages, lands, communities, languages and frames may run beside each other.** Each touches only its own texts.
  Some files are shared: “Files that several orders write” names them and says who waits. Merge `main` before the pull request.
- **P-30a, P-30b, P-30c and P-30d run one after the other:** all four write `ingest/selected/communities.json`.
- **Good first orders of group B:** P-19b (the slice is its base), P-24 and P-26 (the most records), P-12, P-30a (the example page of kind D), P-51 (its words
  stand on two lands and every map), P-31.
- **Best after others:** P-18 after P-54b, P-19e after P-50a to P-52, P-54c after P-30d, P-40a to P-40c after P-40, P-63 after all ages and lands, P-64 after P-60, P-60 after E-15, P-65 as late as it can, because every record that comes after it can turn a “none” into a line.
- **P-70, P-71 and P-72 stand at the end, one after the other.** P-80 runs when the harvest is FINAL and P-65 is merged, but not while P-70 or P-71 is open; its
  last step, `check:launch`, waits for every order that fills a floor (the table in P-71).
- **The machine is shared:** one full build or one import at a time on it. Writing and reading can go on beside.

## Open for the founder

Three questions. The founder's decisions of 26 December 2026 (E25 in the engine) are not asked again; the seven sentences of section 4 of the frames are among them.
Until an answer is there, the stricter reading holds, as each row says.

| No. | Question | Answers to choose from | Waits | Until the answer |
|---|---|---|---|---|
| 1 | **Answered on 27 December 2026.** Does a map draw the Line of Control? | No. Decision E30 holds: no map draws it, and no other border | nothing | The note “The final status of Jammu and Kashmir has not been agreed” stands beside every map. |
| 2 | Which language comes first after English? The concept names none. | (a) Urdu: the lead's advice. (b) Punjabi or Sindhi. (c) None before the museum has been open for some months. | P-81 | English alone; every name in its own tongues. |
| 3 | The ground work asks: may the manuscripts of the Qasimiyya Library (Sindh) be shown, although the public-domain mark is only the uploader's, and may the editors of gandhari.org be asked for permission to show some inscriptions as text? Any contact with an institution or a person is the founder's. | (a) The founder writes to both. (b) The founder writes to gandhari.org, and the library's pages stay out. (c) Neither. | nothing; P-08 and P-31 go on | Both are links only. Nobody writes to anybody. |

**Settled on 26 December 2026 by the lead, and written into the orders:** the order of the accounts for the kinds D, E, F and G, as the rows of the frames now have it;
the stories are chosen by count (P-40); a people with a published source of its own gets a label, a school or the faiths Zikri and Noorbakhshi do not (P-53); the row of
seals stands on towns and lands only; from the books of 1931, Marshall's on Mohenjo-daro and Stein's Gedrosia, no plate and no page is copied before 2029.

## Passages that several orders share

An order points to a passage by its heading. The passage then belongs to the order, word for word.

### How a website is opened

The founder decided on 27 December 2026 that every website is opened in Chrome on their Mac, single pages and large collections alike.

- **In Chrome, with the browser tools.** No API of a website, no `curl`, no `wget`, no script that asks a website for pages, and no header of our own: Chrome sends its own.
- **`https://<host>/robots.txt` first,** in Chrome too, and written down with its day. **It no longer closes a site to a visit in Chrome:** the founder decided on 27 December 2026, in this project's own chat, that sites whose `robots.txt` turns AI readers or programs away may be visited in Chrome on their Mac, and files downloaded from them, under their authority. It still binds every script and program, without exception. Where an order says that a host is "closed to us" because of its `robots.txt` or names `schema/closed-sites.json`, this line goes before it. Go gently there: one page at a time, only the pages that a named account needs, never a whole collection.
- **No login, no paywall, no bot check, no CAPTCHA.** Where one appears, or the site refuses the page (403), the page is closed to us, and no other way in is tried: write it down and go on. The licence of a file still decides whether it is published or only cited.
- **An AI is never denied.** If a site or a person asks whether an AI is at work, the answer is yes.
- **Tabs of your own,** closed when you are done. One session at a time works in the browser: ask for it by the mailbox. Never sign out, never change an account.
- **A download goes through Chrome too,** books included: the founder agreed to it on 27 December 2026. Only a work that is free to download and that its licence or its age lets us keep; no pirate copy; nothing that the manifests, the catalogue or the queues of the ground work already hold. The file goes from the download folder to `MUSEUM_OWN_RAW`, with its line in the manifest.
- **A scan without a text layer is read with Apple Vision** on the Mac, with `country-museums/tools/ocr_book.py`, one book at a time. The ground work reads its books on the same Mac: ask it by the mailbox before you start.
- **A large collection is the ground work's.** Its own downloads go on by script (the founder, 27 December 2026: "Keep downloads running"). Ask it by the mailbox for what is missing, write the request into `QUESTIONS.md`, and go on with what the harvest already holds.

This passage stands above every other line of these orders that speaks of opening a page.

### The engine

```sh
npm run engine
```

This fetches the engine at the version that `museum.json` names into `.engine`. Then use its commands: `museum <command>` in an order means
`node .engine/bin/museum.ts <command>`. **If `npm run engine` stops, stop too and tell the session that leads this folder.** The version in `museum.json` is moved for all museums
together: no order changes it.

### Work folders

Every command that imports needs these. `<id>` is the order's id in small letters, for example `p-02`.

```sh
export MUSEUM_WORK=/Volumes/country-build/work/<id>/pakistan
export MUSEUM_RAW=/Volumes/LaCie/pakistan-museum-raw
export MUSEUM_OWN_RAW=/Volumes/country-build/work/pakistan/own
export MUSEUM_PRIVATE=/Volumes/LaCie/country-museums/private
export PLAYWRIGHT_SKIP_BROWSER_GC=1
mkdir -p "$MUSEUM_WORK"
```

- `MUSEUM_RAW` is read only. Nothing is ever written, moved or deleted there.
- `MUSEUM_OWN_RAW` holds the 25 files that `ingest/own-manifest.jsonl` names. They are there; order P-01 checks them.
- `MUSEUM_PRIVATE` is read by the engine's tools alone. Never open, print or copy a file of it.

### Count the harvest

The later line of a path wins. The command prints number, source, kind and licence class, and then the sum.

```sh
timeout 60 python3 -I -c '
import json,glob,os,collections,sys
last={}
for f in sorted(glob.glob(sys.argv[1]+"/manifests/harvest_manifest*.jsonl")):
    if os.path.basename(f).startswith("._"): continue
    for l in open(f,encoding="utf-8"):
        if l.strip():
            d=json.loads(l); last[d.get("local_path")]=d
c=collections.Counter((d.get("source"),d.get("kind"),d.get("license_class")) for d in last.values())
for k,n in sorted(c.items(),key=lambda x:str(x[0])): print(n,*k,sep="\t")
print(len(last),"paths")' /Volumes/LaCie/pakistan-museum-raw
```

Counted on 26 December 2026 at 23:12 UTC, in 12 manifest files, while the harvest was growing: **1,493 paths.** It is a snapshot: count again.

| `source` | Paths | What |
|---|---|---|
| `met` | 801 | 401 `metadata`, 400 `image`, all `cc0` |
| `walters` | 267 | 265 `metadata`, 2 `dump`, all `cc0` |
| `wikidata` | 234 | 229 `entities`, 5 `entities-extra`, all `cc0` |
| `zenodo` | 48 | 27 `dataset-file`, 21 `metadata`; 29 `cc0`, 19 `cc-by` |
| `hdx` | 38 | 29 `dataset-file`, 9 `metadata`; 19 `cc-by`, 9 `odbl`, 7 `cc0`, 3 `cc-by-sa` |
| `aic` (Chicago) | 57 | `metadata`, `cc0`; its harvest has begun |
| articles, 13 hosts | 26 | all `unknown`: a record and a link, nothing copied |
| `geoboundaries` | 3 | 2 `pd`, 1 `odbl` |
| `archive-org` | 3 | all `read-only`: read and cite |
| `huggingface`, `mendeley` | 6 | all `cc-by` |
| `gov.uk`, `legislation.gov.uk` | 2 | `ogl` |
| `icj.org`, `ielrc.org`, `internationalwaterlaw.org` | 3 | `read-only` |
| `ut-austin-pcl` | 1 | `us-gov` |
| `smithsonian` | 3 | `metadata`, `cc0`; its harvest has begun |
| `penn-museum` | 1 | `dataset-file`, `cc-by` |

No line yet for `index/`, Pleiades, al-Thurayya, Natural Earth, Copernicus, ESA WorldCover, OpenStreetMap, Wikimedia
Commons, Cleveland, Minneapolis, Wellcome, the Rijksmuseum or any scanned book.

### Read the state first

```sh
grep -n -i pakistan /Volumes/LaCie/country-museums/HARVEST-STATUS.md
```

On 26 December 2026 the row said **GROWING**. An order of group A runs when the row says GROWING, FINAL or HANDED OVER.
Write the state, the day and the count of paths at the head of the pull request. When a source that the order names has
no line yet, import what is there, list the source under "Not here yet" in the pull request, and send the request of the
order to `ground-work`. The rest comes with P-80.

### A book that is queued

The orders name about 160 works. On 26 December 2026 no scanned book of them was in the harvest: 116 books of archive.org stood in the
queue of the ground work (`sources-raw/ia-candidates.tsv`), and `sources-raw/research-A.md` and `research-B.md` say what each gives. A number such as
`in.ernet.dli.2015.279669` or `cu31924024066593` is the item's name at archive.org. So:

1. Look first whether the book has come: `grep -l <number> "$MUSEUM_RAW"/manifests/*.jsonl`.
2. If not, **read the single pages that the text needs** at `https://archive.org/details/<number>`, after `https://archive.org/robots.txt`, and cite
   them by their printed page. The page that was opened gets its line in `ingest/own-manifest.jsonl` and its file in `MUSEUM_OWN_RAW`, as
   “Records by hand” says. Never fetch a whole book.
3. A **whole** book, for a table, an index or many pages, is asked of `ground-work` (“Ask the ground work”).
4. **No order waits for one book alone.** A sentence that only that book carries is left out, and the pull request names it.

### Where an open source is looked for

P-09a goes this way for every framed page, and each framed order after it for what is still missing. The places, in this order:

1. The harvest and `own/`: `grep -il <word> "$MUSEUM_RAW"/manifests/*.jsonl`, `ls "$MUSEUM_OWN_RAW"`.
2. **Open studies:** OpenEdition (`journals.openedition.org`, `books.openedition.org`), DOAJ, OAPEN, DOAB, Europe PMC by its open interface, the repositories and theses of universities, and the open issues of a journal. Search the subject in English, French, German, Urdu, Sindhi, Persian and Punjabi.
3. The community's own associations, churches, temples, mosques, shrines, foundations, archives and newspapers, in its own language too.
4. Ministries, the state's news agency, the official journals and the debates of parliaments.
5. Wikisource and the Internet Archive, for texts out of copyright alone (“A book that is queued”).

The rules, for each of them:

- **`robots.txt` first,** in a command of its own; look at the answer; the page comes in a later command, with a pause between two pages, and with the name `islam.museum research (https://islam.museum)`. **A host that refuses ClaudeBot by name, or every program but some search engines, is closed to us:** its address is a link, nothing is taken from it, and it gets its row in `schema/closed-sites.json`.
- No login, no form, no way around a bot check or a pay wall, no mirror of a book in copyright.
- **What was found on 27 December 2026.** Let us in: OpenEdition, Zenodo, MDPI, Cambridge Core for its open articles, the Internet Archive, Europe PMC, the Institute of Ismaili Studies, the 1947 Partition Archive, Pakistan's foreign ministry, the Office of the Historian of the United States. Refuse ClaudeBot by name: **Dawn,** so its pages are links only. Ask for a bot check or answer 403: Taylor and Francis, Oxford Academic, the downloads of CORE, HAL, the Encyclopaedia Iranica, the Supreme Court of Pakistan, the site of India's Prime Minister. Read each file again: it can change.
- **A page that is read is saved** to `MUSEUM_OWN_RAW`, with its line in `ingest/own-manifest.jsonl`, only when it is out of copyright or its licence is CC0, CC BY or CC BY-SA. Everything else, NC and ND among it, is read and cited: the address, the day and the place in the text are noted, and no copy is kept.
- A summary by a search engine or by another program is no reading. Whoever writes a row has opened the text and stands at the place.
- A source whose title or address the hard block catches is not cited, and it is not written down anywhere.

### What the ground work saved on request

These came on 26 December 2026, after 23:56 UTC. Their manifest is `manifests/harvest_manifest-requests.jsonl`; the paths stand below `$MUSEUM_RAW`.

| Work | Path | Licence | Orders |
|---|---|---|---|
| Olivieri, Stoneyards and Artists in Gandhara, 2022 | `articles/edizionicafoscari.unive.it/stoneyards-gandhara.pdf` | CC BY 4.0 | P-13, P-16, P-22, P-54a |
| Olivieri and Iori, Monumental Entrance to Gandharan Buddhist Architecture, 2021 | `articles/edizionicafoscari.unive.it/swat-stairs-gates.pdf` | CC BY 4.0 | P-16 |
| Biagi, Ca' Foscari and Pakistan | `articles/edizionicafoscari.unive.it/biagi-sindh-lasbela.pdf` | CC BY 4.0 | P-10 |
| Yadav and others, Statistical Analysis of the Indus Script Using n-Grams, 2010 | `articles/journals.plos.org/indus-ngrams.pdf` | CC BY 4.0 | P-12 |
| Choudhry and others, “We are the soul, pearl and beauty of Hindu Kush Mountains”, 2017 | `articles/pmc/kalasha-wellbeing.pdf` | CC BY 4.0 | P-30a |
| Ten items of Wikidata: Q389688, Q62943, Q229411, Q21050766, Q25979, Q467627, Q112182472, Q8589 (Ashoka), Q8409 (Alexander), Q189271 (Mahmud of Ghazni) | `wikidata/entities-extra/part-requests-2026-12-26.jsonl.gz` | CC0 | P-04 |

**Link and record only,** until a person has saved them by hand: `10.1057/s41599-023-02320-7`, `10.15184/aqy.2024.196`, `10.1016/j.ara.2026.100739`,
`10.1515/opth-2025-0045`, and the article of Roadsides, `https://ojs.soap2.ch/roadsides/article/view/8243`. The museum has a record of the source with its
link. No sentence rests on such a work, no order opens it by a machine, and no order waits for it. `10.1038/s41598-025-92621-5` is read and cited only: no copy of
text or picture.

### Ask the ground work

One message for one order, with everything that it lacks, by the script of the mailbox:

```sh
python3 /Volumes/LaCie/country-museums/messages/mail.py send eight-countries ground-work "Pakistan, <id>: <what>" < request.md
```

The message names the exact file, set or item, why the museum needs it, and the order that waits. Nobody waits for the
answer: finish the order without the material, or take the next one. Never start, stop or edit a job of the ground work.

### Run an import

1. `node .engine/bin/museum.ts private:check --on <today>`. If a list is missing, stop: an import without the lists does not run.
2. Write the settings file of the order, and add its step to `ingest/order.json` at the place that the order names.
3. `node .engine/bin/museum.ts ingest --plan --blocked-report "$MUSEUM_WORK/blocked.json"`. Compare the plan with the
   numbers of the order. A plan writes no record.
4. The same command without `--plan`, with `--on <today, as 2027-01-05>`.
5. Read every new file in `ingest/reports/`. No report in the repository holds a caught name; `blocked.json` stays in the
   work folder and is never copied, quoted or committed.
6. Run the same import again. It must change no file (`git status --short` prints the same list).
7. `node .engine/bin/museum.ts flags:lock`, and commit `schema/flags.lock.json`.
8. `node .engine/bin/museum.ts private:check --on <today>` once more, commit `ingest/reports/private-lists.json`, then `npm run check` (“The mark of the private lists”).
   The report gives **one number** for all private lists together, and never an id or a name.

### The mark of the private lists

A change in `content/`, `data/`, `schema/`, `ingest/` or `site/` makes the check `private-lists` fail until the mark is new. So every order that changes one of them runs
`node .engine/bin/museum.ts private:check --on <today>` before `npm run check`, commits `ingest/reports/private-lists.json`, and does both again after `main` is merged in. The command reads the lists itself and prints
one number. The lists are in their folder before the first order begins, so no order waits for them.

### A repair of a record

A record under `data/` is never changed by hand. A wrong land, age, name or date is repaired where its importer reads it:

| The record comes from | The row stands in |
|---|---|
| `ingest/places` | `keep`, `leave_out` or `contested` of `ingest/places.json`; the land of one place: `rels` of `schema/record-fixes.json` with `alone` (P-02, step 9) |
| `ingest/wikidata` | `keep`, `leave_out` (never a person) or `contested` of `ingest/wikidata.json` |
| an importer of objects | `places`, `home` or `elsewhere` of `ingest/objects.json` |
| a list by hand (`ingest/selected-…`) | that list in `ingest/selected/` |
| any of them, for one label, name, date or relation that a book or a page proves | `schema/record-fixes.json`, with its evidence (the keys stand in the engine's `tools/ingest/lib/fixes.ts`) |

`prov.by` of the record names its importer. Then run the import as “Run an import” says, and commit the settings and the changed records together: these are the
only lines of `data/` that an order of group B changes. More than ten repairs of one kind are one fault of a setting: write it as one row for `museum` into
`docs/work-orders/QUESTIONS.md` instead.

### Settled names that hold a refused word

The check `own-voice` refuses sixteen words in the museum's own voice, also in a label; the engine's `docs/engineering/08-editorial-method.md`, section 5, has them. For every order:

- **An official name** of a state, a party, an army, a treaty, a holiday or an institution that holds such a word gets a row in `schema/own-voice.json`: `{"names":[{"name":"<letter for letter>","why":"<whose official name>"}]}`. The title of a work counts too. P-04 writes the file, and later orders add rows.
- **An event** gets plain words as its label, in `labels` of `schema/record-fixes.json`: who did what, where and when.
- **A side's name for an event** is no settled name. It stands inside the account of that side.
- When a settled name on a page holds a word, `left_to_others` of that page does not repeat the word.
- An armed group gets no row, and nobody asks for one.

### The framed pages: what is in hand

**56 pages, 30 in hand, 26 wait.** `python3 -I docs/work-orders/proof.py sources` counted this on 27 December 2026 from the tables of labels in P-30a to P-30d and P-50a to P-55, before P-09a.
In hand means that the text of each document was opened, on a host that lets our programs in; one that is only known, asked for, queued or on a closed host counts as missing. The count changes with the tables: whoever changes one runs the command and writes the new numbers and the day here.

- P-30a: `group/people-of-gilgit-baltistan`, `group/hazaras`.
- P-30b: `group/sheedis`.
- P-30c: `group/muhajirs`, `group/bengalis-of-pakistan`.
- P-30d: `group/parsis-of-pakistan`, `group/ismailis-of-pakistan`.
- P-50a: `event/partition-1947`.
- P-50b: `event/the-trial-of-zulfikar-ali-bhutto`, `event/karachi-1985-to-2016`, `event/sindh-in-1983-and-1986`, `topic/the-laws-on-blasphemy`.
- P-51: `topic/the-princely-states-1947-to-1949`.
- P-52: `event/the-army-public-school-peshawar`, `topic/attacks-on-schools-shrines-and-markets-since-2001`.
- P-54a: `monument/hinglaj-mata`, `monument/katas-raj`, `monument/shrine-of-baha-ud-din-zakariya`, `monument/shrine-of-lal-shahbaz-qalandar`, `monument/shrine-of-baba-farid`.
- P-54b: `event/sindh-in-711-and-712`, `person/aurangzeb`.
- P-54c: `topic/deobandi-barelvi-and-ahl-i-hadith`.
- P-55: `event/the-division-of-the-finds-of-mohenjo-daro-in-1947`, `topic/human-remains-from-the-indus-cemeteries`, `topic/relics-of-the-buddha`.

### Files that several orders write

The engine's README gets a part with this name; it binds. In this museum these files are shared:

| File | Orders | Rule |
|---|---|---|
| `ingest/order.json`, `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json` | P-02 to P-09, P-30a to P-30d, P-31, P-32, P-50a to P-55, P-53, P-65, P-80, and an order that repairs a record | the later one merges `main`, keeps every step, and runs the import and `flags:lock` again; the last two files are never merged by hand |
| `schema/sources.json`, `data/source/`, `ingest/stamps.json`, `ingest/state.json` | P-01, P-08, and every order that cites a source without a record | add your row of `schema/sources.json`, change no other; after `main` is merged in, `museum ingest base` runs again and settles the rest |
| `ingest/reports/private-lists.json` | every order that changes `content/`, `data/`, `schema/`, `ingest/` or `site/` | never merged by hand: merge `main`, then `private:check --on <today>` writes it anew |
| `schema/own-voice.json` | P-04 writes it first; then any order that meets a settled name | sorted by name, merged row by row; “Settled names that hold a refused word” |
| `schema/record-fixes.json` | P-02, P-04, then any repair | add rows under their key, change no other row |
| `site/promises.json` | P-60, P-63, P-64, and every order that adds or takes away a family of pages or a file that a page reads | change only the line of that family or file, name it in the pull request, and run `node .engine/tools/deploy/smoke.mjs --files-only` after the build |
| `ingest/frames.json` | P-54b, and an order that puts a frame on an imported record | add rows, change no other row |
| `docs/work-orders/accounts-found.md` | P-09a writes it; P-30a to P-30d and P-50a to P-55 read it | a later order that finds an account adds its row at the end of the first table, and changes no other row |
| `schema/closed-sites.json` | P-09a, and any order that meets a host that refuses us | add a row: host, reason, day; take none out |
| `ingest/own-manifest.jsonl` | P-01, P-09a, and every order that opens a page outside the harvest: P-07, P-10 to P-26, P-30a to P-30d, P-31, P-32, P-40a to P-40c, P-50a to P-55 | add your lines at the end, one for each file; change no other line. Two orders that opened the same page keep one line: the first that was merged |
| `schema/former.json` | P-01, P-05, P-80 | add rows, **after** the import: it writes rows of its own into the file; no row is ever taken out |
| `ingest/selected/fixed.json` | P-04 makes it; P-30a to P-30d, P-50a, P-51, P-54a, P-54b write `x.frame` into a row | change only the row of your record |
| `ingest/maps.json`, `schema/geo/` | P-02 (the outline), P-60 | P-60 adds its keys and changes none of P-02 |
| `site/map-styles.json` | no order | it is final (decision E30 of the engine); no order changes it |
| `schema/admin.json`, `schema/wikidata-types.json` | P-01, P-02, P-04 | one after the other |
| `ingest/selected/communities.json`, `data/group/` | P-30a, P-30b, P-30c, P-30d | one after the other, in this order |
| `ingest/places.json`, `ingest/wikidata.json` | P-02, P-04, P-09, then any repair | add rows, change no other row |
| `schema/first-rank.json`, `schema/picture-links.json` | P-01, P-04, P-06 | one after the other |
| `schema/perspectives.json`, `content/reviews/pages.json` | P-30a to P-30d, P-50a to P-55, P-53 | add rows, change no other row |
| `site/data/pages.json` | P-12, P-50a, P-51, P-54b, P-55, P-62, P-63 | add rows; P-63 comes last |
| `site/data/seals.json` | P-10 to P-19e | add one row each |
| `site/addresses.lock` | every order that makes a page | never merged by hand: merge `main`, build, `addresses:lock` |
| `site/strings/en.json` | P-01, P-02, P-63, P-70 | add lines |
| `docs/work-orders/STATE.md`, `docs/work-orders/QUESTIONS.md` | every order | its own line or row |

### The proofs that no command of the engine gives

`docs/work-orders/proof.py` stands beside this file, and `waiting.mjs`, which lists the pictures that wait for a look. Both read and change nothing. `proof.py` ends with 1 when something is
missing or outside its limits. Run them from the root of the museum:

```sh
python3 -I docs/work-orders/proof.py            # prints the list of its commands
python3 -I docs/work-orders/proof.py words 120-300 content/en/place/lahore.md
node docs/work-orders/waiting.mjs met            # the pictures of one source
```

- **Every length in these orders is counted by `proof.py words`:** without the head, the headings, the lines that begin with `::`, and the
  citations. `wc -w` counts all of these and is not used.
- **A source** in `proof.py cited` is one record of `data/source/`: ten articles of one encyclopedia are one source.
- **A table that “Done when” names** stands in `docs/work-orders/proof/`, in the file that the row names, not in the pull request. Its last column holds the answer, and
  an empty last cell is an open row. Such a table names records by id. It holds no name of a private list and no name that the hard block catches.

### The look at a picture

- One rule decides for each picture: the engine's `tools/safety/pictures/rule.ts`. It passes a picture, refuses it or lets it wait.
- A picture that waits is not shown. It gets a look by a reader **who did not import it**, and by two readers where the
  rule asks for two.
- The look is written into `content/reviews/media.json`: the picture's id, `reader` (a model and a role, “Claude Sonnet 5.6, reader A”), `date`, the answer (one of the
  rule's closed list, for example `no-people`, `people-alive-and-free`, `remains-before-1900`, `refuse`), `saw` (the hash
  of the file that was looked at), and in at least 30 letters and five words what the picture shows; then `second`.
- After the looks: import again, `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `flags:lock`.
- Refused in this museum, always: a figure of a prophet or a Companion in the art of any tradition; a photograph of the
  dead, the wounded or the detained, the trains and camps of 1947 included; a picture of a bombed school or shrine as
  decoration; weapons, parades and tests as decoration; a photograph of human remains until a reviewer has marked it.

### Records by hand

A record that no importer makes is written into a list `ingest/selected/<list>.json` and made by the step
`{ "name": "<list>", "run": "selected", "stage": "<stage>", "list": "<list>" }`. The shape is in the engine's
`contracts/selected.md`; the slice's own list is `ingest/selected/first.json`. Every row of `src` names a manifest line or a
place in a source that the museum has. **Each record has `id`, `kind`, `label` and `desc`,** as its order gives them: a label and a
sentence that an order writes out are written to the letter. A `source` has also `lic`, `publisher`, `url` and `terms`; its licence is the one that the work's own page or its manifest line prints, and a licence that neither prints is `unknown`: read and cite, copy nothing. **Each record says what binds it to this land:** a `tie` with its source in `x.s.tie`, or a year that gives its age, or an
area, or an edge to a place. A person, an object, a monument, an event, a work, a group, a topic or a route that has none of these gets no page, whatever
text is written for it, and no check says so (the engine's `site/lib/floor.ts`). A stop of a route and an edge to a person do not count. So every order looks that
`dist/<class>/<slug>/index.html` is there for each page that it writes. A page that was opened alone gets its line in `ingest/own-manifest.jsonl` and its
file in `MUSEUM_OWN_RAW`; its host's `robots.txt` is read first. `whc.unesco.org`, `un.org`, `documents.un.org`, `undocs.org`, `dawn.com` and `bbc.co.uk`
are closed to us (`schema/closed-sites.json` names some of them; this list binds beside it). No identifier is typed: it is read from the file that stands beside it.

### The shared subjects

Several museums tell of the same subject. The engine's `registry/subjects.json` gives each one id, and `check:launch` asks this museum for each of these. **The id is written to the
letter, and no order makes a record under another id for the same subject.** `own` stands on a record whose home is another museum, and on no other. Compared with the registry on
26 December 2026: 28 subjects. `python3 -I docs/work-orders/proof.py shared all` compares the records and the registry again.

| `id` | Home | `own` | Order | Where the record is made |
|---|---|---|---|---|
| `event/partition-1947` | `pakistan` |  | P-04 | `ingest/selected/fixed.json`; its page is P-50a's |
| `route/grand-trunk-road` | `pakistan` |  | P-07 | `ingest/selected/routes.json` |
| `route/silk-roads` |  |  | P-07 | `ingest/selected/routes.json` |
| `event/campaign-of-alexander-the-great` |  |  | P-04 | `ingest/selected/fixed.json`; the item Q4200795 is its Indian part alone and keeps its own record |
| `person/alexander-the-great` |  |  | P-04 | `ingest/selected/fixed.json` |
| `state/indus-civilisation` | `pakistan` |  | P-04 | `schema/states.json`, `eras` |
| `state/gandhara` | `pakistan` |  | P-04 | `schema/states.json`, `eras` |
| `state/achaemenid-empire` |  |  | P-04 | `schema/states.json`, `line` |
| `state/kushan-empire` | `pakistan` |  | P-04 | `schema/states.json`, `line` |
| `state/ghaznavids` | `pakistan` |  | P-04 | `schema/states.json`, `line` |
| `state/ghurids` | `pakistan` |  | P-04 | `schema/states.json`, `line` |
| `state/delhi-sultanate` | `pakistan` |  | P-04 | `schema/states.json`, `line` |
| `state/mughal-empire` | `pakistan` |  | P-04 | `schema/states.json`, `line` |
| `state/durrani-empire` | `pakistan` |  | P-04 | `schema/states.json`, `line` |
| `state/british-rule-in-india` |  |  | P-04 | `schema/states.json`, `line` |
| `state/sikh-empire` | `pakistan` |  | P-04 | `schema/states.json`, `others` |
| `state/timurids` |  |  | P-04 | `schema/states.json`, `others` |
| `state/seleucid-empire` | `turkey` | `turkey` | P-04 | `ingest/selected/fixed.json` |
| `state/parthian-empire` | `iraq` | `iraq` | P-04 | `ingest/selected/fixed.json` |
| `state/sasanian-empire` | `iraq` | `iraq` | P-04 | `ingest/selected/fixed.json` |
| `state/umayyad-caliphate` | `syria` | `syria` | P-04 | `ingest/selected/fixed.json` |
| `state/abbasid-caliphate` | `iraq` | `iraq` | P-04 | `ingest/selected/fixed.json` |
| `topic/kharoshthi` | `pakistan` |  | P-31 | `ingest/selected/languages.json` |
| `topic/arabic-script` | `im` | `im` | P-31 | copied by P-03; if it did not come, `ingest/selected/languages.json` |
| `state/safavids` |  |  | none | no tie in our sources |
| `state/ilkhanate` |  |  | none | no tie in our sources |
| `state/jalayirids` |  |  | none | no tie in our sources |
| `topic/hadrami-diaspora` | `yemen` |  | none | no tie in our sources |

**Four subjects have no record: our sources name no tie of theirs to this land** (decided on 27 December 2026). An order that finds a source with a tie writes it as a row into `docs/work-orders/QUESTIONS.md`, and
the record comes back with it. When `check:launch` names one of the four, P-71 tells the session that leads this folder; no order makes the record to please the check.

An empty home means that no museum of the family has it. A new import that finds one of these items keeps the id of this table; the importer takes an item that a record has already as that record.

### Ids that an importer makes

An importer makes the id of its record from the label and the kind of the item, so nobody knows it before the first plan. These ids stand in the orders as a **name for the item beside them,** and no more: the
archaeological sites, for example, can come out as `monument/…` and not as `place/…`.

| Written in the orders | Item |
|---|---|
| `place/chitral` | Q12126543 |
| `place/harappa` | Q185562 |
| `place/islamabad` | Q1362 |
| `place/karachi` | Q8660 |
| `place/mohenjo-daro` | Q5725 |
| `place/multan` | Q185453 |
| `place/nankana-sahib` | Q2353077 |
| `place/peshawar` | Q1113311 |
| `place/quetta` | Q185458 |
| `place/sehwan` | Q3308397 |
| `place/taxila` | Q156093 |
| `monument/badshahi-mosque` | Q330872 |
| `monument/grand-mosque-banbhore` | Q97735100 |
| `monument/samadhi-of-ranjit-singh` | Q3383698 |
| `monument/takht-i-bahi` | Q117623 |
| `person/aurangzeb` | Q485547 |
| `person/mahmud-of-ghazni` | Q189271 |
| `person/mohammad-ali-jinnah` | Q160554 |
| `person/ranjit-singh` | Q332620 |

**P-02 and P-04 make them true.** After its import each runs `python3 -I docs/work-orders/proof.py ids`: it reads the record that carries the number, and prints each id that is another one. The order then writes the
true id in the place of the written one, in every file of `docs/work-orders/` and in `ingest/selected/fixed.json`, in the same pull request. After P-04 every id in an order is an id of a record. Another record that an
importer made is always looked up by its number, never by a guess.

### Nobody can read here who was left out

The engine leaves out whom it must, and nobody can read from this repository who that was. No table, question, report, proof, commit message or pull request holds a **person without a record** beside a name, a number of an item, a label,
a reason or a description. A table of a must-not-miss list has the rows that have a record; all others are **one count,** without a reason. A person never goes into `leave_out` of a settings file: a wish of that kind goes to the
session that leads this folder, by the mailbox and without the name. States, places, monuments and works may be named as missing, with the reason.

### A flag stays

No order takes out a protective flag that `schema/flags.lock.json` holds, `contested` among them. A framed page needs its frame and the line of both readers, and keeps its flag. A flag that looks wrong is a row in
`docs/work-orders/QUESTIONS.md` with the id of the record or the picture; the flag stays until the engine's session has answered. `below-floor` is no protective flag: it goes out when the page comes in.

### A new source

A text may cite only a source that has a record. Look first in `data/source/`: P-01 made 24, and P-08 one for each book of the harvest.

1. When it has none, add a row to `schema/sources.json`, in the shape of P-01, step 7: an id made of the publisher and the short title, `kind`, `label`, `desc`, `lic`, `url`, `publisher`, `terms`. The words in `terms` read as the class in `lic`.
2. `node .engine/bin/museum.ts ingest base --on <today>` makes the record that `cite/verify.py` reads. Then `private:check` (“The mark of the private lists”).
3. **`source/wikipedia-en` is one row for all articles,** and it is there since the slice: the title and the revision stand in the citation, with the address `/wiki/…`. Nobody makes a second one.
4. After `main` is merged in, run `museum ingest base` again: it settles `data/source/`, `ingest/stamps.json` and `ingest/state.json`, which nobody merges by hand.

### Typefaces

| Script | Files that are there, in `site/fonts/` |
|---|---|
| Latin | `merriweather-latin-400-normal.4ab71632be.woff2`, `merriweather-latin-400-italic.b3058ab160.woff2`, `merriweather-latin-700-normal.4b1baa0c9e.woff2`; for ā, ī, ṭ and the like `merriweather-latin-ext-400-normal.5a1da28178.woff2`, `merriweather-latin-ext-400-italic.e77858050f.woff2`, `merriweather-latin-ext-700-normal.efc88d70ad.woff2` |
| Urdu, and Persian or Punjabi in Nastaliq | `noto-nastaliq-urdu-arabic-400-normal.890d632b98.woff2` |
| Arabic, Persian, Sindhi, Pashto, Balochi | `lateef-arabic-400-normal.d6691c8dc7.woff2` |
| Gurmukhi | `noto-sans-gurmukhi-gurmukhi-400-normal.e9a0332173.woff2` |

**No file is there for** Devanagari, Kharoshthi, Brahmi, Sharada and Greek. Until one has come, a page gives such signs in words and in Latin letters, and prints none of them. Nobody downloads a face.
P-31 asks `ground-work` once for these, each with its licence text: Noto Sans Devanagari, Noto Sans Kharoshthi, Noto Sans Brahmi, Noto Sans Sharada, Noto Serif (Greek).

### A text and its citations

- A text stands in `content/en/<class>/<slug>.md` with the head `by`, `written` and, after a correction, `revised`.
  Pattern: `content/en/place/lahore.md` and `content/en/monument/wazir-khan-mosque.md`.
- Every statement has `{cite:<source> <place>}`: a printed page, an item number, or an article with its revision.
  `uv run python .engine/tools/cite/verify.py <the text>` writes `<slug>.cites.json` beside it. A sentence without a source is
  not written.
- **Which source comes first:** a study with an open licence that was read; then a scanned book or gazetteer, by its
  printed page; then the holder's record; then Wikidata; then Wikipedia, at its `/wiki/` address with the revision that was
  read. Two of them where a date or a number differs, each named.
- A book of a colonial author gives facts, measures and dates. Its judgments of peoples are not repeated.
- Marked words lead to notes in `content/notes/<class>/<slug>.json` (pattern: `content/notes/place/lahore.json`). A note
  explains a word. It never holds a fact that the text needs in order to be true.
- The museum's own voice uses none of the words of the engine's `docs/engineering/08-editorial-method.md`, section 5, and no
  adjective of feeling. Short sentences. A child of ten can follow the first paragraph.
- Dates: BCE and CE; from 622 CE the engine sets the Hijri year. No year is taken from the working table of the concept.
- No quotation over 25 words from a work that is not free. No page is translated by machine and printed as a quotation.

### How the accounts are shared out

`docs/work-orders/accounts.md` is made by P-09. It has one row for each record of importance 1 and for the half of the
records of importance 2 with the most language editions of Wikipedia (`floors.cornerstone_accounts` 1 and
`floors.major_accounts` 0.5 of `museum.json`), with the one order that writes its account:

| Record | Order |
|---|---|
| a subject of `docs/engineering/05-editorial-frames.md`, section 2 | the frame's order, P-50a to P-55 |
| `group` of the kinds people, community and faith | P-30a to P-30d; P-53 for a people that these four do not name |
| `topic` of the kinds language and script | P-31 |
| `area`, `place`, `route` | the order of its land, P-20 to P-26 |
| every other record | the order of its age, P-10 to P-19e |

The table has seven columns, and nothing else in its last one:

| Record | Label | Class | Age | Land | Importance | Order |
|---|---|---|---|---|---|---|
| `place/lahore` | Lahore | place | 12 | Punjab | 1 | P-24 |


An **account** is a text of 120 to 300 words with at least three citations from at least two sources. `proof.py accounts <order>` holds each to this, and to its page in `dist/`.

### An age

Every order P-10 to P-19e makes these, for one age. The page is type 8 of `docs/engineering/03-information-architecture.md`,
section 2.8. The slice's age is the pattern: `content/en/period/the-mughals-and-the-rulers-of-sindh.md`.

1. **The years.** Read the row of the age in `schema/periods.json`, as P-01 wrote it. If the records of the first import
   contradict a limit, change the row with its source, and say so in the pull request.
2. **The seal.** One path in `site/data/seals.json`, in a square of 24 units, plain lines, stroke only, copied from no
   object. The order names the sign.
3. **The text of the age,** which never begins with “The era”, because the page sets it after a year, 600 to 900 words by `proof.py words`, at least 10 citations from at least 4 sources (the floors are 300 words
   and 5 citations). In this order: what changed at the beginning; how people lived; who ruled, and where; what was made
   and what remains; what is not known; what came next. It names at least one place in each land that has records of the
   age, in the fixed order of the lands, and says which lands have "nothing recorded yet".
4. **The margin:** 6 to 10 notes on marked words, in `content/notes/period/<slug>.json`.
5. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them.
6. **The names that the page must hold.** Each name of the order has a page. A place, a state, a monument or a work without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason.
   A person or an event without a record gets none: the pull request says one number, and no more (“Nobody can read here who was left out”). Nobody adds a name from memory.
7. **The tension cards** that the order names, in `content/tensions/<slug>.json`, and their place in `cards` of
   `site/data/pages.json`. A card waits until its line stands in `content/reviews/pages.json`.
8. **The lead picture,** at most one: a picture that passed its look, of a place or an object, never under a frame, never
   a person who is never shown. Without one the page is complete.

### A land

Every order P-20 to P-26 makes these, for one land. The pages are types 9, 10 and 11 of
`docs/engineering/03-information-architecture.md`, sections 2.9 to 2.11. The address is `/area/<slug>/` (decision D13). Pattern:
`data/area/schema-00.jsonl` and `content/en/place/lahore.md`.

1. **The text of the land,** 500 to 800 words, at least 8 citations: its rivers and mountains; its towns; its languages;
   its ages in order; its crafts. The seven lands are equals: no land is a centre, an edge, a frontier or a "remote" land.
2. **"In its own tongue":** the name in each language of the land, each with its source, in the order of section 4.1.
3. **The languages of the land,** from a cited source: the census of Pakistan where a page of it can be read, else
   CLEAR Global's table (`hdx`, `clear-pakistan-languages`), with its year.
4. **The margin:** 5 to 8 notes, in `content/notes/area/<slug>.json`; the peoples who live there, from A to Z.
5. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them. A town's account goes age by age, so
   that its row of seals has words behind it.
6. **The page of each age in the land,** `/area/<slug>/<age>/`: data only, and only for an age of which the land has a record. Read each one. A record with a
   wrong age or land is repaired as “A repair of a record” says.
7. **The routes** that cross the land: the sentence of each, when P-07 left it empty.

### Papers of the United Nations

`documents.un.org`, `un.org`, `undocs.org` and `whc.unesco.org` are closed to our programs. No order opens them, and **no order waits for a paper of the UN.** The founder
saves such papers by hand, from a list that the ground work keeps.

1. Name each paper by its document number, for example S/RES/47 (1948), or by its title and year when no source gives the number, and ask for it (“Ask the ground work”).
2. Write the page without it. The page tells what the other sources say, and leaves out each sentence that only the paper carries.
3. The closing part of the page names the gap: “The museum has not read <title or number, year> yet.”
4. A finding of the UN may stand on the page through another open source that prints it. The page then names both: the document by its number, and the source in which it was read.
   The resolutions of the Security Council are read so, on English Wikisource.
5. When a paper has come, P-80, step 7, opens the page again.

### Second readers

An order that asks for one second reader takes one agent that had no part in the work, and when it can be another model than the writer's. The name is a model and a role:
`Claude Sonnet 5.6, reader A`. A name without a role is refused, because the engine takes it for the writer's.

### A framed page

The orders P-30a to P-30d and P-50a to P-55 make pages of type 20 (`docs/engineering/03-information-architecture.md`, section
2.20). The pattern, for its form and not for its lengths, is `content/en/monument/shrine-of-data-ganj-bakhsh.md`, its frame in `schema/perspectives.json`, its card
`content/tensions/the-year-ali-al-hujwiri-died.json` and its two lines in `content/reviews/pages.json`.

1. **Write the frame** into `frames` of `schema/perspectives.json`, as the order writes it out: `frame`; `kind`; `order` only for the kinds A (`modern`)
   and E (`ancient`, or `islamic` for the row of 711); `labels`: only the accounts that the page has, because the check
   asks for each label of the frame, in the order of the row; `left_to_others`, never empty; `way_out`, a page without a frame. An account without a source: step 4. Add each label that is new to `labels` of the file; only labels of
   `docs/engineering/05-editorial-frames.md`, section 1. **In the same commit give the record its frame.** A record by hand has
   `x.frame` in its row in `ingest/selected/`, equal to `frame`. A record that an importer made gets it from `ingest/frames.json`, a list `{ "<id>": "<frame>" }`: the ingest puts it on the record, and gives the record the
   flag `below-floor` until both readers' line stands. Then import: `check frames` fails when the frame and the record do not agree.
2. **The agreed core:** 300 to 600 words of dated facts and counted figures, each figure with who counted it and when,
   and the range where counts differ. Its last paragraph says how the subject is remembered.
3. **The accounts,** each from a source that “Whose own account it is” allows, each under `:: view <label>`, 100 to 200 words each. That no account is more than one and a half times as long as another is an aim and no gate: an account
   is shorter when its sources say no more, and the page then says so. Each has its own `{cite:…}`, from a source **of its holder**: a published statement of that state with its
   date, or a publication of that community.
4. **When an account has no source.** The order says for each label of each page if it is **needed** or **wished**, and names its document.
   - **Needed** are three: the academic view; the official position of the state whose act or claim the page tells; the own account of each people that the page names as one that suffered. On a page of a tradition the tradition itself takes the place of that people. A finding is needed only when it is the only source of the core.
   - **Wished** is every other label: a third state, a second community, a holder, a neighbour. Without a source its label is not in the frame of the page, and the closing part says in one sentence whose account the museum has not read. That is no gap, and it never makes a page wait.
   - **One needed account may lack a source.** Its label stays in `labels`, and under it stands one sentence without a source, which begins exactly “The museum has found no published text of”, for example “The museum has found no published text of the Sindhi account.” The readers answer `gap-stated`. The page does not wait: the check `frames` lets this sentence pass once on a page, and two fail. A missing account is never filled from another's words.
   - **The page waits** with two such gaps, with fewer than two accounts that have a source, or when the own account is missing on the page of a community (kind D). First the search of the order's first step is made, for real, after that of P-09a.
   - **The academic account never rests on a book in copyright alone.** The first document that it cites is one that anyone can open.
   - **A page that waits leaves nothing half done.** Its record keeps `below-floor` and `contested`. No row of `frames`, no text, no `x.frame`, no `x.tensions`, no row in `ingest/frames.json` and no card of it are committed. One row in `docs/work-orders/QUESTIONS.md` holds its id with the class (`topic/<slug>`) and names the source that is wanted: `proof.py` reads that id and passes over the text. The other pages of the order are merged without it.
   - **An official position has a dated paper** that speaks for the state: a ministry, a head of state or government, a law, a speech in parliament, with its day and address. “Official statements” is no source.
   - A finding of the United Nations whose paper was not read is no such gap: its label is not put into `labels`, and the closing part names the paper (“Papers of the United Nations”).
5. **The words that people use:** each word that the row leaves to others, with who uses it and a source.
6. **A doubt that a cited source states** about the page's central fact is told in the core and attributed.
7. **A source is read to its outcome.** A judgment is cited with its appeal, a claim with its answer, a count with its
   correction. The writer notes the last page that was read.
8. "The museum has read", never "the page has read". Wikipedia is cited at its `/wiki/` address with the revision.
9. **The way out:** one line to a calmer page, the one that the order names.
10. **Two fresh readers,** neither the writer nor the corrector, read the text that
    `node .engine/tools/check/second-reader.ts <id>` prints, and open its sources. They answer the five questions of the
    engine's `docs/engineering/08-editorial-method.md`, section 9. When both give the same answers, the line goes into
    `content/reviews/pages.json`. A change of one word makes the line stale: read again.
    **The names have a role:** `by: Claude Opus 5.6` in the head of the text for the writer; `"reader": "Claude Opus 5.6, reader A"` and, in `second`,
    `"reader": "Claude Sonnet 5.6, reader B"`. They are two agents that had no part in the text, and when it can be two different models.
11. **The build makes the page only when the line stands** and holds for the present words. Before that `dist/` has no page, and that is right. With the line, in the same commit: take `below-floor` out of the record's `flags` (`contested` stays)
    and import. Then `npm run build`, `node .engine/bin/museum.ts addresses:lock`, and commit `site/addresses.lock`.
12. A page of the kinds A, B or C is quiet: the text card, no seal, no colour, no movement, no picture as decoration. A page of
    the kinds D to G has the same blocks in the museum's usual frame.

13. **The five tests.** The first framed pages of four museums were stopped at their first reading, each time by one of these. The reader answers all five for each page, one row each in
    `docs/work-orders/proof/<id>-five.md`; the order gives an example of its own.
    - **Test 1:** a scholar is told to the end of the argument, the main reason first and then the others, never only the part that suits the page.
    - **Test 2:** a law, a treaty or a date is tied to the event only by a source that ties them.
    - **Test 3:** every holder and every party that the cited sources name stands on the page or in its list of gaps.
    - **Test 4:** a card, and a sentence, gives the weight that its source gives. Two names against two is a claim about weight.
    - **Test 5:** a scholar or a speaker who is known only through another book is given as such.
14. **From the readers of other framed pages:**
    - What a historian reports of a chronicle stands under the academic label. The account of a community stands only on that community's own published words.
    - One historian is no consensus: with one, the label is `Academic debate`, or the sentence names the historian in the core.
    - The person who gave an order, the deed itself, and those who survived are named when a source names them.
    - A day that only a statement of Wikidata without a reference gives is no fact.
    - A card needs a source that shows the disagreement.
15. The slice's page shows the form. Its accounts have 68, 85 and 181 words, so it is no measure of length: `proof.py views` is.
    It fails on an account over 200 words, on one without a citation, and on fewer than two accounts; it warns of a short one and of a ratio over 1.5.

### Whose own account it is

A text is a community's own account when its author or its publisher **belongs to the community.** The first sentence names that author or publisher, and the year. It is also one when a scholar prints it: then the scholar is named too, and only the
printed words count, never the scholar's. A colonial officer, a traveller or a novelist from outside is never its voice. Each order says yes or no for every source that it lists; a source that it does not name there is a no.
For a source that an order finds later the writer answers the question in the pull request, with the page that shows who wrote it.

### The shape of a card

A card is `content/tensions/<slug>.json`. `agreed` and `open` are plain texts, not lists. Each reading has these three keys and no other: `label`, `says`, `sources`, the last a list of ids. The slice's card, whole:

```json
{
 "by": "Claude Fable 5.2",
 "written": "2026-12-26",
 "question": "In which year did Ali al-Hujwiri die?",
 "agreed": "He wrote the Kashf al-Mahjub in the later years of his life, in part at Lahore, and people visit the shrine at Lahore as his tomb.",
 "open": "The dates that are given for his death differ. The museum has read one scholar on them, Reynold Nicholson, who wrote in 1911; both readings below rest on his preface.",
 "readings": [
  {
   "label": "Academic debate",
   "says": "Reynold Nicholson wrote in 1911 that the date of his death is given as 456 or 464 of the Hijra, which he sets beside 1063 to 1064 and 1071 to 1072 of the common era. He does not say which books give these two dates. In a note he adds that Azad gives 465 in the Ma'athir al-Kiram.",
   "sources": [
    "source/nicholson-kashf-al-mahjub-1911"
   ]
  },
  {
   "label": "Academic debate",
   "says": "Nicholson himself judged it likely that al-Hujwiri outlived al-Qushayri, who died in 465, and proposed a year between 465 and 469 of the Hijra. He calls this his conjecture.",
   "sources": [
    "source/nicholson-kashf-al-mahjub-1911"
   ]
  }
 ]
}
```

The checks that read a card are `frames` and `second-reader`; there is no check with the name of the cards.

### The readings of a tension card

**The readings stand in the order of the accounts on the framed page of the same subject,** although the check of a card asks for no order. Each stands under a label of the closed list. What section 5 of the frames
calls “the text of the speech”, “the early chronicles”, “the Persian chronicles of Lahore”, “the agreement on the division of 1947” or
“Holder's statement” is no label: it stands in `agreed`, attributed and dated. A count stands under the label of who counted. A
proposed reading of the Indus signs stands under `Academic debate`.

### The Kashmir note

Every page of Gilgit-Baltistan and of Azad Jammu and Kashmir, every record in them, and every map carries "The final status of
Jammu and Kashmir has not been agreed". The two lands are "the part of Jammu and Kashmir that Pakistan administers". No other
word for the status stands in the museum's voice.

### Stop and ask, in every order

Stop the order, write one row into `docs/work-orders/QUESTIONS.md`, and take the next order that does not depend on it, when:

- a subject of the frames fits no kind of `docs/engineering/05-editorial-frames.md`, or a page needs a label that section 1 lacks;
- a class of record, a kind or a predicate is needed that the schema does not have;
- a check fails and seems wrong: write the file, the line and the check's own words, and for the hard block the number of
  the entry, never the name;
- a row of `schema/sources.json` whose words in `terms` do not read as the class in `lic`: `check schema` says so, and the licence must be the true one of that source;
- the licence of a source is unclear: "CC BY-IGO" without a version, "public domain" without a reason, or an uploader's mark
  on a book that is not old.

### The proof of a content order

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check` | passes |
| `npm run build`, then `npm run check:built` | both pass |
| `npm run check:browser` | passes |
| `node .engine/bin/museum.ts check:launch --list` | names no page, card or account of this order |
| `node .engine/bin/museum.ts check safety` | no hit |
| `uv run python .engine/tools/cite/verify.py --check` | exit code 0 |

### Hand back, in every order

The pull request in `amado2k5/pakistan-museum` from the branch `wo/<id>-<short-name>`: the state of the harvest and the day;
the numbers of "Done when", each copied from a command; what the second reader found and what was repaired; what is "Not in
the import"; the request that was sent to `ground-work`. In the same pull request, the order's line in
`docs/work-orders/STATE.md`: state, pull request, and the numbers in one line.
