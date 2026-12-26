# P-05 · Objects from the open collections

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-04; E-13 |
| May run beside | P-08, in its own files |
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
- Not to be touched: the object of the slice.

## Steps

1. Read the state and count the lines by source.
2. Write `ingest/objects.json`: `v` 1; `holders` ["met","walters","cleveland","aic","mia","smithsonian","wellcome"]; `units` ["chndm","saam","fsg"]; `penn-museum` and `nmnhanthro` stay off, because most of their rows have no picture and many name a grave.
3. `home`: "pakistan*", "gandhara*", "taxila", "sirkap", "peshawar", "swat", "buner", "charsadda", "mardan", "takht-i-bahi", "sahri bahlol", "jamalgarhi", "mohenjo-daro", "mohenjodaro", "harappa*", "chanhu-daro", "mehrgarh", "baluchistan", "balochistan", "sind", "sindh", "thatta", "hyderabad, sind", "karachi", "lahore", "multan", "sialkot", "bahawalpur", "chitral", "gilgit", "hunza", "baltistan". `elsewhere`: "afghan*", "iran*", "persia*", "iraq*", "turkey", "delhi", "agra", "rajasthan", "deccan", "kashmir", "nepal*", "tibet*", "china", "england", "france", "bangladesh". `not_the_country`: ["punjab hills", "hyderabad, deccan"].
4. “Mughal”, “Kashmir” and “Gandhara” alone are no place in Pakistan (the ground work's decision). “Gandhara” as a region gives the object its age and the tie “from the region of Gandhara, whose sites lie in today's Pakistan and Afghanistan”, and no `found_at`. About 253 of the 265 rows of the Walters say “Mughal” alone: they are counted and not imported.
5. `places`: one row for each word of `home` that is a town or a site, with the Q number read from the file of the harvest, for example Taxila Q156093, Harappa Q185562, Takht-i-Bahi Q117623, Chanhu-daro Q1062208, Lahore Q11739, Peshawar Q1113311, Multan Q185453.
6. One step for each holder in the order of `holders`, after `wikidata` in `ingest/order.json`. Plan, compare with the counts, import.
7. Read the list “things from graves” and the flags. Human remains from the cemeteries of the Indus cities are records in words, without a picture.
8. Read the ten objects with the longest provenance. The museum repeats the holder's words: “excavated”, “divided in 1947”, “purchased”, “gift of”. It never calls a thing a gift or a find of its own accord.
9. Second reader, repair, then the end of “Run an import”. The pictures wait for P-06.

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
| `wc -l data/object/*.jsonl` | at least 330 and at most 1,000 records; the number is named by holder |
| the second reader's table | 100 objects; every provenance sentence stands in the holder's record |
| `grep -L held_by` over the lines of `data/object/` | no object without `held_by` |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by holder: lines, records, `home`, `both`, `elsewhere`, `neither`, with a place, without a place.
