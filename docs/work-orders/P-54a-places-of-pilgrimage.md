# P-54a · The Buddha in Gandhara, and the places of pilgrimage

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/selected/fixed.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus writes; reader A is Opus and reader B is Sonnet, two agents that had no part in the text |
| Size | 7 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the row; the shrine of Data Ganj Bakhsh at Lahore is done in the slice |
| Second reader | yes, readers A and B for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A pilgrim and a historian can read the same page about Nankana Sahib, Sehwan, Hinglaj or Takht-i-Bahi: what stands there, since when it is attested, and what each tradition tells of it, side by side.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “The Buddha in Gandhara; the birthplace of Guru Nanak; Hinglaj and Katas Raj”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E.
   - The agreed core is taken from: what stands at the place, and since when it is attested.
   - Perspectives, in this order: Academic consensus on the texts and the sites; As each tradition tells it.
   - The museum's own words: "is told", "pilgrims visit", "the inscription says".
   - Left to those who use them: "myth", "really", "proved", "idol".

2. **The row “The saints of Lahore, Multan, Sehwan and Pakpattan, and their shrines”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F.
   - The agreed core is taken from: what stands at the place, and since when it is attested.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; every other account: Sufi, Shi'i, and Hindu and Sikh where the saint is theirs too.
   - The museum's own words: "is told", "pilgrims visit", "the inscription says".
   - Left to those who use them: "myth", "really", "proved", "grave worship".

