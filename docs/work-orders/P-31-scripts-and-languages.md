# P-31 · Scripts and languages

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-08 |
| May run beside | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl`, `museum.json` (`scripts` alone) and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus for the texts; Sonnet for the records |
| Size | 11 languages and 7 scripts: 17 new pages, because Urdu is done. Counted from the concept, section 6, and from the languages with an open text in `research-A.md`, section 6a |
| Second reader | no; each text in a script is compared with its source letter by letter by a second run of the writer |

## Goal

A visitor who speaks Sindhi, Balochi or Brahui finds the page of their language: where it is spoken, how it is written, real words in its own script, and its poets where the museum has them.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.6 and 2.12; `docs/engineering/01-concept.md`, section 6; `docs/engineering/04-design-system.md`, the typefaces.
- “A text and its citations” and “Records by hand” of this folder's README; `docs/work-orders/books-by-order.md`.

## Inputs

- **Languages:** Urdu Q1617 (done in the slice), Punjabi Q58635, Sindhi, Pashto Q58680, Balochi Q33049, Kashmiri Q33552, Persian, Arabic, Saraiki Q33902, Brahui Q33202, Balti Q33086, Palula Q2449549 is the twelfth only when its open dictionary has been imported (`zenodo` 7136169, held). Khowar Q938216, Burushaski Q216286, Shina and Torwali Q2665246 have a page only when a free text in the language is in the harvest on that day.
- **Scripts:** Kharoshthi, Brahmi, Sharada, Greek, Gurmukhi, the Arabic script in its two hands Nastaliq and Naskh, and the signs of the Indus cities.
- **Sources:** the Linguistic Survey, `in.ernet.dli.2015.32108`, `in.ernet.dli.2015.32109`, `in.ernet.dli.2015.224580`; Trumpp's Sindhi grammar `grammarofsindhil00trum`; Raverty's Pashto dictionary `in.ernet.dli.2015.108705`; Jukes 1900 for Saraiki, `204912920SaraikiDictionary`; Dames's Balochi text book `textbookofbaloch00damerich`; Bray's Brahui language `in.ernet.dli.2015.13132`; the Brahui corpus (`huggingface`, held, CC BY 4.0); the Pashto sets (`mendeley` and `zenodo` 25469680, held, CC BY 4.0); Liljegren's grammar and dictionary of Palula (CC BY 4.0); St Matthew in Balti 1908, `stmatthewinbalti00brit`; Konow 1929 `in.ernet.dli.2015.32007` for Kharoshthi; Hultzsch 1925 for the edicts; CLEAR Global's table for numbers of speakers (`hdx`, held). A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- Record class: `topic`, kinds `language` and `script`. Example: `topic/urdu` in `data/topic/selected-first-00.jsonl`, `content/en/topic/urdu.md`. The slice has no example of the kind `script`: see the engine's `docs/engineering/02-architecture.md`, section 5.
- **Files that this order writes:** `ingest/selected/languages.json` and its step; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `content/en/topic/<slug>.md`; typefaces in `site/fonts/`, only when `ground-work` has brought one; `scripts` of `museum.json`; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-31-scripts-and-languages` from `main`. Write the records by hand, `imp` 2, with the words of this table; `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. Where the import of P-04 made a record of the same language or script, keep its id and write the text for it: one subject has one record. The number of an item goes into `ext` only from a file of the harvest that holds it.

   | `id` | `kind` | `label` | `desc` |
   |---|---|---|---|
   | `topic/punjabi` | `language` | Punjabi | The language of the Punjab, written here in Arabic letters and in India in Gurmukhi. |
   | `topic/sindhi` | `language` | Sindhi | The language of Sindh, written here in an Arabic script with letters of its own. |
   | `topic/pashto` | `language` | Pashto | An Iranian language of Pakistan and Afghanistan. |
   | `topic/balochi` | `language` | Balochi | An Iranian language of Balochistan and of the lands beside it. |
   | `topic/kashmiri` | `language` | Kashmiri | The language of the valley of Kashmir. |
   | `topic/persian` | `language` | Persian | An Iranian language in which courts and poets of this land wrote for centuries. |
   | `topic/arabic` | `language` | Arabic | The language of the Quran and of the oldest mosque inscriptions of this land. |
   | `topic/saraiki` | `language` | Saraiki | A language of the south of the Punjab and of the lands beside it. |
   | `topic/brahui` | `language` | Brahui | A Dravidian language of Balochistan. |
   | `topic/balti` | `language` | Balti | A Tibetic language of Baltistan. |
   | `topic/kharoshthi` | `script` | Kharoshthi | A script of ancient Gandhara, written from right to left. |
   | `topic/brahmi` | `script` | Brahmi | A script of ancient India from which many scripts of South Asia come. |
   | `topic/sharada` | `script` | Sharada | A script of Kashmir and of the lands around it. |
   | `topic/greek-script` | `script` | The Greek script | The letters on the coins of the Greek kings of Gandhara and the Punjab. |
   | `topic/gurmukhi` | `script` | Gurmukhi | The script of the Sikh scripture, in which Punjabi is written in India. |
   | `topic/arabic-script` | `script` | The Arabic script | The script of Arabic, in which most languages of Pakistan are written today. |
   | `topic/indus-signs` | `script` | The signs of the Indus cities | The signs on the seals and pots of the Indus cities, for which no reading is agreed. |

   Two are shared subjects of the registry (“The shared subjects” of this folder's README). **`topic/kharoshthi`** has its home here. **`topic/arabic-script`** has its home in islam.museum: if P-03 brought the record, keep it as it is; if not, make it with `own` `"im"`. Its text here tells of this land alone: Nastaliq and Naskh, and the letters that Urdu, Sindhi, Pashto and Balochi added.

   Every record also has its names, `written_in`, places with their source, and **`tie`** with its source in `x.s.tie`. For a language as `topic/urdu` of the slice has it: “Wikidata names Pakistan among the countries of this language.”, or, where Wikidata does not, the sentence of the source that ties it (“Inscriptions of Lahore are in Persian.”). For a script: “An inscription in this script stands at <place>.” Without `tie` or an edge to a place a topic gets no page, and no check says so.
2. **The text of each language,** 250 to 500 words, five citations: “Where it is spoken”, with a number, its counter and its year; “How it is written”; its first known texts; “Its words for the things of this museum”: five to ten words (house, river, bread, book, mosque, seal, well, wheel), each from a dictionary with its page, in its own script and in Latin letters. No origin myth, no rank, no “dialect” as a judgment.
3. An empty list has the sentence of the information architecture: “This museum has no <poets, verse, words> in <language> yet.”
4. **The text of each script,** 200 to 400 words: when and where it is attested in this land, its direction, five letters or signs with their sound, one real line with its reading and its translation (in Latin letters where step 6 has no typeface), from an inscription that the museum has a source for.
5. **The signs of the Indus cities:** what they are, how many inscriptions are known and who counted, that nobody reads them. The signs appear only as part of an object's picture. No sign is typed. The card “What the Indus signs say” of P-12 stands here too.
6. **Typefaces.** Use the files that are there, by the table “Typefaces” of this folder's README, and add none: Noto Nastaliq Urdu for Urdu, Lateef for Arabic, Persian, Sindhi, Pashto and Balochi, Noto Sans Gurmukhi for Gurmukhi. Kashmiri is set in Nastaliq when `node .engine/bin/museum.ts check:built fonts` finds all its letters there, and else in Lateef. For Devanagari, Kharoshthi, Brahmi, Sharada and Greek no file is there: the page of the script gives its letters by name and sound in words, and its line in Latin letters, and says that the signs can be seen on the object's picture. Ask `ground-work` once for the five faces of that table. When one has come with its licence text, `node .engine/bin/museum.ts fonts:subset`, and the signs go in.
7. Compare every string in a script with its source, letter by letter, in a second run after an hour or on another day; write each string into the table of `docs/work-orders/proof/P-31-strings.md`: page, string, reading, source with page, first comparison, second comparison.
8. Build; look at every page at 390 and 1440 pixels: no letter is cut, no box stands for a letter, Nastaliq has its line height.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No word, letter or translation comes from memory. A word without a dictionary's page is left out.
- The number of speakers has its counter and its year; the census and a survey may differ, and both stand.
- Hindko, Pahari and Saraiki: who calls them languages and who calls them dialects is attributed.
- The Bible of a mission society is a specimen of a script and a language: say who printed it and why.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a typeface lacks a letter that a source prints;
- a free data set names no source for its words;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py made topic ingest/selected-languages kind=language`, and the same with `kind=script` | 10 and 7, or fewer by those that P-03 or P-04 made, each named in the pull request |
| `for s in urdu punjabi sindhi pashto balochi kashmiri persian arabic saraiki brahui balti; do if ! test -f dist/tongue/$s/index.html; then echo $s; fi; done; for s in kharoshthi brahmi sharada greek-script gurmukhi arabic-script indus-signs; do if ! test -f dist/topic/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The slugs are those of the table; where P-04 made the record, use its id |
| `python3 -I docs/work-orders/proof.py words 250-500 content/en/topic/{punjabi,sindhi,pashto,balochi,kashmiri,persian,arabic,saraiki,brahui,balti}.md`, and `python3 -I docs/work-orders/proof.py words 200-400 content/en/topic/{kharoshthi,brahmi,sharada,greek-script,gurmukhi,arabic-script,indus-signs}.md` | nothing is outside; fewer than 17 texts only with the reason for each. `content/en/topic/urdu.md` of the slice stays as it is |
| `python3 -I docs/work-orders/proof.py shared P-31` | 0 missing |
| `node .engine/bin/museum.ts check:built fonts`, after the build | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-31-strings.md 55` | 0 open: each string has its source with a page and both comparisons |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of languages and scripts with words, sources, face; what waits for a free text.
