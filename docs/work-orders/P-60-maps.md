# P-60 · The maps

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-02; E-09; E-15; the extract of OpenStreetMap and the terrain in the harvest |
| May run beside | every order of groups A and B after P-02; it changes no record |
| Model | Sonnet; the reader Opus |
| Size | frame `[60.5, 23.5, 78, 37.5]` of `museum.json`, zooms 4 to 12; the number of tiles comes from the plan of the builder. On 26 December 2026 the harvest had no line for OpenStreetMap, Copernicus, WorldCover or Natural Earth |
| Second reader | yes: the land at four places, at zooms 6, 9 and 12, in both themes; and the page `/map/` by keyboard, by screen reader, with two fingers, without scripts and without the archives |

## Goal

Every place page shows where it lies, and `/map/` shows the land with its rivers and mountains, and the places and monuments on it. The page is complete without scripts. No line of a border is drawn, and the sentence on the status of Jammu and Kashmir stands beside every map.

## Read

- Decision E30, “The land map of the eight museums”: `/Volumes/country-build/work/design/MAPS-EIGHT.md`, sections 2 and 3. The engine's orders E-09 (the tools) and E-15 (the reader in the browser): `docs/work-orders/E-15-the-moving-map.md` of the engine.
- The engine's `contracts/maps.md`, whole: section 3.2 has the credits, word for word; 6a what the kit does and what the museum gives; 6b how the archives travel; 9 the settings. The engine's `docs/runbook.md`, steps 4 and 5.
- `docs/engineering/03-information-architecture.md`, section 2.24; `docs/engineering/04-design-system.md`, section 12; `docs/engineering/05-editorial-frames.md`, the row “Jammu and Kashmir”. All three say as decision E30 does: no map draws the Line of Control or any other border line, and without scripts the still map stands in the frame.

## Inputs

- `/Volumes/LaCie/pakistan-museum-raw/`: `osm/extracts/pakistan.osm.pbf`, the Copernicus tiles, ESA WorldCover, Natural Earth: read “Count the harvest” of this folder's README first. When one has no line, ask the ground work for it; `inputs.ts` stops without it, and this order is `blocked` until it comes.
- `site/map-styles.json`, the colours of this museum in both themes: “A manuscript page: flat paper, a thin blue river system, farmland in a faint green”. It is there already and final. This order does not change it; if it is not there, stop.
- The outline of the seven units, `schema/geo/units-1.json`, and `ingest/maps.json` with `frame` and `units`: P-02 wrote both. Levels 2 and 3 of geoBoundaries are not used: level 3 stands under the ODbL.
- The slice's page `/map/`: `mapPage` in `site/templates/tools.ts`, which writes `search/map.json`, and `site/scripts/map.js`, which draws points without land. The slice has no still map of its own. `map.known` in `museum.json` holds the two pairs that the check `positions` reads. It takes two and no more, so it stays.
- **Example:** the settings of the engine's `contracts/maps.md`, section 9; a row of `pairs`: `{"shape":"Punjab","place":"place/<the record of the province>"}`; a point as the kit writes it: `[31.58,74.31,"place/lahore","Lahore","punjab",1,99,"لاہور","ur"]`.
- **Files that this order writes:** `ingest/maps.json`, the keys that P-02 left; `derived/tiles/tiles.json`, in git at this path; `site/promises.json`; `site/static/map-pakistan.svg`; `schema/geo/water.json`; `schema/geo/units-1.json` only when the tool writes it anew, with the same seven shapes; `site/templates/map-points.ts`, new, the museum's `cut`; `site/scripts/map-address.js`, new; the museum's sheet, four custom properties of `.map-part`; `mapPage` in `site/templates/tools.ts`; `site/strings/en.json`; `site/check-pages.json`; `docs/work-orders/proof/P-60-land.md`, `docs/work-orders/proof/P-60-looks.md` and `docs/work-orders/proof/P-60-reader.md`. `site/scripts/map.js` and `search/map.json` go, with every line that names them. The archives are not in git.

## Steps

