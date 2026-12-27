# P-60 · The maps

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-02; E-09; E-15; the extract of OpenStreetMap and the terrain in the harvest |
| May run beside | every order of groups A and B after P-02; it changes no record |
| Model | Sonnet; the reader Opus |
| Size | frame `[60.5, 23.5, 78, 37.5]` of `museum.json`, zooms 4 to 12; the number of tiles comes from the plan of the builder. On 26 December 2026 the harvest had no line for OpenStreetMap, Copernicus, WorldCover or Natural Earth |
| Second reader | yes: the land at four places, at zooms 6, 9 and 12, in both themes |

## Goal

Every place page shows where it lies, and `/map/` shows the land with its rivers and mountains, and the places and monuments on it. The page is complete without scripts. No line of a border is drawn, and the sentence on the status of Jammu and Kashmir stands beside every map.

## Read

- Decision E30, “The land map of the eight museums”: `/Volumes/country-build/work/design/MAPS-EIGHT.md`, sections 2 and 3. The engine's orders E-09 (the tools) and E-15 (the reader in the browser).
- The engine's `contracts/maps.md`, whole: section 3.2 has the credits, word for word. The engine's `docs/runbook.md`, steps 4 and 5.
- `docs/engineering/03-information-architecture.md`, section 2.24; `docs/engineering/04-design-system.md`, the map; `docs/engineering/05-editorial-frames.md`, the row “Jammu and Kashmir”. Two sentences of section 2.24 are older than E30, and E30 stands: no border is drawn, the Line of Control included; without scripts the still map stands in the place of the frame.

## Inputs

- `/Volumes/LaCie/pakistan-museum-raw/`: `osm/extracts/pakistan.osm.pbf`, the Copernicus tiles, ESA WorldCover, Natural Earth: read “Count the harvest” of this folder's README first. When one has no line, ask the ground work for it; `inputs.ts` stops without it, and this order is `blocked` until it comes.
- `site/map-styles.json`, the colours of this museum in both themes: “A manuscript page: flat paper, a thin blue river system, farmland in a faint green”. It is there already and final. This order does not change it; if it is not there, stop.
- The outline of the seven units, `schema/geo/units-1.json`, and `ingest/maps.json` with `frame` and `units`: P-02 wrote both. Levels 2 and 3 of geoBoundaries are not used: level 3 stands under the ODbL.
- The slice's page `/map/`: `mapPage` in `site/templates/tools.ts`, which writes `search/map.json`, and `site/scripts/map.js`, which draws points without land. The slice has no still map of its own. `map.known` in `museum.json` holds the two pairs that the check `positions` reads. It takes two and no more, so it stays.
- **Example:** the settings of the engine's `contracts/maps.md`, section 9; a row of `pairs`: `{"shape":"Punjab","place":"place/<the record of the province>"}`; a point of a file: `[31.58,74.31,"place/lahore","Lahore","punjab",1,99,"لاہور","ur"]`.
- **Files that this order writes:** `ingest/maps.json`, the keys that P-02 left; `derived/tiles/tiles.json`, in git at this path; `site/static/map-pakistan.svg`; `schema/geo/water.json`; `schema/geo/units-1.json` only when the tool writes it anew, with the same seven shapes; `site/templates/map-points.ts`, new, the function that cuts the points into files; `mapPage` in `site/templates/tools.ts`; `site/strings/en.json`; `site/check-pages.json`; `docs/work-orders/proof/P-60-land.md` and `docs/work-orders/proof/P-60-looks.md`. `site/scripts/map.js` and `search/map.json` go, with every line that names them. The archives are not in git.

## Steps

