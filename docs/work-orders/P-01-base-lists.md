# P-01 · The base lists

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | the thin slice (merged as pull request 12) |
| May run beside | nothing: every other order of this folder waits for it |
| Model | Sonnet |
| Size | 15 ages, 7 lands, 15 holders, 24 sources; 25 files of the slice (counted with `wc -l ingest/own-manifest.jsonl`). |
| Second reader | no |

## Goal

The museum has its fifteen ages with their years, its seven lands, its holders and its first sources, each row with a source. Every later order files its records under these lists, so a visitor finds the same ages and lands on every page.

## Read

- `docs/engineering/01-concept.md`, sections 4 and 5: the names of the ages and the fixed order of the lands. Its years are working spans; no page takes a year from them.
- `docs/engineering/03-information-architecture.md`, sections 1.1, 2.3 and 4.3; `docs/engineering/decisions.md`, D13: a land stands at `/area/<slug>/`.
- `schema/periods.json`, `schema/areas.json`, `schema/admin.json`, `schema/holders.json`, `schema/sources.json`: the slice's rows, which stay.
- “The engine”, “Work folders” and “Count the harvest” of this folder's README. This order needs no engine order: it runs on the engine at `c1f91ff3eb4f75beae6f6f3efa9245ed80e1334e` or later on `main`.
- The engine's `tools/ingest/lib/chronology.ts` (the shape of `schema/periods.json`), `tools/ingest/base.ts`, `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the code that reads the files of this order.

## Inputs

- Record classes made by the step `base`: `period`, `area`, `holder`, `source`.
- Example of a period, `schema/periods.json`: `{"n":1,"id":"period/the-mughals-and-the-rulers-of-sindh","label":"The Mughals, and the rulers of Sindh","start":1526,"end":1747,"src":{"start":{"wikidata":"Q33296","label":"Mughal Empire","note":"Wikidata gives 1526 as the year in which it began."}, …}}`.
- Example of a holder, `schema/holders.json`: `{"id":"holder/cleveland-museum-of-art","label":"The Cleveland Museum of Art","short":"Cleveland Museum of Art","city":"Cleveland","country":"United States","url":"https://www.clevelandart.org/","source":"source/cleveland-museum-of-art"}`.
- Example of a source, `schema/sources.json`: `{"id":"source/wikidata","kind":"dataset","label":"Wikidata","lic":"cc0","url":"https://www.wikidata.org/","publisher":"Wikimedia Foundation","terms":"CC0 1.0", …}`.
- Not to be touched: `data/` by hand (the step `base` writes it), `ingest/selected/first.json`, the harvest.

## Steps

