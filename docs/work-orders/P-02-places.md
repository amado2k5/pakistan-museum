# P-02 · Places: the gazetteer

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-01; E-01; E-09 (its tool `tools/maps/build-geo.py`, for the outline); the manifest lines for `index/` (asked by P-01, step 9) |
| May run beside | P-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026: 116,490 items in `index/wikidata/compact.jsonl.gz` (`index/wikidata/compact-summary.json`), 72,727 of them with a position; about 71,000 lie inside the outline of the seven units, and most of them are schools, streams, peaks and villages. The number of records is estimated: 4,000 to 12,000, from the four countries of `contracts/places.md`, section 8 |
| Second reader | no |

## Goal

The museum has the towns, villages, rivers, mountains and ancient sites of Pakistan, each with its position, its unit, its land and its names in its own scripts. A visitor who types the name of a home town finds it.

## Read

- The engine's `contracts/places.md`, whole: rules, settings (section 8), report (section 9).
- `docs/engineering/03-information-architecture.md`, sections 2.9, 2.11, 4.1 and 4.4; `docs/engineering/01-concept.md`, section 6: the languages of the names.
- “Read the state first”, “Run an import” and “The Kashmir note” of this folder's README.
- `/Volumes/LaCie/pakistan-museum-raw/sources-raw/decisions.md`: the ground work's decisions on names that are no place in Pakistan alone.

## Inputs

- Manifest source `wikidata`: 229 paths `entities` and 5 `entities-extra`, all `cc0`; `hdx`: `cod-ab-pak` (`cc-by`; “CC BY-IGO” without a version is a link only, see E25), `hotosm-populated-places` (`odbl`).
- The check list `index/must-not-miss/places-top-1000.json`, 1,000 rows, and `buildings-and-sites-top-800.json`, 348 rows.
- Record class made: `place`. Example, `data/place/selected-first-00.jsonl`: `{"id":"place/lahore","kind":"city","label":"Lahore","names":[{"t":"لاہور","lang":"ur","s":0},…],"geo":[31.549722,74.343611],"geop":"exact","rel":[["in_area","area/punjab",{"s":0}],…],"ext":{"wikidata":"Q11739"},…,"imp":1}`.
- Not to be touched: `ingest/selected/first.json`; the id `place/lahore`, which the importer must join and not make twice.
- **Files that this order writes:** `ingest/maps.json`; `schema/geo/units-1.json`; `ingest/places.json`; `ingest/order.json`; `schema/wikidata-types.json`; `schema/admin.json`; `site/strings/en.json`; `ingest/reports/places-by-hand.md`; `ingest/reports/places.md` by the import; `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json`, `site/addresses.lock` and the records and reports that the import changes.

## Steps