1. Branch `wo/P-60-maps` from `main`. Count the harvest for the map's sources. Look that `site/map-styles.json` is there.
2. Complete `ingest/maps.json` as `contracts/maps.md`, section 9, says: `frame` stays; `zooms` [4, 12]; `detail_tiles` 6000; `osm` the extract; `units` stays; `pairs`, one row for each of the seven shapes of the outline, `{ "shape", "place" }`: the names in the file are Gilgit-Baltistan, Azad Kashmir, Khyber Pakhtunkhwa, Islamabad Capital Territory, Punjab, Balochistan and Sindh, and `place` is the record that P-02 made of that unit (`pairs` ties a shape to a record; it is no test of positions); `overlays` []; `notes`: the Kashmir note; `no_points`: the flags `doubtful-position` and `below-floor`.
3. **One known pair for each land.** Before a tile is built, prove that no source has its columns exchanged:

   | Land | The pair |
   |---|---|
   | Gilgit-Baltistan | Karimabad Q607186 north of Gilgit Q609024 |
   | Azad Jammu and Kashmir | Muzaffarabad Q461307 north of Mirpur Q2579925 |
   | Khyber Pakhtunkhwa | Chitral Q12126543 north of Peshawar Q1113311 |
   | Islamabad | Islamabad Q1362 east of Taxila Q156093 |
   | Punjab | Lahore Q11739 east of Multan Q185453 |
   | Balochistan | Quetta Q185458 north of Kalat Q2581527 |
   | Sindh | Sukkur Q868631 north of Hyderabad Q1640079 |

4. **The land, five commands in this order.** Read the output of each before the next. `$MUSEUM_WORK` is that of “Work folders”.

   ```sh
   node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"
   uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out "$MUSEUM_WORK/tiles"
   uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"
   uv run .engine/tools/maps/build-locator.py --work "$MUSEUM_WORK"
   node .engine/tools/maps/tile-list.mjs --from "$MUSEUM_WORK/tiles" --out derived/tiles/tiles.json
   ```

   The first names the files that may be used, and the credits. The second makes two archives, one for each theme, `<theme>-<yyyymmdd>.pmtiles`. The third writes `schema/geo/water.json`, and the outline again. The fourth draws the still map `site/static/map-pakistan.svg`: coast and rivers, at most 40,000 bytes, no border. The fifth writes the list. E-09 made the third and the fourth: when `--help` of one names other words than `--work`, use its words and say so in the pull request. `$MUSEUM_WORK/report.json` then has the tiles and bytes by zoom, the credit line and the Class A operations of an upload.
5. **Borders: none.** No line of a country, of a land, of the Line of Control or of the frontier with Afghanistan stands in the tiles, in the still map or over them, and no state's claim is drawn or coloured. `schema/geo/units-1.json` answers which place lies in this land and is not drawn. The sentence “The final status of Jammu and Kashmir has not been agreed” stands beside every map as text, seen without a click at every width, never in the picture. Question 1 of this folder's README asks only for a line that a visitor may turn on.
6. **The points.** `site/templates/map-points.ts` exports `pointFiles(store)`. It takes the places and monuments that have a page and a sure position, and writes `/map/index.json` and one file for each land, in the shape that decision E30, section 2, gives:
   - `/map/points-<slug of the land>.json`, seven files, with `group` the slug of the land. A file that would be above 100 KB is cut by step into `points-<slug>-1.json` to `-3.json`.
   - `step`: 1 for a record of importance 1, 2 for 2, 3 for all others. `rank`: 0 to 99, from the number of language editions of Wikipedia inside the land, the most first. The name in its own script is the first name in Urdu, else in the first language of the land; the last field is its language; both are `null` when there is none.
   - In the index: `groups` are the seven lands in their fixed order; `first` is the file with the step 1 of all lands, `points-first.json`, so that no land comes before another; `notes` holds the Kashmir note; `credits` the line `credit` of `$MUSEUM_WORK/report.json`; `tiles` the two names of `derived/tiles/tiles.json`.