1. Branch `wo/P-01-base-lists` from `main`. Get the engine as “The engine” of the README says.
2. The 25 files that `ingest/own-manifest.jsonl` names are saved in `/Volumes/country-build/work/pakistan/own/`. Check them, and fetch nothing: each `local_path` is there and its `sha256` is that of the manifest (on 26 December 2026: 25 of 25). A file that is missing or differs is a question, not a new fetch.
3. **Write the fifteen rows of `chapters`** in `schema/periods.json`, `n` 1 to 15, letter by letter as they stand here. Every year, line and note is final; nothing is added from memory. Each was read on 26 December 2026 in the source that its `note` names. The step `base` prints the note behind the sentence “The first year of the chapter is taken from …”. An age without an end has `"end":null`: a missing `end` gives the record an end without a year.

   ```json
   {"n":1,"id":"period/the-first-people","label":"The first people","long":"The age in which people lived in this land by hunting and gathering, and made their tools of stone.","start":-1900000,"end":-5200,"deep":true,"shown_start":"the first people","src":{"start":{"wikidata":"Q3938071","label":"Riwat","note":"The article “Riwat” of the English Wikipedia (revision 1391564118) says that the stone tools found there are claimed to be 1.9 million years old, and that this is disputed because they were not found where they were first left."},"end":{"wikidata":"Q242148","label":"Mehrgarh","note":"The next age begins with its cemetery."}}}
   {"n":2,"id":"period/the-first-farmers","label":"The first farmers","long":"The age in which people at Mehrgarh, and later in many villages, grew barley and wheat, kept cattle and goats, and began to make pots.","start":-5200,"end":-2600,"src":{"start":{"wikidata":"Q242148","label":"Mehrgarh","note":"The article “Mehrgarh” of the English Wikipedia (revision 1391548088) says that its cemetery started between 5200 and 4900 BCE, after a study of 2025 (doi 10.1038/s41598-025-92621-5). Older books give about 7000 BCE."},"end":{"wikidata":"Q42534","label":"Indus Valley Civilization","note":"The years are those of the cities. Green 2022 (doi 10.3389/fpos.2022.823071) gives about 2600 to 1900 BC for them; Wikidata gives 3000 to 1800 BCE for the whole civilisation."}}}
   {"n":3,"id":"period/the-indus-cities","label":"The Indus cities","long":"The age in which cities such as Mohenjo-daro and Harappa stood on the Indus and its rivers, with planned streets, drains, and seals whose signs nobody can read yet.","start":-2600,"end":-1900,"src":{"start":{"wikidata":"Q42534","label":"Indus Valley Civilization","note":"The years are those of the cities. Green 2022 (doi 10.3389/fpos.2022.823071) gives about 2600 to 1900 BC for them; Wikidata gives 3000 to 1800 BCE for the whole civilisation."},"end":{"wikidata":"Q42534","label":"Indus Valley Civilization","note":"The years are those of the cities. Green 2022 (doi 10.3389/fpos.2022.823071) gives about 2600 to 1900 BC for them; Wikidata gives 3000 to 1800 BCE for the whole civilisation."}}}
   {"n":4,"id":"period/after-the-cities","label":"After the cities","long":"The age in which most of the cities were left, and people lived in villages and smaller towns, in Sindh, in the Punjab and in Swat.","start":-1900,"end":-518,"src":{"start":{"wikidata":"Q42534","label":"Indus Valley Civilization","note":"The years are those of the cities. Green 2022 (doi 10.3389/fpos.2022.823071) gives about 2600 to 1900 BC for them; Wikidata gives 3000 to 1800 BCE for the whole civilisation."},"end":{"wikidata":"Q16001607","label":"Achaemenid conquest of the Indus Valley","note":"Wikidata gives about 535 BCE. The article of the same name of the English Wikipedia (revision 1393168132) says that the first secure inscription gives a date before or around 518 BCE; that year is taken."}}}
   {"n":5,"id":"period/persian-provinces-and-alexander","label":"Persian provinces, and Alexander","long":"The age in which the Persian kings named Gandhara and the Indus valley among their provinces, and in which Alexander of Macedon marched down the Indus.","start":-518,"end":-305,"src":{"start":{"wikidata":"Q16001607","label":"Achaemenid conquest of the Indus Valley","note":"Wikidata gives about 535 BCE. The article of the same name of the English Wikipedia (revision 1393168132) says that the first secure inscription gives a date before or around 518 BCE; that year is taken."},"end":{"wikidata":"Q7447941","label":"Seleucid–Mauryan War","note":"Wikidata gives 305 to 303 BCE. The museum takes the first of the two years."}}}
   {"n":6,"id":"period/mauryas-indo-greeks-scythians-and-parthians","label":"Mauryas, Indo-Greeks, Scythians and Parthians","long":"The age in which Maurya, Greek, Scythian and Parthian kings ruled parts of this land one after another, and the edicts of Ashoka were cut into its rocks.","start":-305,"end":50,"src":{"start":{"wikidata":"Q7447941","label":"Seleucid–Mauryan War","note":"Wikidata gives 305 to 303 BCE. The museum takes the first of the two years."},"end":{"wikidata":"Q25979","label":"Kushan Empire","note":"Cribb and Bracey 2025, volume 1 (https://zenodo.org/records/17184078), Table 1.2, page 12, gives about 50 to 90 for Kujula Kadphises, the first king; Wikidata gives 30 for the empire."}}}
   {"n":7,"id":"period/the-kushans-and-gandhara","label":"The Kushans and Gandhara","long":"The age in which the Kushan kings ruled the north and the Indus valley, and the workshops of Gandhara made Buddhist sculpture in stone.","start":50,"end":352,"src":{"start":{"wikidata":"Q25979","label":"Kushan Empire","note":"Cribb and Bracey 2025, volume 1 (https://zenodo.org/records/17184078), Table 1.2, page 12, gives about 50 to 90 for Kujula Kadphises, the first king, and about 342 to 352 for Kipunadha, the last; Wikidata gives 30 to 375 for the empire."},"end":{"wikidata":"Q25979","label":"Kushan Empire","note":"Cribb and Bracey 2025, volume 1 (https://zenodo.org/records/17184078), Table 1.2, page 12, gives about 50 to 90 for Kujula Kadphises, the first king, and about 342 to 352 for Kipunadha, the last; Wikidata gives 30 to 375 for the empire."}}}
   {"n":8,"id":"period/huns-shahis-and-the-kings-of-sindh","label":"Huns, Shahis, and the kings of Sindh","long":"The age in which Kidarite and other Hun kings and then the Shahis ruled in the north, and the kings of Aror ruled in Sindh.","start":352,"end":711,"src":{"start":{"wikidata":"Q25979","label":"Kushan Empire","note":"Cribb and Bracey 2025, volume 1 (https://zenodo.org/records/17184078), Table 1.2, page 12, gives about 342 to 352 for Kipunadha, the last Kushan king, and about 355 to 385 for the Kidarite king Kidara."},"end":{"wikidata":"Q112182472","label":"Umayyad conquest of Sindh","note":"Wikidata gives 711 to 713. The article “Arab conquest of Sindh” of the English Wikipedia (revision 1393242000) puts the campaign between 711 and 713; 711, the year in which it began, divides the ages. The battle in which Dahir of Aror died, in 712, lies in the later age."}}}
   {"n":9,"id":"period/arab-sindh-and-multan","label":"Arab Sindh and Multan","long":"The age in which Arab governors, and then the rulers of Mansura and of Multan, held Sindh and the south of the Punjab.","start":711,"end":1026,"src":{"start":{"wikidata":"Q112182472","label":"Umayyad conquest of Sindh","note":"Wikidata gives 711 to 713. The article “Arab conquest of Sindh” of the English Wikipedia (revision 1393242000) puts the campaign between 711 and 713; 711, the year in which it began, divides the ages. The battle in which Dahir of Aror died, in 712, lies in the later age."},"end":{"wikidata":"Q5636647","label":"Habbari dynasty","note":"The article “Habbari dynasty” of the English Wikipedia (revision 1363822717) says that the dynasty ruled until Mahmud of Ghazni defeated it in 1026; elsewhere it gives 1024 or 1025."}}}
   {"n":10,"id":"period/ghaznavids-and-ghurids","label":"Ghaznavids and Ghurids","long":"The age in which the Ghaznavid sultans, and after them the Ghurids, ruled from Peshawar to Lahore.","start":1001,"end":1206,"src":{"start":{"wikidata":"Q4872019","label":"Battle of Peshawar","note":"The battle was fought on 27 November 1001. The age begins before the one before it ends: until 1026 the north and Sindh had different rulers."},"end":{"wikidata":"Q1647182","label":"Muhammad of Ghor","note":"He died on 15 March 1206."}}}
   {"n":11,"id":"period/the-sultanates","label":"The sultanates","long":"The age in which the sultans of Delhi, and the Soomra, Samma and Langah rulers, held different parts of this land.","start":1206,"end":1526,"src":{"start":{"wikidata":"Q311151","label":"Qutb-ud-din Aibak","note":"He was sultan from 25 June 1206."},"end":{"wikidata":"Q11709","label":"Lodi dynasty","note":"Wikidata gives 1526 as its last year."}}}
   … the slice's row of `period/the-mughals-and-the-rulers-of-sindh`, unchanged but for `"n":12` …
   {"n":13,"id":"period/durranis-sikhs-and-the-khans-of-kalat","label":"Durranis, Sikhs and the khans of Kalat","long":"The age in which the Durrani kings, the Sikh kingdom of Lahore, the Kalhora and Talpur rulers of Sindh and the khans of Kalat each held a part of this land.","start":1747,"end":1849,"src":{"start":{"wikidata":"Q467627","label":"Durrani Empire","note":"Wikidata gives 1747 as the year in which it began."},"end":{"wikidata":"Q243590","label":"Second Anglo-Sikh war","note":"Wikidata gives 30 March 1849 as its last day."}}}
   {"n":14,"id":"period/british-rule","label":"British rule","long":"The age in which Britain ruled most of this land, from the battle of Miani in 1843 to the independence of 1947.","start":1843,"end":1947,"src":{"start":{"wikidata":"Q3246392","label":"Battle of Miani","note":"The battle was fought on 17 February 1843. The age begins before the one before it ends: until 1849 Sindh and the Punjab had different rulers."},"end":{"wikidata":"Q843","label":"Pakistan","note":"Pakistan became independent on 14 August 1947, under the Indian Independence Act 1947 (legislation.gov.uk)."}}}
   {"n":15,"id":"period/pakistan","label":"Pakistan","long":"The age of the state of Pakistan, from 14 August 1947 to the present.","start":1947,"end":null,"src":{"start":{"wikidata":"Q843","label":"Pakistan","note":"Pakistan became independent on 14 August 1947, under the Indian Independence Act 1947 (legislation.gov.uk)."}}}
   ```

