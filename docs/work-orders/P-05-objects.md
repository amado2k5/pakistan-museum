# P-05 · Objects from the open collections

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-04; E-13 |
| May run beside | P-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026: `met` 401 records and 400 pictures, `walters` 265 records, `aic` 57, `smithsonian` 3, `penn-museum` 1 file. Expected in all, from `sources-raw/open-museums-pakistan.md`: Cleveland 85, Penn more than 308, Chicago 58, Minneapolis 48, Wellcome 121; the Rijksmuseum was not tried. Records estimated: 500 to 1,000 |
| Second reader | yes: 100 objects chosen as every n-th, each against its holder's page; every sentence about where an object came from |

## Goal

The things of this land that stand in open collections abroad have their page, filed under the place that they come from. Each page says who keeps the thing and how it came there, in the holder's words.

## Read

- The engine's `contracts/objects.md`, whole: sections 4 (where an object comes from), 8 (what is left out) and 11 (settings).
- `docs/engineering/03-information-architecture.md`, sections 2.5, 2.14 and 2.16; `docs/engineering/05-editorial-frames.md`, the row “What was taken and what was divided”.
- `/Volumes/LaCie/pakistan-museum-raw/sources-raw/open-museums-pakistan.md`.

## Inputs

- Manifest sources: `met` (`metadata` 401, `image` 400), `walters` (`metadata` 265, `dump` 2), `aic` 57, `smithsonian` 3, all `cc0`; `penn-museum` 1 (`cc-by`); and Cleveland, Minneapolis and Wellcome when they have lines.
- Record classes: `object`, `media`, `holder`. Example, `data/object/selected-first-00.jsonl`: `object/portrait-of-raja-jagat-singh-of-nurpur`, with `["made_in","place/lahore",{"cert":"possibly"}]`, `["held_by","holder/cleveland-museum-of-art"]` and the facts of its provenance. The slice has no example of `media`: see the engine's `fixture/data/media/test-00.jsonl`.
- Not to be touched: the object of the slice, but for the step “One thing, one record”.
- **Files that this order writes:** `ingest/objects.json`; `ingest/order.json`; `ingest/selected/first.json`; `schema/former.json`; `site/check-pages.json`; the story that names the object; `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json`, `site/addresses.lock` and the records and reports that the import changes.

## Steps

