# P-07 · Roads and crossings

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-02; E-12 |
| May run beside | P-03 to P-06; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | 13 routes by hand (the list of “Steps”); the roads of Itiner-e in this land were not measured, because the harvest holds no line of `itiner-e` for Pakistan on 26 December 2026 |
| Second reader | no |

## Goal

A visitor can follow a road stop by stop: the pass, the river, the port. Each stop has a source that names it on this road.

## Read

- The engine's `contracts/routes.md`, sections 6 (a route by hand) and 3.4 (stops).
- `docs/engineering/03-information-architecture.md`, section 2.15, the row `route`; “Records by hand” of this folder's README.

## Inputs

- Record class: `route`. The slice has no example: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/route/test-00.jsonl`: `"stops":[{"id":"place/test-town-alpha","s":0},{"t":"Test Milestone","geo":[5,5.2],"s":0},…]`.
- **Files that this order writes:** `ingest/routes.json`; `ingest/selected/routes.json`; two steps in `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `data/route/` by the import; `site/addresses.lock`.
- Harvest: `hdx`, set `hotosm-railways` (`odbl`): lines of railways, for the still map only.
- Not to be touched: places. A stop without a record stays a named point.

## Steps

1. Write `ingest/routes.json` with the defaults of `contracts/routes.md`, section 9, and the list `ingest/selected/routes.json`.
2. Write these thirteen, each with three stops or more, each stop with the source that names it on this road, in the source's order. Two ids are those of the registry (“The shared subjects” of this folder's README): `route/grand-trunk-road`, whose home is this museum, and `route/silk-roads`, which has no home and no `own`.

   | `id` | `kind` | `label` | `desc` | The road, and where its stops are read first |
   |---|---|---|---|---|
   | `route/khyber-pass-road` | `mountain-pass-road` | The Khyber Pass road | The road from Peshawar through the Khyber Pass to the border with Afghanistan. | Peshawar to the Afghan border: Q191333 and the article “Khyber Pass”; Shahamat Ali 1847, `sikhsafghansinco00shahrich` |
   | `route/bolan-pass-road` | `mountain-pass-road` | The Bolan Pass road | The road from Sibi through the Bolan Pass to Quetta. | Sibi to Quetta, Q891257: Baluchistan District Gazetteers, Bolan and Chagai, `in.ernet.dli.2015.279669` |
   | `route/grand-trunk-road` | `road` | Grand Trunk Road | The old high road of northern India; this museum follows it from Lahore to Peshawar. | Lahore to Peshawar: Punjab District Gazetteers of Gujranwala `in.ernet.dli.2015.281430`, Gujrat `in.ernet.dli.2015.35649`, Rawalpindi `in.ernet.dli.2015.35248` |
   | `route/karakoram-highway` | `road` | The Karakoram Highway | The road from Hasan Abdal through the Karakoram to the Khunjerab Pass. | Hasan Abdal to the Khunjerab Pass, Q217099: its article, and a study with an open licence |
   | `route/alexander-in-the-indus-lands` | `road` | Alexander in the Indus lands | The way of the army of Alexander from the Khyber hills to the sea, as Arrian and Curtius tell it. | McCrindle's English of Arrian and Curtius, `cu31924028252546`, by its pages |
   | `route/faxian-in-gandhara` | `pilgrim-route` | Faxian in Gandhara | The way of the Chinese pilgrim Faxian through Gandhara, as his book tells it. | A record of Buddhistic kingdoms, `recordofbuddhist00fahsuoft`, by its chapters |
   | `route/xuanzang-in-gandhara-and-sindh` | `pilgrim-route` | Xuanzang in Gandhara and Sindh | The way of the Chinese pilgrim Xuanzang through Gandhara, the Punjab and Sindh, as his book tells it. | Si-yu-ki, `siyukibuddhistre01hsuoft`, by its pages |
   | `route/makran-coast` | `road` | The Makran coast | The way along the coast of Balochistan, from Lasbela to the west. | Lasbela and Makran Gazetteers, `in.ernet.dli.2015.279673` and `in.ernet.dli.2015.279674` |
   | `route/debal-to-multan-711-to-713` | `road` | From Debal to Multan, 711 to 713 | The way of an Umayyad army from the coast of Sindh to Multan, as al-Baladhuri tells it. | al-Baladhuri in English, `originsofislamic02albauoft` |
   | `route/the-pilgrims-road-to-hinglaj` | `pilgrim-route` | The pilgrims' road to Hinglaj | The way of Hindu pilgrims through Las Bela to the shrine of Hinglaj. | Las Bela Gazetteer, `in.ernet.dli.2015.279673` |
   | `route/khyber-railway` | `railway` | The Khyber railway | The railway from Peshawar into the Khyber Pass. | Q30588087 and its article; the stations in their order |
   | `route/silk-roads` | `caravan-route` | Silk Roads | The roads of trade between China, India and the lands to the west, some of which ran through Taxila and Gilgit. | The stops in this land that Xuanzang's book, `siyukibuddhistre01hsuoft`, and the study of the Karakoram Highway name; `tie`: “One of these roads ran through Taxila.” |
   | `route/indus-steamers` | `sea-route` | Steamers on the Indus | The way of the river steamers on the Indus between Sukkur and Kotri. | Sukkur to Kotri: Gazetteer of the Province of Sind 1907, `in.ernet.dli.2015.181584` |