4. **The other keys of the file,** also final:
   - `first_sure_year` 711. From this year on the limits of the ages are known to the year; the limits before it are conventions of archaeology and of coins, and print with “c.”. Its source is that of the limit 711.
   - `first_dated_year` -326. The first event of this land that ancient writers date to the year is the battle of the Hydaspes, Q213074: the article “Battle of the Hydaspes” of the English Wikipedia gives May 326 BCE. A bare year before it prints with “c.”.
   - `first_days` {"1206":[6,25],"1849":[3,30],"1947":[8,14]}: the days of the notes above.
   - `about`: say in it what these three keys mean here and from which source each comes; that the cut into ages is the museum's own; that 1001 to 1026 and 1843 to 1849 lie in two ages, and that a record with such a year alone goes to the shorter age (`chapterForYear`): 1001 to 1025 to age 10, 1843 to 1848 to age 13.
   - `words`:

   ```json
   [["pala?eolithic","period/the-first-people"],["neolithic","period/the-first-farmers"],["(?<!late )(?<!post-)harappan","period/the-indus-cities"],["late harappan|cemetery h|gandhara grave","period/after-the-cities"],["achaemenid","period/persian-provinces-and-alexander"],["maurya|indo-greek|indo-scythian|indo-parthian","period/mauryas-indo-greeks-scythians-and-parthians"],["kushan","period/the-kushans-and-gandhara"],["kidarite|alchon|hephthalite","period/huns-shahis-and-the-kings-of-sindh"],["habbari","period/arab-sindh-and-multan"],["ghaznavid|ghurid","period/ghaznavids-and-ghurids"],["delhi sultanate|sultanate period","period/the-sultanates"],["mughal","period/the-mughals-and-the-rulers-of-sindh"],["durrani|sikh empire|talpur","period/durranis-sikhs-and-the-khans-of-kalat"],["british raj|british india|colonial period","period/british-rule"],["dominion of pakistan|pakistan period","period/pakistan"],["gandh[aā]ra(?! grave)","period/the-kushans-and-gandhara","period/huns-shahis-and-the-kings-of-sindh"]]
   ```

   The last row names two ages, so the date of a thing chooses between them.