1. Read the state of the harvest. If `manifests/harvest_manifest-index.jsonl` is not there, stop: the importer needs it.
2. `npm run engine`, as “The engine” of this folder's README says. The pin in `museum.json` is not touched here: it is moved for all museums together.
3. **The outline of the country, before anything reads it.** The importers of P-02 and P-03 ask whether a place lies in Pakistan, and read `schema/geo/units-1.json`. Write `ingest/maps.json` with `frame` `[60.5, 23.5, 78, 37.5]` (that of `museum.json`) and `units`: the file `places/admin-divisions/geoBoundaries-PAK-ADM1.geojson` of the harvest, level 1, class `pd` by its manifest line; `overlays` []; `pairs` {} for now. The keys stand in the engine's `contracts/maps.md`, section 9. Run the tool that E-09 made, `uv run .engine/tools/maps/build-geo.py`; its `--help` names its words. It writes `schema/geo/units-1.json`, seven shapes with `source`, `licence`, `credit` and `year` at the head. Commit it. Level 3 stands under the ODbL and is not used. P-60 finds both files, adds the pairs and draws from them.
4. Write `ingest/places.json`: `v` 1; `floor` "A"; `max_records` 20000; `expect` {"records": the number of the first plan, "within": 0.15}; `nature_wikipedias` 5; `pleiades_only` true once Pleiades has a line, else false; `join_km` {"pleiades":25,"thurayya":10,"same_name":3}; `units` null; `name_languages` as in the next step; `hold_types`, `keep`, `leave_out` empty; `contested` [].
5. `name_languages`: `en` Latn; `ur` Arab; `pnb` Arab; `pa` Guru; `sd` Arab; `ps` Arab; `bal`, `bcc`, `bgn` Arab; `ks` Arab; `skr` Arab; `brh` Arab and Latn; `fa` Arab; `ar` Arab; `khw` Arab. Names in Devanagari and in Greek letters wait for a typeface (“Typefaces” of this folder's README); P-80 adds them. Labels in the harvest: ur 32,184, pnb 7,022, fa 6,755, ar 6,545, sd 4,185, pa 4,166, skr 2,614, ps 1,576, ks 1,178, sa 422, brh 151, bgn 27, bcc 16, khw 10 (`index/wikidata/compact-summary.json`). `hi` and `bn` are not kept: they are not languages of the names in the concept, section 6.
6. Write the museum's rows of `schema/wikidata-types.json`, in the shape of the engine's file (`[Q, label, class, kind]`): `["Q4814017","division of Pakistan","place","region"]`, `["Q2379075","district of Pakistan","place","district"]`, `["Q18670606","tehsil of Pakistan","place","subdistrict"]` (532 items), `["Q2592651","union council of Pakistan","place","settlement"]` (1,090 items; most are the town or village of that name). The kinds `district` and `subdistrict` come with E-01. In `site/strings/en.json` `kind.place.subdistrict` is “tehsil”.
7. **The levels.** Add two rows to `levels` of `schema/admin.json`: `{"kind":"district","rank":3}` and `{"kind":"subdistrict","rank":2}`. A higher rank holds a lower one: country is 5, province and territory are 4, and every kind without a row is 1, so divisions, towns and union councils need none. **`units` stays the seven rows.** The launch check `places-complete` asks each row of `units` for a page and for a line for each of the fifteen ages (`x.chapter_lines`); the lines are the work of P-65 and are not written here.
8. Add the step `{ "name": "places", "run": "places", "stage": "places" }` to `ingest/order.json`, after `base` and before `first-records`. Plan, read the plan, then import.
9. **The land of a place.** `areas[].units` in `schema/areas.json` holds this museum's keys (`gb`, `ajk`, `kp`, `ict`, `pb`, `ba`, `sd`) and stays. The importer reads each key through `item` of its row in `units` of `schema/admin.json`: write these seven, and it stops at a key without one.

   | Key | `item` | Land |
   |---|---|---|
   | `gb` | `"item":"Q200697"` | Gilgit-Baltistan |
   | `ajk` | `"item":"Q200130"` | Azad Jammu and Kashmir |
   | `kp` | `"item":"Q183314"` | Khyber Pakhtunkhwa |
   | `ict` | `"item":"Q848613"` | Islamabad |
   | `pb` | `"item":"Q4478"` | Punjab |
   | `ba` | `"item":"Q163239"` | Balochistan |
   | `sd` | `"item":"Q37211"` | Sindh |

   **The nearest unit wins, at any level.** A district that Wikidata puts under another land than the right one goes, by its Q number, into `units` of the right land in `schema/areas.json`. One place alone says its land by a row in `rels` of `schema/record-fixes.json`: `{ "wikidata":"Q…", "label":"<the place>", "pred":"located_in", "target":"Q…", "targetLabel":"<the land>", "alone":true, "src":{"id":"source/…","loc":"<page>"}, "says":"<the words of that source>" }`. A first plan in which no place has a land means that this step is not done.
10. **The unit that a source states comes before the outline.** The outline of the harvest is rough: by it Rawalpindi lies in Islamabad, Jacobabad in Balochistan and Chaklala in Azad Jammu and Kashmir (measured with the file `places/admin-divisions/geoBoundaries-PAK-ADM1.geojson`). Rawalpindi and Chaklala belong to Punjab and Jacobabad to Sindh, by their units in Wikidata. Look at these three in the result, and repair a wrong one as step 9 says. So the outline answers one question alone: in the country or not. No shape decides the land of a place that has a unit.
11. Check the first 100 rows of `places-top-1000.json` by hand, one row each in the table of `ingest/reports/places-by-hand.md`: Q number, land, position, name in Urdu, and last the record or the reason. Repair by a row in `keep`, `leave_out` or `contested`, never in `data/`.
12. Choose the slugs once: a land and a city of one name follow section 1.1 of the information architecture; two places of one name follow section 4.4.
13. **The record of each unit.** `node .engine/bin/museum.ts unit-lines` lists the seven rows of `units` that name no record, with the places of the same name. Write `"record":"place/<slug>"` into each row of `units` in `schema/admin.json`: the item is the one of step 9, and the id is that of the record which carries its number. The next import writes `x.unit` on the seven records. The launch check `places-complete` and P-65 need it.
14. **The true ids.** `python3 -I docs/work-orders/proof.py ids`, and replace as “Ids that an importer makes” of this folder's README says. An item that has no record yet comes with P-04.
15. Run the import a second time, then the checks, the build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The records of Gilgit-Baltistan and of Azad Jammu and Kashmir carry the Kashmir note. No place across the Line of Control becomes a place of Pakistan; it may be a neighbour with `own` or a point of a route.
- Places of today's Bangladesh are out (the ground work's decision). East Pakistan is told in P-19e and P-50a.
- The row of seals stands on the pages of towns and lands only. A district's page has none (decided on 26 December 2026).
- No name is written from memory, in any script.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is more than 15% away from the number that you set in `expect.records` after the first plan;
- a place has two lands by two sources and both state a unit.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table ingest/reports/places-by-hand.md 100` | 100 rows or more, 0 open |
| `python3 -I docs/work-orders/proof.py ids` | 0 other; an item without a record is one that P-04 makes |
| `python3 -I -c "import json;d=json.load(open('schema/geo/units-1.json'));print([k for k in ('source','licence','credit','year') if k not in d])"` | `[]`: the outline is there, and its head says whose it is |
| `cat data/place/*.jsonl` piped to `grep -c '"unit":'` | 7: the records of the seven units |
| `cat data/place/*.jsonl` piped to `grep -vc '"in_area"'`, and to `wc -l` | the first is at most 2% of the second; each such place is listed in `ingest/reports/places.md` |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by kind and by land beside the count of step 1; how many places have a name in ur, pnb, pa, sd, ps, bal, ks and skr.