1. Branch `wo/P-60-maps` from `main`. Count the harvest for the map's sources. Look that `site/map-styles.json` is there.
2. Complete `ingest/maps.json` as `contracts/maps.md`, section 9, says: `frame` stays; `zooms` [4, 12]; `detail_tiles` 6000; `osm` `{ "path", "sha256", "planet" }`, the copy of the extract on the Mac's own disk, its hash and the day of the planet file; `units` stays; `pairs`, one row for each of the seven shapes of the outline, `{ "shape", "place" }`: the names in the file are Gilgit-Baltistan, Azad Kashmir, Khyber Pakhtunkhwa, Islamabad Capital Territory, Punjab, Balochistan and Sindh, and `place` is the record that P-02 made of that unit (`pairs` ties a shape to a record; it is no test of positions); `overlays` []; `notes`: first “The map draws no border.”, then the Kashmir note; `no_points`: `["flag:doubtful-position","flag:below-floor"]`.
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

   The first names the files that may be used, and the credits. The second makes two archives, `light-<yyyymmdd>.pmtiles` and `dark-<yyyymmdd>.pmtiles`. The third writes `schema/geo/water.json`, and the outline again. The fourth draws the still map `site/static/map-pakistan.svg`: coast and rivers, at most 40,000 bytes, no border. The fifth writes the list. E-09 made the third and the fourth: when `--help` of one names other words than `--work`, use its words and say so in the pull request. `$MUSEUM_WORK/report.json` then has the tiles and bytes by zoom, the credit line and the Class A operations of an upload.
5. **Borders: none.** No line of a country, of a land, of the Line of Control or of the frontier with Afghanistan stands in the tiles, in the still map or over them, and no state's claim is drawn or coloured. `schema/geo/units-1.json` answers which place lies in this land and is not drawn. The sentence “The final status of Jammu and Kashmir has not been agreed” stands beside every map as text (`kashmir.note`), and with it the sentence that names the three parts (`kashmir.parts`), seen without a click at every width, never in the picture. Should an overlay ever be allowed here: `frame` has one exact form, and the tools stop at any other: `05-editorial-frames.md, section 2`, and behind it, when one row is meant, a comma and the first cell of that row, letter for letter.

5a. **The notes on printed maps,** `schema/map-notes.json` (contract, section 7b). A scan of a printed map that shows land with a disputed border, or whose date is doubtful, waits in the import until this file has a note for it. The note then stands before the credit of the map on every page. An engine without `schema/disputed-borders.json` does not know the file: stop and tell. The file is `{ "notes": [ … ] }`, and its rows are:

   - **a disputed land,** `{ "land": "<id>", "note": "…" }`: one or two sentences in the words of its row in section 2 of `docs/engineering/05-editorial-frames.md`, without a verdict and without a word that the row does not carry:

     | `land` | The row of the frames | Scans that show it |
     |---|---|---|
     | `kashmir` | “Jammu and Kashmir” | 1 |
     | `durand-line` | “The frontier with Afghanistan” | 0 |

   - **a doubtful date,** `{ "map": "<local_path of its line>", "note": "…" }`, for each such map that a page or a list of the museum uses: the date that is printed on the map itself, or the one in the record of its holder, and the note says which of the two. Open the map or the record; nobody guesses a year. When both are silent, the note says that. A row for a map takes the place of the notes on lands: when the map also shows a land of the table, the note says both.

   Counted on 27 December 2026: the harvest has one scan, `maps/kashmir/kashmir_disputed_2003.jpg`. The rule of the maker holds it until a person has read it, whatever the note says; the notes stand ready for it and for the maps that come later. A map without its note stays out, and the hand-back says how many. The import reads the file by itself.