- **Sources, by whose account they carry:** **Nankana Sahib:** the Puratan Janam Sakhi 1926, `puratan-janam-sakhi`; Macauliffe 1909, `thesikhreligion01macauoft`; Bainiwal 2020, `https://www.mdpi.com/2077-1444/11/11/560`. **The Buddha:** Xuanzang, `siyukibuddhistre01hsuoft`, and Faxian, `recordofbuddhist00fahsuoft`, for what pilgrims were told at each place; Olivieri 2022, in the harvest: `$MUSEUM_RAW/articles/edizionicafoscari.unive.it/stoneyards-gandhara.pdf`; Foucher 1905. **Hinglaj:** the Hinglaj Puran 1905, `hinglaj-puran_202604`; the Las Bela gazetteer, `in.ernet.dli.2015.279673`. **Katas Raj:** the Archaeological Survey's reports; Cunningham 1871, `cu31924023029485`; an own account is wanted. **Multan:** the gazetteer 1902, `in.ernet.dli.2015.181748`; Epigraphia Indo-Moslemica 1921. **Sehwan:** the gazetteer of 1907, `in.ernet.dli.2015.181584`; Cousens 1929, `in.ernet.dli.2015.36039`. **Pakpattan:** the gazetteer of Montgomery 1900, `in.ernet.dli.2015.105623`; Temple's legends, `in.ernet.dli.2015.54803`. A tradition speaks through its own books: name each one that is missing. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | the Puratan Janam Sakhi | yes | a Sikh book |
  | Macauliffe 1909 | no | an officer from outside; the Sikh texts that he prints count, with Macauliffe named |
  | Bainiwal 2020, Olivieri 2022, Foucher 1905, Cunningham 1871, Cousens 1929, the Archaeological Survey, Epigraphia Indo-Moslemica | no | the academic view |
  | Xuanzang and Faxian | yes | Buddhist monks, for what they were told and saw, with the translator named |
  | the Hinglaj Puran 1905 | yes | a Hindu book |
  | the gazetteers | no | colonial officers; dates and measures only |
  | the legends in Temple | yes | the words of the singers, with Temple named; for the tradition to which the singer belongs |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `monument/gurdwara-janam-asthan` | `Academic consensus` | needed | Bainiwal 2020, `https://www.mdpi.com/2077-1444/11/11/560` |
  | `monument/gurdwara-janam-asthan` | `As Sikh tradition tells it` | needed | the Puratan Janam Sakhi, `puratan-janam-sakhi` |
  | `topic/the-buddha-in-gandhara` | `Academic consensus` | needed | Olivieri 2022; Foucher 1905 |
  | `topic/the-buddha-in-gandhara` | `As Buddhist tradition tells it` | needed | Xuanzang, `siyukibuddhistre01hsuoft`; Faxian, `recordofbuddhist00fahsuoft` |
  | `monument/hinglaj-mata` | `Academic consensus` | needed | **none known.** Wanted: a scholar on Hinglaj with a free text. Schaflechner, Hinglaj Devi, 2018, `https://academic.oup.com/book/5901`, did not open on 27 December 2026: the host asks for a bot check, and nobody passes one. Until then the gap sentence |
  | `monument/hinglaj-mata` | `As Hindu tradition tells it` | needed | the Hinglaj Puran 1905, `hinglaj-puran_202604` |
  | `monument/katas-raj` | `Academic consensus` | needed | Cunningham 1871, `cu31924023029485`; the reports of the Archaeological Survey |
  | `monument/katas-raj` | `As Hindu tradition tells it` | needed | **none known.** Wanted: a Hindu book or temple trust on Katas Raj. Until then the gap sentence |
  | `monument/shrine-of-baha-ud-din-zakariya` | `As Sunni tradition tells it` | wished | **none known.** Wanted: a Sunni book on the saint. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `monument/shrine-of-baha-ud-din-zakariya` | `Academic debate` | needed | Epigraphia Indo-Moslemica 1921 |
  | `monument/shrine-of-baha-ud-din-zakariya` | `As Sufi tradition tells it` | needed | **none known.** Wanted: a book of the Suhrawardi order, or a word of the keepers of the shrine. Until then the gap sentence |
  | `monument/shrine-of-lal-shahbaz-qalandar` | `As Sunni tradition tells it` | wished | **none known.** Wanted: a Sunni book on the saint. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `monument/shrine-of-lal-shahbaz-qalandar` | `Academic debate` | needed | Cousens 1929, `in.ernet.dli.2015.36039` |
  | `monument/shrine-of-lal-shahbaz-qalandar` | `As Sufi tradition tells it` | needed | **none known.** Wanted: a book of the shrine or of its keepers. Until then the gap sentence |
  | `monument/shrine-of-lal-shahbaz-qalandar` | `As Shi'i tradition tells it` | wished | **none known.** Wanted: a Shi'i book on the saint. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `monument/shrine-of-lal-shahbaz-qalandar` | `As Hindu tradition tells it` | wished | **none known.** Wanted: a Hindu word on the saint. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `monument/shrine-of-baba-farid` | `As Sunni tradition tells it` | wished | **none known.** Wanted: a Sunni book on the saint. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `monument/shrine-of-baba-farid` | `Academic debate` | needed | **none known.** Wanted: a scholar on the shrine with a free text. Until then the gap sentence |
  | `monument/shrine-of-baba-farid` | `As Sufi tradition tells it` | needed | **none known.** Wanted: a book of the Chishti order on the saint, for example the Jawahir-i Faridi. Until then the gap sentence |
  | `monument/shrine-of-baba-farid` | `As Sikh tradition tells it` | wished | **none known.** Wanted: the page on Pattan in the Puratan Janam Sakhi, `puratan-janam-sakhi`: the book opens, and nobody has found the page yet. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `monument/gurdwara-janam-asthan`; `topic/the-buddha-in-gandhara`.
  - Waits: `monument/hinglaj-mata` (`Academic consensus`); `monument/katas-raj` (`As Hindu tradition tells it`); `monument/shrine-of-baha-ud-din-zakariya` (`As Sufi tradition tells it`); `monument/shrine-of-lal-shahbaz-qalandar` (`As Sufi tradition tells it`); `monument/shrine-of-baba-farid` (`Academic debate`, `As Sufi tradition tells it`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `x.frame` in `ingest/selected/fixed.json`; `content/reviews/pages.json`; `site/addresses.lock`; for the records that this order makes, `ingest/selected/places-of-pilgrimage.json` with the step `{ "name": "places-of-pilgrimage", "run": "selected", "stage": "library", "list": "places-of-pilgrimage" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-54a-places-of-pilgrimage` from `main`. Open every source of “Inputs” and note the last page that was read. Ask `ground-work` at once for what “What is missing today” names. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked.
2. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. A `tie` is a sentence that a source says; `x.s.tie` names it. Without `tie`, an age, an area or an edge to a place a record gets no page, and no check says so. `flags` of each is `["contested","below-floor"]`: `contested` stays for good, `below-floor` goes out with the page (step “Reader A and reader B”).

   | `id` | `kind` | `label` | `desc` | What binds it to this land | The record |
   |---|---|---|---|---|---|
   | `monument/gurdwara-janam-asthan` | `shrine` | The birthplace of Guru Nanak at Nankana Sahib | The gurdwara at Nankana Sahib that Sikhs visit as the birthplace of Guru Nanak. | `["located_in","place/nankana-sahib"]` | in `ingest/selected/fixed.json` since P-04 |
   | `topic/the-buddha-in-gandhara` | `religion` | The Buddha in Gandhara | What was built and told of the Buddha at the sites of Gandhara. | `tie`: “The sites that this page names lie in today's Pakistan.” | by this order, in its own list |
   | `monument/hinglaj-mata` | `shrine` | Hinglaj | A shrine in a valley of Las Bela to which Hindu pilgrims walk. | `tie`: “Hinglaj lies in Balochistan.” | in `ingest/selected/fixed.json` since P-04 |
   | `monument/katas-raj` | `temple` | Katas Raj | A group of temples around a pool in the Salt Range. | `tie`: “Katas Raj lies in the Salt Range of the Punjab.” | in `ingest/selected/fixed.json` since P-04 |
   | `monument/shrine-of-baha-ud-din-zakariya` | `shrine` | Shrine of Baha-ud-din Zakariya | The shrine at Multan that people visit as the tomb of Baha-ud-din Zakariya. | `["located_in","place/multan"]` | in `ingest/selected/fixed.json` since P-04 |
   | `monument/shrine-of-lal-shahbaz-qalandar` | `shrine` | Shrine of Lal Shahbaz Qalandar | The shrine at Sehwan that people visit as the tomb of Lal Shahbaz Qalandar. | `["located_in","place/sehwan"]` | in `ingest/selected/fixed.json` since P-04 |
   | `monument/shrine-of-baba-farid` | `shrine` | Shrine of Baba Farid | The shrine at Pakpattan that people visit as the tomb of Baba Farid. | `tie`: “The shrine stands at Pakpattan in the Punjab.” | in `ingest/selected/fixed.json` since P-04 |

   **`x.frame`** of each record is the value of `frame` in step 3. Write it into the record's row in its list in the same commit as the frame, not earlier: `check frames` fails when one stands without the other.
3. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The labels stand in the order of the check. A wished account without a source is left out here; when the search finds one, its label returns to the place that the table of labels gives it. One needed account without a source keeps its label and has its one sentence; with two, the page waits and its row is **not** committed (“A framed page”, step 4). No other label is put in, and the order never changes. `Academic debate` becomes `Academic consensus` only when two sources say that scholars agree.

   ```json
   {
   "monument/gurdwara-janam-asthan": {"frame": "places-of-faith", "kind": "E", "order": "ancient", "labels": ["Academic consensus", "As Sikh tradition tells it"], "left_to_others": ["myth", "really", "proved", "idol"], "way_out": "place/nankana-sahib"},
   "topic/the-buddha-in-gandhara": {"frame": "places-of-faith", "kind": "E", "order": "ancient", "labels": ["Academic consensus", "As Buddhist tradition tells it"], "left_to_others": ["myth", "really", "proved", "idol"], "way_out": "monument/takht-i-bahi"},
   "monument/hinglaj-mata": {"frame": "places-of-faith", "kind": "E", "order": "ancient", "labels": ["Academic consensus", "As Hindu tradition tells it"], "left_to_others": ["myth", "really", "proved", "idol"], "way_out": "area/balochistan"},
   "monument/katas-raj": {"frame": "places-of-faith", "kind": "E", "order": "ancient", "labels": ["Academic consensus", "As Hindu tradition tells it"], "left_to_others": ["myth", "really", "proved", "idol"], "way_out": "area/punjab"},
   "monument/shrine-of-baha-ud-din-zakariya": {"frame": "saints-and-their-shrines", "kind": "F", "labels": ["Academic debate", "As Sufi tradition tells it"], "left_to_others": ["myth", "really", "proved", "grave worship"], "way_out": "place/multan"},
   "monument/shrine-of-lal-shahbaz-qalandar": {"frame": "saints-and-their-shrines", "kind": "F", "labels": ["Academic debate", "As Sufi tradition tells it"], "left_to_others": ["myth", "really", "proved", "grave worship"], "way_out": "place/sehwan"},
   "monument/shrine-of-baba-farid": {"frame": "saints-and-their-shrines", "kind": "F", "labels": ["Academic debate", "As Sufi tradition tells it"], "left_to_others": ["myth", "really", "proved", "grave worship"], "way_out": "area/punjab"}
   }
   ```

4. **Write the pages,** each as “A framed page” says. Write Nankana Sahib first: it is the example page of kind E. The three shrines are kind F, as the row on the saints and the slice's page have it. The persons of these pages have their own records: Q9441 is the Buddha, and `topic/the-buddha-in-gandhara` carries no number.
5. No tension card belongs to this order by section 5 of the frames.
6. **Which pages go in.** Count for each page the needed accounts without a source. None or one, and two accounts or more with a source: the page goes in, and the one gap has its sentence. Two or more: the page waits as “A framed page”, step 4, says, and leaves nothing half done: `below-floor` and `contested` stay; no frame, no text, no `x.frame`, no `x.tensions`, no row in `ingest/frames.json` and no card is committed; one row in `docs/work-orders/QUESTIONS.md` holds the id of the page with its class and names the source that is wanted. The other pages are merged without it. A card of several pages goes in with the first of them, with the readings that have a source.
7. Reader A and reader B for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json` in the form of “A framed page”, step 10. In the same commit take `below-floor` out of the `flags` of each record whose page is read; `contested` stays. Import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- “is told”, “pilgrims visit”, “the inscription says”. “myth”, “really”, “proved” and “idol” are not the museum's words.
- The attack on the shrine at Sehwan belongs to P-52: one dated line and the link once it is read.
- The verses of the Guru Granth Sahib are cited by page, and quoted only from a source whose licence covers the text.
- No picture of people at prayer whose faces can be known.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a tradition's holder is not the owner of the place today and the two disagree about it;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `node .engine/bin/museum.ts check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `python3 -I docs/work-orders/proof.py read monument/gurdwara-janam-asthan topic/the-buddha-in-gandhara monument/hinglaj-mata monument/katas-raj monument/shrine-of-baha-ud-din-zakariya monument/shrine-of-lal-shahbaz-qalandar monument/shrine-of-baba-farid` | 0 without a line of two readers, or only pages that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/monument/gurdwara-janam-asthan.md content/en/topic/the-buddha-in-gandhara.md content/en/monument/hinglaj-mata.md content/en/monument/katas-raj.md content/en/monument/shrine-of-baha-ud-din-zakariya.md content/en/monument/shrine-of-lal-shahbaz-qalandar.md content/en/monument/shrine-of-baba-farid.md` | core 300 to 600 words; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-54a-five.md 5 content/en/monument/gurdwara-janam-asthan.md content/en/topic/the-buddha-in-gandhara.md content/en/monument/hinglaj-mata.md content/en/monument/katas-raj.md content/en/monument/shrine-of-baha-ud-din-zakariya.md content/en/monument/shrine-of-lal-shahbaz-qalandar.md content/en/monument/shrine-of-baba-farid.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 5: what Xuanzang was told at a stupa stands as “in Beal's English of 1884”, or whatever edition was read, with its page. |
| `for p in monument/gurdwara-janam-asthan topic/the-buddha-in-gandhara monument/hinglaj-mata monument/katas-raj monument/shrine-of-baha-ud-din-zakariya monument/shrine-of-lal-shahbaz-qalandar monument/shrine-of-baba-farid; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