5. `schema/areas.json` and `schema/admin.json` stay as they are. Read them against the concept, section 5: seven lands, in the order Gilgit-Baltistan, Azad Jammu and Kashmir, Khyber Pakhtunkhwa, Islamabad, Punjab, Balochistan, Sindh. The outlines wait for the ground work (step 9).
6. `schema/holders.json`: these fifteen rows, and no other. The ids of the first nine are those of the engine's `contracts/objects.md`, section 5: the importer of P-05 stops when one is missing or differs. `url` is read from the item of Wikidata (P856, “official website”); Cleveland keeps its row, with the new `source`.

   | `id` | `label` | `city`, `country` | `wikidata` | `source` |
   |---|---|---|---|---|
   | `holder/metropolitan-museum-of-art` | The Metropolitan Museum of Art | New York, United States | Q160236 | `source/met` |
   | `holder/walters-art-museum` | The Walters Art Museum | Baltimore, United States | Q210081 | `source/walters` |
   | `holder/cleveland-museum-of-art` | The Cleveland Museum of Art | Cleveland, United States | Q657415 | `source/cleveland` |
   | `holder/art-institute-of-chicago` | Art Institute of Chicago | Chicago, United States | Q239303 | `source/aic` |
   | `holder/minneapolis-institute-of-art` | Minneapolis Institute of Art | Minneapolis, United States | Q1700481 | `source/mia` |
   | `holder/cooper-hewitt` | Cooper Hewitt, Smithsonian Design Museum | New York, United States | Q1129820 | `source/smithsonian` |
   | `holder/smithsonian-american-art-museum` | Smithsonian American Art Museum | Washington, United States | Q1192305 | `source/smithsonian` |
   | `holder/national-museum-of-asian-art` | National Museum of Asian Art | Washington, United States | Q105749808 | `source/smithsonian` |
   | `holder/wellcome-collection` | Wellcome Collection | London, United Kingdom | Q7981191 | `source/wellcome` |
   | `holder/national-museum-of-pakistan` | National Museum of Pakistan | Karachi, Pakistan | Q1967486 | `source/wikidata` |
   | `holder/lahore-museum` | Lahore Museum | Lahore, Pakistan | Q1640876 | `source/wikidata` |
   | `holder/peshawar-museum` | Peshawar Museum | Peshawar, Pakistan | Q1416493 | `source/wikidata` |
   | `holder/taxila-museum` | Taxila Museum | Taxila, Pakistan | Q7689656 | `source/wikidata` |
   | `holder/swat-museum` | Swat Museum | Saidu Sharif, Pakistan | Q25112785 | `source/wikidata` |
   | `holder/national-museum-new-delhi` | National Museum | New Delhi, India | Q1356138 | `source/wikidata` |

   The Penn Museum (`holder/penn-museum`) and the Rijksmuseum (`holder/rijksmuseum`) get a row on the day on which an order switches them on (P-80).
