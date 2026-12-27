# P-65 · The lines of the seven lands

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-05; P-09; the engine command `museum unit-lines` (the engine pull request “points of the slices”, not merged on 26 December 2026) |
| May run beside | every other order of group B; no other order of this group writes `ingest/unit-lines.json` |
| Model | Opus; the reader Sonnet |
| Size | 7 lands by 15 ages: 105 entries, counted from `units` of `schema/admin.json` and `chapters` of `schema/periods.json`. How many are lines and how many say “none” is what the command of step 2 prints |
| Second reader | yes: every line against its source, and every line on Gilgit-Baltistan and on Azad Jammu and Kashmir against the row “Jammu and Kashmir” of the frames |

## Goal

A visitor who opens the page of a land sees at each of the fifteen ages one sentence on what this museum holds there, with its source, or the plain sentence that it holds nothing yet. No age of a land is silent, and nothing is said that no record carries.

## Read

- The engine's contract of `ingest/unit-lines.json`, as that pull request brings it, and the check `places-complete` in `tools/check/launch.ts`: it asks each land for a line for every age, and without these lines `check:launch` never passes.
- `docs/engineering/05-editorial-frames.md`, section 2; “The Kashmir note”, “A text and its citations” and “Run an import” of this folder's README.

## Inputs

- The records of `data/` after P-09; the accounts that are written already; `schema/admin.json` (the keys of the lands: `gb`, `ajk`, `kp`, `ict`, `pb`, `ba`, `sd`); `schema/periods.json`.
- **The file that this order writes,** `ingest/unit-lines.json`: `{"v":1,"lines":{"<land>":{"<id of the age>":{"line":"…","src":"source/…","at":"<the place in the source>"}}}}`; an age of which the museum holds nothing has `{"none":true}`. Also `docs/work-orders/proof/P-65-reader.md`, and the records that the import changes.
- **Two finished lines,** from the texts and records of the slice; both belong to the land `pb`:

   ```json
   {"v":1,"lines":{"pb":{
     "period/the-mughals-and-the-rulers-of-sindh":{"line":"The emperor Akbar had the wall of the fort of Lahore built.","src":"source/wikidata","at":"Q613720"},
     "period/ghaznavids-and-ghurids":{"line":"Ali al-Hujwiri wrote a part, at least, of his book on Sufism, the Kashf al-Mahjub, while he lived in Lahore.","src":"source/nicholson-kashf-al-mahjub-1911","at":"the preface of the translator, page xx"}
   }}}
   ```

- Record class: `place`, the seven records of the lands; the lines come to them by the import, never by hand.

## Steps

1. Branch `wo/P-65-the-lines-of-the-lands` from `main`. Look that `node .engine/bin/museum.ts --help` names `unit-lines`. If it does not, this order waits. Look also that each of the seven records of the lands has `x.unit` with its key: without it `check:launch` says “has no record” of that land. If one lacks it, look for the answer to P-02's question in `docs/work-orders/QUESTIONS.md`.
2. `node .engine/bin/museum.ts unit-lines` prints, for each land and each age, the records that the museum holds. Keep the list in `$MUSEUM_WORK/unit-lines.txt`.
3. **One line for each land and age that has a record.** One sentence, at most 200 signs, that says what stood, happened, was made or was found **in this land in this age**. Take the record with the lowest number of importance; of two, the one with more sources in `src`; of two again, the first by the alphabet. The sentence rests on one place in one source, which was opened: `src` is the id of the source, `at` the item, the page or the article with its revision.
4. A record under a frame gives no line while another record is there. If it is the only one, the line is a dated sentence of the agreed core of its page, once both readers have passed that page; until then the entry is missing, and the pull request names it.
5. `node .engine/bin/museum.ts unit-lines --fill` writes `{"none":true}` where the museum holds no record. The page then says “This museum holds nothing for this age here yet.” Write that entry nowhere by hand, and never where a record exists.
6. The second reader opens the source of every line, one row each in `docs/work-orders/proof/P-65-reader.md`: land, age, line, source with its place, and last the answer. Repair.
7. Run the import as the contract says, `flags:lock`, check, build. Open `/area/<land>/` of all seven lands: fifteen ages, each with its line or that sentence.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The sentence tells the land and the age, and not the museum: no “best known”, no “important”, no “only”.
- The seven lands are equals. A land with many records gets one line for an age, as a land with one record does.
- A year stands in a line only when the source gives it. The line does not say that the land was empty, poor or without history where the museum holds nothing.
- For the lands `gb` and `ajk` the words of the row “Jammu and Kashmir” are used to the letter, and no line says what their status is.
- Lines are written once more when records come: P-71 and P-80 run the command again.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only record of a land and an age is contested and has no frame;
- the command counts a record to a land that the record's own source does not name: it is a repair of the record, and not of the line;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts unit-lines` | names no land and age that has a record and no line |
| `python3 -I docs/work-orders/proof.py lines` | “7 lands by 15 ages”, 0 faults: each line has at most 200 signs, a source that the museum has, and its place; the lines and the “none” are 105 together |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-65-reader.md 1` | one row for each line, 0 open |
| `node .engine/bin/museum.ts check:launch --list` piped to `grep -c -e 'has no line for' -e 'has no record'` | 0 |
| `for a in gilgit-baltistan azad-jammu-and-kashmir khyber-pakhtunkhwa islamabad-territory punjab balochistan sindh; do if ! test -f dist/area/$a/index.html; then echo $a; fi; done`, after the build | prints nothing |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the seven lands by the fifteen ages, with “line” or “none” in each field.