6. **The points.** The kit writes `/map/index.json`, the files of points and the scripts itself; the museum only cuts. `site/templates/map-points.ts` exports `cut`, a function from a record to `{ file, group, step, rank }` or `null` (`MapCut`, `contracts/maps.md`, section 6a):
   - `group`: the slug of the land. `file`: `<slug of the land>-2` for step 2 and `<slug of the land>-3` for step 3, in small letters, digits and dashes; `index` and `first` are taken by the kit, which puts step 1 of all lands into `/map/first.json`, so that no land comes before another.
   - `step`: 1 for a record of importance 1, 2 for 2, 3 for all others. `rank`: 0 to 99, from the number of language editions of Wikipedia inside the land, the most first.
   - No file is above 100,000 bytes: the kit stops and names it. Then cut that land finer, by kind of record (`punjab-3-monuments`); for `first`, give fewer places step 1.
   - Only a sure position becomes a point: the kit takes `geop` `exact` without the flags `rough-position`, `doubtful-position` and `snapped`. A rough position is not on the moving map: it stands in the list, and on the still map of its own page it has an open mark (step 10). A doubtful one is on neither, and the list names it. The name in its own script comes from the record, not from this order.
7. **The page `/map/`** calls `mapPart(ctx, o)` of `site/kit/atlas.ts`: `part` goes into `<main>`, `scripts` to the end of `<body>`, `styles` into the styles of `head()`. The options:
   - `still`: the still map `site/static/map-pakistan.svg` with its text for people who do not see it.
   - `lists`: the list behind the map, as the slice has it; each row has the id `<class>/<slug>` and the position as data; a doubtful position is named in the list alone.
   - `groups`: the seven lands in their fixed order. The choices stand above the map as plain links: a land is `/map/#land=<slug>`. Section 2.24 has `#age=<slug>` and `#kind=<kind>` too, and a point of the engine has one group: until the engine has answered the question of `docs/work-orders/QUESTIONS.md` on this, the ages and the kinds link to `/age/<slug>/` and `/names/place/kind/<kind>/`, where the same places stand.
   - `cut`: the function of the step before.
   - `address`: `map-address.js`, a file of `site/scripts/` that exports `readAddress(hash, index)`. It reads the museum's own form **`/map/#<class>/<slug>`** and gives back `{ view: [zoom, lat, lon] }` from the row of the list, or `null`; `#land=<slug>` gives the view that holds the boxes of that land's files in `index`; `#<zoom>/<lat>/<lon>` is the engine's own form. It asks no network. No address of the map has a `?`. Without scripts the same link leads to the row in the list. A record without a row there links to `/map/`, as `mapUrl` of `site/templates/records.ts` does already; the row keeps its id.

   Around it, in this order: the title, one line and the Kashmir note; the link past the map; the part; the sentence on borders and the whole credit line, always visible. In the museum's sheet `.map-part` gets `--map-text`, `--map-face`, `--map-size` (12 px or more) and `--map-room`.
8. **The strings** in `site/strings/en.json`: `map.text` “The marks show the places and monuments whose position a source gives. The map draws no border line.”; `map.noscript` “The map needs a script. The list below holds the same places.”; `map.credit`, the word before the credit line, “Sources of the map”; the three states of section 2.24, to the letter: `map.count` “<n> places and monuments are drawn here.”, `map.none` “No place in this choice has a known position. The list below names them.”, `map.off` “The map did not load. The list below holds the same places.”; and in the museum's own way the other strings of the engine: `map.label`, `map.wait`, `map.part-off`, `map.count-most`, `map.groups`, `map.lines`, `map.list`, `map.to-list`, `map.close`, `map.in`, `map.out`, `map.north`, `map.south`, `map.west`, `map.east`, `map.whole`. `map.away` and `map.empty` go, with the strings that no template names any more.
9. **What the checks and the smoke test read.** `site/check-pages.json`: the `scripted` entry of `map` goes, and the service `map` stands there with a page that has places (`/map/#place/lahore`), `ready` `#map-part[data-answered]`, `region` `#map-part`, and `empty`, an address of a view without a point. `site/promises.json`, in the same pull request as `derived/tiles/tiles.json`: `atlas` becomes `{ "page": "/map/", "index": "/map/index.json" }`; `/search/map.json` goes out of `search`; `about` says that the museum has a moving map, and no longer that it has no atlas. The page of licences links to `/assets/vendor/licences.txt`.
10. **A place page** draws its own point on the still map, a full mark for a sure position, an open one for a rough position and none for a doubtful one, with the Kashmir note and the credit of the still map beside it. The credit names only what the drawing holds.
11. **The second reader looks at the land** at zooms 6, 9 and 12, in both themes, at four places, 24 rows in `docs/work-orders/proof/P-60-land.md` (place, zoom, theme, what is seen, and last the answer):

   | Kind | Place |
   |---|---|
   | the coast and the great river | the mouths of the Indus, south-east of Karachi |
   | a mountain | Nanga Parbat |
   | a town | Lahore, on both sides of the border of 1947 |
   | a disputed place | the land between Muzaffarabad and Srinagar, across the Line of Control |

   Right: no line of a border, no name in the picture, no seam between two squares, the same drawing on both sides of a border. Zoom 12 has tiles only where people live: “no tile, rightly” is an answer for Nanga Parbat.