3. None of these books is in the harvest: “A book that is queued” of this folder's README says how its pages are read. A road that cannot be written so waits: name it in the pull request.
4. A line on the map is drawn only where a source has the line. Else the stops are points.
5. The number of an item goes into `ext` from its file (`wikidata/entities/`: Q191333, Q217099 and Q300701, the Grand Trunk Road, in `part-00000.jsonl.gz`; Q891257 in `part-00001.jsonl.gz`; Q30588087 in `part-00048.jsonl.gz`). A pass is not the road over it: Q191333 and Q891257 go into no `ext` when the item is the pass. **Each road carries `tie`,** the sentence that binds it to this land, with its source in `x.s.tie`, for example “The road runs from Peshawar to the Khyber Pass.” A stop alone does not bind it: without `tie`, an area or an edge to a place the road gets no page, and no check says so. `desc` is the sentence of the table, or what the source says; the account belongs to the order of the land in which most of its stops lie.
6. Add the steps to `ingest/order.json`: the importer `routes` and the list `routes`, both of the stage `routes`. The engine fixes the order of the stages: base, places, im, wikidata, objects, media, routes, library. So put them behind the last step of an earlier stage that is there, and before `library`. It does not matter whether P-06 has merged: when its step `media` comes later, it goes in front of `routes`. Import, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No name and no distance comes from al-Thurayya.
- The road of 711 to 713 uses the words of the frame: “Sindh in 711 and 712”.
- No camp, checkpoint or battle line of today is a stop.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a road crosses the Line of Control: give its stops on both sides with the Kashmir note, and draw no line of a border (decision E30 of the engine).

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py made route ingest/selected-routes` | at least 6 and at most 13; `proof.py made route ingest/routes` has those of Itiner-e |
| `for r in khyber-pass-road bolan-pass-road grand-trunk-road silk-roads karakoram-highway alexander-in-the-indus-lands faxian-in-gandhara xuanzang-in-gandhara-and-sindh makran-coast debal-to-multan-711-to-713 the-pilgrims-road-to-hinglaj khyber-railway indus-steamers; do if ! test -f dist/route/$r/index.html; then echo $r; fi; done`, after the build | prints only the roads that wait for a book, each named in the pull request |
| `python3 -I docs/work-orders/proof.py road ingest/selected/routes.json` | each road has three stops or more, each stop its `s`, and the distances show no jump back that the source does not tell |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the roads: stops, stops with a record, sources; the roads that wait and the book that each needs.