7. `schema/sources.json`: 24 rows. Each new row has the licence words as the holder's own page prints them (`terms`), read on that page after its robots file.
   - The slice's six stay. **`source/cleveland-museum-of-art` becomes `source/cleveland`,** the id of the contract; the museum has one id for one source. Change it in `schema/sources.json`, `schema/holders.json`, line 19 of `ingest/own-manifest.jsonl` (`source`), `ingest/selected/first.json`, and `content/en/story/a-walk-through-mughal-lahore.md` (`{cite:cleveland 2013.324}`); rename `ingest/ledger/cleveland-museum-of-art.jsonl` to `cleveland.jsonl`; let `uv run python .engine/tools/cite/verify.py content/en/story/a-walk-through-mughal-lahore.md` write the `.cites.json` again. `data/` follows by the import. The holder keeps its id, `holder/cleveland-museum-of-art`. **`main` has published the old address,** so make the file `schema/former.json`: `{"about":"Former addresses of this museum, and the record that took the place of each.","former":{"source/cleveland-museum-of-art":"source/cleveland"},"gone":{}}`. Without this row the check `addresses` says that the address leads nowhere.
   - Collections: `source/met`, `source/walters`, `source/aic`, `source/mia`, `source/smithsonian`, `source/wellcome`.
   - Places and pictures: `source/pleiades`, `source/al-thurayya`, `source/wikimedia-commons`, `source/nasa`.
   - The map: `source/copernicus-dem`, `source/esa-worldcover`, `source/openstreetmap`, `source/natural-earth`, `source/geoboundaries`, with the credits of the engine's `contracts/maps.md`, section 3.
   - Others: `source/hdx`, `source/zenodo`, `source/legislation-gov-uk`.
   Books and articles get their records from P-08.
