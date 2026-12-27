# P-60 · The maps

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-02; E-09; the extract of OpenStreetMap and the terrain in the harvest |
| May run beside | every order of groups A and B after P-02; it changes no record |
| Model | Sonnet |
| Size | frame `[60.5, 23.5, 78, 37.5]` of `museum.json`, zooms 4 to 12; the number of tiles comes from the plan of the builder. On 26 December 2026 the harvest had no line for OpenStreetMap, Copernicus, WorldCover or Natural Earth |
| Second reader | no |

## Goal

Every place page shows where it lies, and the atlas shows the land with its rivers and mountains, its seven lands and its places by age. Where states disagree about a border, the map says so on its face.

## Read

- The engine's `contracts/maps.md`, whole: section 3.2 has the credits, word for word.
- `docs/engineering/03-information-architecture.md`, section 2.24; `docs/engineering/04-design-system.md`, the map; `docs/engineering/05-editorial-frames.md`, the row “Jammu and Kashmir”.
- The engine's `docs/runbook.md`: the tile budget.

## Inputs

- `/Volumes/LaCie/pakistan-museum-raw/`: `osm/extracts/pakistan.osm.pbf`, the Copernicus tiles, ESA WorldCover, Natural Earth: read `Count the harvest` first; if one has no line, ask for it and build without that layer.
- The outline of the seven units, `schema/geo/units-1.json`, and `ingest/maps.json` with `frame` and `units`: P-02 wrote both. Levels 2 and 3 of geoBoundaries are not used: level 3 stands under the ODbL.
- The slice has no map file: its places stand in the list of `/map/`. `map.known` in `museum.json` holds the two pairs that the check `positions` reads, both in Punjab. It takes two and no more, so it stays.
- **Example:** the settings of the engine's `contracts/maps.md`, section 9; a row of `pairs`: `{"shape":"Punjab","place":"place/<the record of the province>"}`.
- **Files that this order writes:** `ingest/maps.json`, the keys that P-02 left; `site/static/map-pakistan.svg`; `schema/geo/water.json`; `schema/geo/units-1.json` only if the tool writes it anew, and then with the same seven shapes; `derived/` (not in git).

## Steps

1. Branch `wo/P-60-maps` from `main`. Count the harvest for the map's sources.
2. Complete `ingest/maps.json` as `contracts/maps.md`, section 9, says: `frame` stays; `zooms` [4, 12]; `detail_tiles` 6000; `osm` the extract; `units` stays; `pairs`, one row for each of the seven shapes of the outline, `{ "shape", "place" }`: the names in the file are Gilgit-Baltistan, Azad Kashmir, Khyber Pakhtunkhwa, Islamabad Capital Territory, Punjab, Balochistan and Sindh, and `place` is the record that P-02 made of that unit (`pairs` ties a shape to a record; it is no test of positions); `overlays` empty; `notes`: the Kashmir note; `no_points` empty.
3. **Borders.** Draw the coast, the rivers and the outlines of the seven lands as equals, in one weight. **The Line of Control is not drawn** until question 1 of the README is answered: the map shows the land of both parts without a line between them. The note “The final status of Jammu and Kashmir has not been agreed” stands beside every map as text, never in the picture (`contracts/maps.md`, rule 4 of the borders), and is seen without a click at every size. No other state's claim is drawn or coloured.
4. The border with Afghanistan is drawn as the outline gives it; its name on the map is none. The note of P-51 explains the name “Durand Line”.
5. Names on the map: from the records, in Latin letters and in Urdu. Neighbours have their plain names. Contested names follow `contested` of `ingest/places.json`.
6. **One known pair for each land.** Before a tile is built, prove that no source has its columns exchanged:

   | Land | The pair |
   |---|---|
   | Gilgit-Baltistan | Karimabad Q607186 north of Gilgit Q609024 |
   | Azad Jammu and Kashmir | Muzaffarabad Q461307 north of Mirpur Q2579925 |
   | Khyber Pakhtunkhwa | Chitral Q12126543 north of Peshawar Q1113311 |
   | Islamabad | Islamabad Q1362 east of Taxila Q156093 |
   | Punjab | Lahore Q11739 east of Multan Q185453 |
   | Balochistan | Quetta Q185458 north of Kalat Q2581527 |
   | Sindh | Sukkur Q868631 north of Hyderabad Q1640079 |

7. Build in three steps, and read the output of each before the next: `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"` names the files that may be used and the credits; `uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out derived/tiles`; `node .engine/tools/maps/tile-list.mjs --from derived/tiles --out derived/tiles.json`. `$MUSEUM_WORK/report.json` then has the tiles and bytes by zoom, the credit line and the Class A operations of an upload: compare them with “R2 writes are shared” of the runbook. The still map `site/static/map-pakistan.svg` has at most 40,000 bytes.
8. Set the whole credit line on every map, from the layers that were drawn.
9. Look at `/map/`, a place, a road and a land at 390, 768 and 1440 pixels, in both themes, with and without scripts: one row for each of the 48 looks in `docs/work-orders/proof/P-60-looks.md` (page, width, theme, scripts, the note is seen, and last what was found). The four sentences of section 2.24 stand as they are written there.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- No checkpoint, camp, base or closed military place gets a point.
- Old maps are objects, not layers: `overlays` stays empty until a map has a free licence and the ground work has cleared it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources draw the coast of a contested glacier or valley differently and the note does not cover it;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask;

## Done when

| Command | Result |
|---|---|
| `ls -l site/static/map-pakistan.svg` | at most 40,000 bytes |
| `python3 -I docs/work-orders/proof.py lies P-60` | seven pairs, all right |
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']))"` | 7 |
| the line `credit` of `$MUSEUM_WORK/report.json`, by `grep -cF` in `dist/map/index.html` | 1 or more: the words of `contracts/maps.md`, section 3.2, for the layers that were drawn |
| `grep -rl -e map-frame -e map-pakistan.svg dist --include=index.html` piped to `xargs grep -L 'final status of Jammu and Kashmir'` | prints nothing |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-60-looks.md 48` | 0 open; the note is seen in each |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that are drawn and those that wait.
