# P-60 · The maps

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-02; E-09; an outline of the units under an open licence; the extract of OpenStreetMap and the terrain in the harvest |
| May run beside | every order of groups A and B after P-02 |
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
- geoBoundaries: `geoBoundaries-PAK-ADM1.geojson` and two more, held by the ground work until their licence is clear (message of P-01).
- The slice has no map file: its places stand in the list of `/map/`. `map.known` in `museum.json` holds two pairs that must be right.
- **Files that this order writes:** `ingest/maps.json`; `site/static/map-pakistan.svg`; `schema/geo/units-1.json`; `schema/geo/water.json`; `derived/` (not in git).

## Steps

1. Branch `wo/P-60-maps` from `main`. Count the harvest for the map's sources.
2. Write `ingest/maps.json` as `contracts/maps.md` says: `frame` from `museum.json`; `zooms` [4, 12]; `detail_tiles` 6000; `osm` the extract; `units` the outline; `pairs` from `map.known` and five more, one in each land that has none; `overlays` empty; `notes`: the Kashmir note; `no_points` empty.
3. **Borders.** Draw the coast, the rivers and the outlines of the seven lands as equals, in one weight. **The Line of Control is not drawn** until question 3 of the README is answered: the map shows the land of both parts without a line between them, and the note “The final status of Jammu and Kashmir has not been agreed” stands on the map itself, at every size. No other state's claim is drawn or coloured.
4. The border with Afghanistan is drawn as the outline gives it; its name on the map is none. The note of P-51 explains the name “Durand Line”.
5. Names on the map: from the records, in Latin letters and in Urdu. Neighbours have their plain names. Contested names follow `contested` of `ingest/places.json`.
6. Run the builder in a plan, compare the number and weight of the tiles with the runbook's budget, then build. The still map `site/static/map-pakistan.svg` has at most 40,000 bytes.
7. Set the whole credit line on every map, from the layers that were drawn.
8. Look at `/map/`, a place, a road and a land at 390, 768 and 1440 pixels, in both themes, with and without scripts. The four sentences of section 2.24 stand as they are written there.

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
| the pairs of `ingest/maps.json` | all right by the builder's own test |
| the credit on `/map/` against `contracts/maps.md`, section 3.2 | the same words, for the layers that were drawn |
| the Kashmir note on every built map | present at 390 and at 1440 pixels |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that are drawn and those that wait.