12. **Look at the pages:** `/map/`, a place, a road and a land at 390, 768 and 1440 pixels, in both themes, with and without scripts: one row for each of the 48 looks in `docs/work-orders/proof/P-60-looks.md` (page, width, theme, scripts, the note and the credit are seen, and last what was found).
13. **A second reader, who did not build it, uses the page `/map/`:** five rows in `docs/work-orders/proof/P-60-reader.md` (way, what was done, the words that were seen or heard, and last the answer): by keyboard alone; with a screen reader; with two fingers, on a phone or its simulator; without scripts; without the two archives. The three states have their words: the places are there, no place in this view (`map.none`), the map did not load (`map.off`).

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- No checkpoint, camp, base or closed military place gets a point.
- Old maps are objects, not layers: `overlays` stays empty until a map has a free licence and the ground work has cleared it.
- Nothing is asked of another host: Leaflet and the reader of the archives come with the engine's build.
- No upload by a builder. The archives stay in `$MUSEUM_WORK/tiles` until the founder attaches them.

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
| `node -e 'import("./.engine/tools/ingest/lib/map-notes.ts").then((m) => console.log(m.mapRules().notes.length))'` | 2 or more: the notes on printed maps are read, and no row has a fault |
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']))"` | 7 |
| `git ls-files derived/tiles` | `derived/tiles/tiles.json`, and nothing else |
| `git diff --stat origin/main -- site/map-styles.json` | prints nothing |
| `python3 -I -c "import json;d=json.load(open('dist/map/index.json'));print(len(d['groups']),len(d['files']),all(d[k] for k in ('frame','tiles','first','notes','credits')))"`, after the build | 7, 7 or more, True: the files of steps 2 and 3; `first` is not among them |
| `find dist/map -name '*.json' -size +100k` | prints nothing |
| the line `credit` of `derived/tiles/tiles.json`, by `grep -cF` in `dist/map/index.html` | 1 or more: the words of `contracts/maps.md`, section 3.2, for the layers that were drawn |
| `grep -c map-pakistan.svg dist/map/index.html` | 1 or more: the still map is in the page and needs no script |
| `grep -rl -e map-pakistan.svg dist --include=index.html` piped to `xargs grep -L 'final status of Jammu and Kashmir'` | prints nothing |
| `grep -rn -e scripts/map.js -e assets/map.js -e search/map.json site` | prints nothing |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-60-land.md 24` | 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-60-looks.md 48` | 0 open; the note is seen in each |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-60-reader.md 5` | 0 open, by a reader who did not build the page |
| `grep -rn '/map/?' site content` | prints nothing |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: every address and file that `site/promises.json` names is there |
| `node .engine/tools/maps/release-tiles.mjs --from "$MUSEUM_WORK/tiles"` | both files are those of `derived/tiles/tiles.json`; it uploads nothing, and what it prints goes into the hand-back |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that are drawn. **The founder's step, as a line of its own:** “The two archives stand in `<the full path of $MUSEUM_WORK/tiles>`: put both into the release `media-packs` of this museum, publish the release, and start the workflow Media, as steps 4 and 5 of the engine's runbook say.” Under it stand the commands that `release-tiles.mjs --from` printed, for the founder alone: a file of a public release is public at once. After that anybody may run `release-tiles.mjs --check`, which only reads; the founder starts Media, four runs, and then the deploy. Until then the site shows the still map.
