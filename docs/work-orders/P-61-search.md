# P-61 · Search

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-31 for the names of languages |
| May run beside | every other order of group B; it changes `schema/search.json` and `schema/search-guides.json`, which no other order touches |
| Model | Sonnet |
| Size | 50 guides, 12 typed queries and 40 known people (`floors` of `museum.json`), and a list of 200 questions |
| Second reader | no |

## Goal

Whoever types a name finds it: “Lahore”, “لاہور”, “ਲਾਹੌਰ”, “Mohenjo Daro”, “Moenjodaro”, “mohenjodaro”. A question that the museum cannot answer gets an honest sentence.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.23: the exact words of each state; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8.
- The engine's `docs/engineering/02-architecture.md`, the rows on search and guides.

## Inputs

- `schema/search.json` (the slice's folds), `schema/search-guides.json` (does not exist yet; shape in the engine's `fixture/schema/search-guides.json`: `guides`, `first`, `start`, `typed`).
- The records of P-02 to P-09 and their names; `floors.guides` 50, `floors.typed_queries` 12, `floors.start_people` 40.
- **Example** of a row of the 200: `| لاہور | Arabic, Urdu | a town | place/lahore | place/lahore | came-first |`; of a guide: the engine's `fixture/schema/search-guides.json`.
- Not to be touched: the engine's search index and `site/scripts/find.js`, except by a repair that a check asks for.
- **Files that this order writes:** `docs/work-orders/search-200.md`; `docs/work-orders/proof/P-61-search.mjs`; `schema/search.json`; `schema/search-guides.json`.

## Steps

1. Branch `wo/P-61-search` from `main`.
2. Write `docs/work-orders/search-200.md`: one table with 200 questions as people ask them: the words, script and language, the kind, the id of the page that must be the first answer (“none” where the museum has nothing), the id that came first, and last the verdict: `came-first`, `rightly-none`, or the reason of the miss. At least 60 in the Arabic script (Urdu, Shahmukhi, Sindhi, Pashto, Balochi), 15 in Gurmukhi, 40 with and without diacritics, 25 old or English spellings (Moultan, Scinde, Cutchi, Rawul Pindee), 20 villages and small towns, 10 that must find nothing: invented words, or sights of another continent such as the Colosseum. No row holds a person, a group or an organisation that the museum does not have.
3. Spellings that are one go into `schema/search.json`: `y`/`i`, `w`/`v`, `ee`/`i`, `oo`/`u`, `q`/`k`, `kh`/`x`, hyphens and spaces, `ā`/`a`; in the Arabic script ی/ي, ک/ك, ہ/ه, ھ, ں/ن and vowel signs. One fold at a time: run the 200 questions after each, and drop a fold that breaks an answer.
4. Write 50 guides into `schema/search-guides.json`: the words that people type, a plain title, and two to four pages. Every age, every land and every head word has one.
5. `first`: for each name that several records share (Multan, Kashmir, Punjab, Bukhari), the page that comes first, with a reason in the pull request.
6. `start.people`: 40 known people from at least ten ages and five lands, women among them, none under a frame. `typed`: 12 questions of the list, with their answers.
7. Write `docs/work-orders/proof/P-61-search.mjs`: it asks the names index of `dist/` with the functions that the engine's own check uses (`answer` and `lookup` of `site/scripts/search-keys.js`; pattern: `tools/check/search.ts`) and writes the last two columns. Run it on the built site, repair, and run it again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A word that a frame leaves to its users leads to the page of the subject, and is never the title or the first line of the answer.
- A question for a blocked organisation finds nothing, and no guide mentions that it was left out.
- No question of a real visitor is copied: the list is invented, and says so.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a private person who may be living is found by a name that the museum should not know;

## Done when

| Command | Result |
|---|---|
| `node docs/work-orders/proof/P-61-search.mjs`, then `python3 -I docs/work-orders/proof.py table docs/work-orders/search-200.md 200` | 200 rows, 0 open |
| `grep -c -e came-first -e rightly-none docs/work-orders/search-200.md` | 190 or more; the 10 that must find nothing are all right |
| `python3 -I -c "import json;d=json.load(open('schema/search-guides.json'));print(len(d['guides']),len(d['start']['people']),len(d['typed']))"` | 50 or more, 40 and 12 or more; `npm run check` refuses a guide that leads to no record |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the result by script and kind of question.