1. Read the state and count the lines by source.
2. Write `ingest/objects.json`: `v` 1; `holders` ["met","walters","cleveland","aic","mia","smithsonian","wellcome"]; `units` ["chndm","saam","fsg"]; `penn-museum` and `nmnhanthro` stay off, because most of their rows have no picture and many name a grave.
3. `home`: "pakistan*", "gandhara*", "taxila", "sirkap", "peshawar", "swat", "buner", "charsadda", "mardan", "takht-i-bahi", "sahri bahlol", "jamalgarhi", "mohenjo-daro", "mohenjodaro", "harappa*", "chanhu-daro", "mehrgarh", "baluchistan", "balochistan", "sind", "sindh", "thatta", "hyderabad, sind", "karachi", "lahore", "multan", "sialkot", "bahawalpur", "chitral", "gilgit", "hunza", "baltistan". `elsewhere`: "afghan*", "iran*", "persia*", "iraq*", "turkey", "delhi", "agra", "rajasthan", "deccan", "kashmir", "nepal*", "tibet*", "china", "england", "france", "bangladesh". `not_the_country`: ["punjab hills", "hyderabad, deccan"].
4. “Mughal”, “Kashmir” and “Gandhara” alone are no place in Pakistan (the ground work's decision). “Gandhara” as a region gives the object its age and the tie “from the region of Gandhara, whose sites lie in today's Pakistan and Afghanistan”, and no `found_at`. About 253 of the 265 rows of the Walters say “Mughal” alone: they are counted and not imported.
5. `places`: rows `{ "word", "name", "id", "line" }`; `line` is the path of the file in which the item stands, and `name` its label there. All 21 were found on 26 December 2026 below `wikidata/entities/`: in `part-00000.jsonl.gz` Q5725, Q8660, Q11739, Q27212, Q117623, Q156093, Q185453, Q185562, Q242148 and Q318156; in `part-00001.jsonl.gz` Q609024, Q643883, Q993859 and Q1062208 (its label there is “Chāñhu-daro”); in `part-00002.jsonl.gz` Q1113311, Q1340954, Q1511531, Q1640079 and Q1642808; in `part-00014.jsonl.gz` Q6127550; in `part-00027.jsonl.gz` Q12126543. A further item is found by its title, because the number alone also stands in every item that names it: `zgrep -l '"title": "Q156093"' "$MUSEUM_RAW"/wikidata/entities/*.gz`, with the space after the colon. It reads 229 files, so give it some minutes. These rows and no others: Taxila Q156093, Sirkap Q1340954, Peshawar Q1113311, Charsadda Q1642808, Mardan Q993859, Takht-i-Bahi Q117623, Jamal Garhi Q6127550 (word `jamalgarhi`), Seri Bahlol Q1511531 (word `sahri bahlol`), Harappa Q185562, Chanhu-daro Q1062208, Mohenjo-daro Q5725 (words `mohenjo-daro` and `mohenjodaro`), Mehrgarh Q242148, Thatta Q27212, Hyderabad Q1640079 (word `hyderabad, sind`), Karachi Q8660, Lahore Q11739, Multan Q185453, Sialkot Q643883, Bahawalpur Q318156, Chitral Q12126543, Gilgit Q609024. The other words of `home` name a region: such an object gets its land where the holder's word says it, and no place. A further word that the plan lists more than five times is added in the same way, with its item. **The country itself has a row too:** `{ "word": "pakistan", "name": "Pakistan", "id": "Q843", "line": "wikidata/entities/part-00000.jsonl.gz" }` (read there on 27 December 2026). Without it a thing of which the holder says only “Pakistan” has no edge to a place. These rows and no others: this one is one of them.
6. **One thing, one record.** The slice's `object/portrait-of-raja-jagat-singh-of-nurpur` is number 170834 of Cleveland, and the importer makes `object/cleveland-170834` of it. While Cleveland has no line in the harvest nothing is done. In the run that brings its line: take the slice's object out of `ingest/selected/first.json`, name the new id in the story (`:: see`) and in `site/check-pages.json`. **After** the import look that it has written the row `"object/portrait-of-raja-jagat-singh-of-nurpur": "object/cleveland-170834"` into `former` of `schema/former.json`, by holder and accession number. Write it by hand only if it is missing or leads elsewhere: `main` has published the old address, and the check `addresses` asks where it leads. Import again, and look that your row still stands.
7. **One step for all holders**, after `wikidata` in `ingest/order.json`: `{"name": "objects", "run": "objects", "stage": "objects"}`. It runs them in the order of `holders`; a step for each holder does not exist. Then follow the eleven steps of the engine's `contracts/objects.md`, section 12.1, in their order: plan, compare with the counts, import, the looks at the pictures, and the import again until it ends with exit 0. If the pinned engine has no section 12.1, its version is too old: stop and ask.
8. Read the list “things from graves” and the flags. Human remains from the cemeteries of the Indus cities are records in words, without a picture.
9. Read the ten objects with the longest provenance. The museum repeats the holder's words: “excavated”, “divided in 1947”, “purchased”, “gift of”. It never calls a thing a gift or a find of its own accord.
10. Second reader, repair, then the end of “Run an import”. The pictures wait for P-06.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No picture is copied from the Rijksmuseum or the Smithsonian; the Victoria and Albert Museum is a link only.
- The pictures of Wellcome's records of the plague of 1897 are off: people in distress.
- Princeton is held by the ground work.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's record calls a thing human remains and shows it;
- a holder states that a thing was asked back or returned: note it for P-55.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py made object ingest/objects` | at least 330 and at most 1,000 records; the number is named by holder |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-05-reader.md 100` | 100 rows, 0 open: object, sentence on its provenance, the holder's words, and last the answer |
| `python3 -I docs/work-orders/proof.py made object ingest/objects without=held_by` | 0 |
| `cat data/object/*.jsonl` piped to `grep -c -e object/cleveland-170834 -e portrait-of-raja-jagat-singh` | 1: one record of the portrait |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by holder: lines, records, `home`, `both`, `elsewhere`, `neither`, with a place, without a place.