8. **Write the two lists that the importers read, in the shape of the code.**
   - `schema/states.json`: `about` and five empty lists, `line`, `dynasties`, `eras`, `others`, `out`. P-04 fills them.
   - `schema/caution.json`: this file leaves people **out**; it flags nobody. Three patterns are needed, because a missing one matches everybody. This museum leaves nobody out by a word, so each is a pattern that matches nothing: `{"about":"This museum leaves no person and no event out by the words of a description. “(?!)” matches nothing. Who is left out by name stands in leave_out of ingest/wikidata.json.","keep":[],"person_desc":"(?!)","person_occupation":"(?!)","event_desc":"(?!)"}`.
   - **One sentence for names without a page.** Add `"page.unwritten": "Its page is not written yet."` to `site/strings/en.json`, and print it in `rowItem` of `site/templates/parts.ts`: a row of the class `group` that has no `url` ends with this sentence, in the class `meta`. So the list of communities on `/person/` and the list `/names/group/` both print it. P-30a to P-30d and P-53 only check it. No community has a record yet: prove it with a made-up row in the museum's test, or look at it once in a build with one made-up `group` that is taken out again.
9. Send one message to `ground-work` with these requests: `manifests/harvest_manifest-index.jsonl` for the files of `index/` (the importers `places` and `wikidata` stop without it); an outline of the seven units under a licence that the engine opens (geoBoundaries' first level says “public domain” without a reason, and its second and third levels speak of the licence of the metadata alone); the rows for Pleiades, Natural Earth, Copernicus and ESA WorldCover; the extract of OpenStreetMap.
10. **Two repairs of the slice, through the import and never by hand in `data/`.** (a) Lahore Fort has importance 1 in `ingest/selected/first.json` and 2 in `data/monument/selected-first-00.jsonl`. The cause: the engine gives the first rank among persons, events and monuments only to the slugs of `schema/first-rank.json` (`tools/ingest/lib/rank.ts`), and the museum has no such file. Write it with `about`, `person` [], `event` [] and `monument` ["lahore-fort"]; the import of step 11 then writes 1. The check `media` asks of a record of the first rank a picture or a reason: write `schema/picture-links.json` with `about`, `not` [], `lead` [], `add` [] and, under `none`, `monument/lahore-fort` with `why` “No picture is imported yet; order P-06 brings the pictures.” (b) The note in `data/area/schema-00.jsonl` says that an area is “a natural and historical region, not an administrative one”, which is false here. The sentence stands in the engine, `tools/ingest/base.ts`, for every museum. Look whether your engine still has it; if so, open an issue in `amado2k5/museum-engine` that asks for the note from the museum's `schema/areas.json`, and write a row for `engine` into `docs/work-orders/QUESTIONS.md`.
11. Run the step `base`: `node .engine/bin/museum.ts ingest --plan`, then `node .engine/bin/museum.ts ingest --on <today>`. Then `npm run check`, `npm run build`, `node .engine/bin/museum.ts addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year is written without its source in `src`. The step `base` writes “c.” for each limit before `first_sure_year`.
- The label of an age is that of the concept, letter by letter.
- The seal of each age, its text and its records belong to P-10 to P-19e. Until then an age page says “nothing recorded yet”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source that you open states another year than the `note` that names it: write both into the question, and leave the year of this order;
- the engine cannot be fetched (README, “The engine”).

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py base` | 15 ages in order, the last without an end, each touching the next but for the overlaps 9/10 and 13/14; 15 holders and 24 sources, and the `source` of each holder has its row; five empty lists in `schema/states.json`; three patterns that match nothing; 25 of 25 own files |
| `wc -l data/period/schema-00.jsonl data/area/schema-00.jsonl data/holder/schema-00.jsonl data/source/schema-00.jsonl` | 15, 7, 15 and 24 lines |
| `grep -rl -e source/cleveland-museum-of-art -e cite:cleveland-museum-of-art schema ingest content data` | `schema/former.json` and nothing else |
| `node .engine/bin/museum.ts check addresses` | passes |
| `grep -c 'Its page is not written yet' site/strings/en.json` and `grep -c page.unwritten site/templates/parts.ts` | 1 and 1 |
| `grep -c '"imp":1' data/monument/selected-first-00.jsonl` | 1: Lahore Fort |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `grep -o 'href="/age/[a-z-]*/"' dist/age/index.html` piped to `sort -u` and `wc -l` | 15 |

## Hand back

“Hand back, in every order” of this folder's README. Also: the text of the message of step 9.