7. **The page `/map/`,** with the engine's part `site/kit/atlas.ts`, in this order: the title, one line and the Kashmir note; the link past the map; the choices; the still map, over which the script lays the moving one; the sentence on borders and the whole credit line, always visible; the list behind the map, as the slice has it, a doubtful position named in the list alone. A function of the museum reads `/map/?id=<class>/<slug>` and opens the map at that record. **The choices:** the lands are the groups of the map; the ages and the kinds are plain links to `/age/<slug>/` and `/names/place/kind/<kind>/`, because a point of the engine's reader has one group.
8. **The strings** in `site/strings/en.json`: `map.text` “The marks show the places and monuments whose position a source gives. The map draws no border.”; `map.away` and `map.empty` stay as they are; `map.noscript` “The moving map needs a script. The still map and the list below hold without it.”; `map.credit`, the word before the credit line, “Sources of the map”. Take out the strings that no template names any more.
9. **A place page** draws its own point on the still map, with the Kashmir note and the credit of the still map beside it. The credit names only what the drawing holds.
10. **The second reader looks at the land** at zooms 6, 9 and 12, in both themes, at four places, 24 rows in `docs/work-orders/proof/P-60-land.md` (place, zoom, theme, what is seen, and last the answer):

   | Kind | Place |
   |---|---|
   | the coast and the great river | the mouths of the Indus, south-east of Karachi |
   | a mountain | Nanga Parbat |
   | a town | Lahore, on both sides of the border of 1947 |
   | a disputed place | the land between Muzaffarabad and Srinagar, across the Line of Control |

   Right: no line of a border, no name in the picture, no seam between two squares, the same drawing on both sides of a border. Zoom 12 has tiles only where people live: “no tile, rightly” is an answer for Nanga Parbat.
11. **Look at the pages:** `/map/`, a place, a road and a land at 390, 768 and 1440 pixels, in both themes, with and without scripts: one row for each of the 48 looks in `docs/work-orders/proof/P-60-looks.md` (page, width, theme, scripts, the note and the credit are seen, and last what was found). Then `/map/` once with the archive missing: the still map and the list stand, and the string `map.away` is seen.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- No checkpoint, camp, base or closed military place gets a point.
- Old maps are objects, not layers: `overlays` stays empty until a map has a free licence and the ground work has cleared it.
- Nothing is asked of another host: Leaflet and the reader of the archives come with the engine's build.
- No upload by a builder. The archives stay in `$MUSEUM_WORK/tiles`.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- `site/map-styles.json` is not there, or a colour of it seems wrong: nobody changes it here;
- the engine's reader and section 2.24 cannot both be met in a point that this order does not decide;
- two sources draw the coast of a contested glacier or valley differently and the note does not cover it;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask;

## Done when

| Command | Result |
|---|---|
| `ls -l site/static/map-pakistan.svg` | at most 40,000 bytes |
| `python3 -I docs/work-orders/proof.py lies P-60` | seven pairs, all right |
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']))"` | 7 |
| `git ls-files derived/tiles` | `derived/tiles/tiles.json`, and nothing else |
| `git diff --stat origin/main -- site/map-styles.json` | prints nothing |
| `python3 -I -c "import json;d=json.load(open('dist/map/index.json'));print(len(d['groups']),len(d['files']),all(d[k] for k in ('frame','tiles','first','notes','credits')))"`, after the build | 7, 8 or more, True |
| `find dist/map -name '*.json' -size +100k` | prints nothing |
| the line `credit` of `$MUSEUM_WORK/report.json`, by `grep -cF` in `dist/map/index.html` | 1 or more: the words of `contracts/maps.md`, section 3.2, for the layers that were drawn |
| `grep -c map-pakistan.svg dist/map/index.html` | 1 or more: the still map is in the page and needs no script |
| `grep -rl -e map-pakistan.svg dist --include=index.html` piped to `xargs grep -L 'final status of Jammu and Kashmir'` | prints nothing |
| `grep -rn -e scripts/map.js -e assets/map.js -e search/map.json site` | prints nothing |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-60-land.md 24` | 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-60-looks.md 48` | 0 open; the note is seen in each |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that are drawn. **The founder's step, as a line of its own:** “The two archives stand in `<the full path of $MUSEUM_WORK/tiles>`: put both into the release `media-packs` of this museum, publish the release, and start the workflow Media, as steps 4 and 5 of the engine's runbook say.” Until then the site shows the still map.
