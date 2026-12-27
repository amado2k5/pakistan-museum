# P-55 · What was taken and what was divided

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-05; P-09; P-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/selected/fixed.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus writes; reader A is Opus and reader B is Sonnet, two agents that had no part in the text |
| Size | 5 pages and 2 cards; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the row, section 5 and section 7 of the frames |
| Second reader | yes, readers A and B for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A visitor can follow the finds of the Indus cities, the sculpture of Gandhara, the Koh-i-Noor and the relics from the ground to the place where they are kept today, in the words of those who hold them and of those who ask for them.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “What was taken and what was divided: the finds of the Indus cities, the sculpture of Gandhara, the Koh-i-Noor; human remains from the Indus cemeteries; relics of the Buddha”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: G.
   - The agreed core is taken from: each holder's statement; the agreement on the division of collections in 1947; seizure and return records.
   - Perspectives, in this order: Holder's statement, in the agreed core; Academic consensus; Official positions of Pakistan and India.
   - The museum's own words: excavated, divided in 1947, exported, smuggled, seized, returned.
   - Left to those who use them: "gift" for a thing surrendered; "saved"; "discovered".

- **Sources, by whose account they carry:** **The division:** the agreements between India and Pakistan, `in.ernet.dli.2015.35519`, read and cited; the annual reports of the Archaeological Survey; the holders' own pages: the National Museum at New Delhi and the National Museum of Pakistan. **Gandhara:** the records of P-05 with their provenance, by number; Lim 1970, `https://bulletin.rijksmuseum.nl/article/view/21107` (CC BY 4.0); The Rediscovery and Reception of Gandharan Art, `oapen-20.500.12657-58985`, read and cited; seizures and returns by the statement of the court or office that made them. **The Koh-i-Noor:** the treaty of Lahore of 1849; the statement of its holder (its site refuses our programs: ask the ground work); the papers in the table of labels. **Remains and relics:** the holders' statements; Marshall 1918 for Taxila; the annual report 1908-09, `in.ernet.dli.2015.35539`, for the casket of Peshawar. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | the Antiquities Act, the release of 2016 | no | official positions, each with its day |
  | Latif 1891 | no | the academic view |
  | the holders' statements | no | attributed and dated, in the core |
  | the statements of the four states | no | official positions |
  | Marshall 1918, Lim 1970, The Rediscovery and Reception of Gandharan Art, the annual reports | no | the academic view |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `event/the-division-of-the-finds-of-mohenjo-daro-in-1947` | `Academic consensus` | needed | the agreements between India and Pakistan, `in.ernet.dli.2015.35519`, with the annual reports of the Archaeological Survey |
  | `event/the-division-of-the-finds-of-mohenjo-daro-in-1947` | `Official position of Pakistan` | needed | **none known.** Wanted: a dated paper of Pakistan on the division. The page of 11 October 2016, `https://www.dawn.com/news/1289393/move-to-bring-dancing-girl-back-from-india`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `event/the-division-of-the-finds-of-mohenjo-daro-in-1947` | `Official position of India` | needed | **none known.** Wanted: a paper of India's government or of the National Museum at New Delhi on the division. Until then the gap sentence |
  | `topic/the-sculpture-of-gandhara-abroad` | `Academic consensus` | needed | The Rediscovery and Reception of Gandharan Art, `oapen-20.500.12657-58985`; Lim 1970, `https://bulletin.rijksmuseum.nl/article/view/21107` |
  | `topic/the-sculpture-of-gandhara-abroad` | `Official position of Pakistan` | needed | the Antiquities Act, 1975, section 26, on export, `https://khalidzafar.com/wp-content/files_mf/1527159296AntiquitiesAct1975.pdf`, a copy that is compared with the Pakistan Code |
  | `topic/the-sculpture-of-gandhara-abroad` | `Official position of India` | wished | **none known.** Wanted: a paper of India on the sculpture of Gandhara. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `object/the-koh-i-noor` | `Academic consensus` | needed | Latif 1891, `in.ernet.dli.2015.34649`: what it says of the stone |
  | `object/the-koh-i-noor` | `Official position of Afghanistan` | wished | **none known.** Wanted: a paper of an Afghan government on the stone. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `object/the-koh-i-noor` | `Official position of India` | needed | Ministry of Culture, 19 April 2016, in the copy `https://taxguru.in/corporate-law/govt-efforts-bring-kohinoor-diamond.html` |
  | `object/the-koh-i-noor` | `Official position of Iran` | wished | **none known.** Wanted: a paper of Iran's government on the stone. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `object/the-koh-i-noor` | `Official position of Pakistan` | needed | **none known.** Wanted: the letter of the Prime Minister of August 1976, or another dated paper of Pakistan. The page of 29 December 2006, `https://dawn.com/news/225486/bhutto-approached-uk-over-kohinoor-documents`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `topic/human-remains-from-the-indus-cemeteries` | `Academic consensus` | needed | the annual reports of the Archaeological Survey, by the page |
  | `topic/human-remains-from-the-indus-cemeteries` | `Official position of Pakistan` | needed | **none known.** Wanted: a paper of Pakistan's department of archaeology on the remains. Until then the gap sentence |
  | `topic/human-remains-from-the-indus-cemeteries` | `Official position of India` | wished | **none known.** Wanted: a paper of India, where a part of them is kept. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `topic/relics-of-the-buddha` | `Academic consensus` | needed | Marshall 1918, `cu31924024121125`; the annual report 1908-09, `in.ernet.dli.2015.35539` |
  | `topic/relics-of-the-buddha` | `Official position of Pakistan` | needed | **none known.** Wanted: a paper of Pakistan on the relics. Until then the gap sentence |
  | `topic/relics-of-the-buddha` | `Official position of India` | wished | **none known.** Wanted: a paper of India on the relics. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `topic/the-sculpture-of-gandhara-abroad`; `object/the-koh-i-noor` (one gap: `Official position of Pakistan`).
  - Waits: `event/the-division-of-the-finds-of-mohenjo-daro-in-1947` (`Official position of Pakistan`, `Official position of India`); `topic/human-remains-from-the-indus-cemeteries` (`Official position of Pakistan`); `topic/relics-of-the-buddha` (`Official position of Pakistan`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `x.frame` in `ingest/selected/fixed.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`; for the records that this order makes, `ingest/selected/collections-and-remains.json` with the step `{ "name": "collections-and-remains", "run": "selected", "stage": "library", "list": "collections-and-remains" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-55-collections-and-remains` from `main`. Open every source of “Inputs” and note the last page that was read. Ask `ground-work` at once for what “What is missing today” names. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked.
2. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. A `tie` is a sentence that a source says; `x.s.tie` names it. Without `tie`, an age, an area or an edge to a place a record gets no page, and no check says so. `flags` of each is `["contested","below-floor"]`: `contested` stays for good, `below-floor` goes out with the page (step “Reader A and reader B”).

   | `id` | `kind` | `label` | `desc` | What binds it to this land | The record |
   |---|---|---|---|---|---|
   | `event/the-division-of-the-finds-of-mohenjo-daro-in-1947` | `event` | The division of the finds of Mohenjo-daro in 1947 | The agreement by which India and Pakistan shared out the finds of the Indus cities. | `start` 1947 | by this order, in its own list |
   | `topic/the-sculpture-of-gandhara-abroad` | `history` | The sculpture of Gandhara in museums abroad | How sculpture from the sites of Gandhara came into museums abroad, as their records tell it. | `tie`: “It was found at sites that lie in today's Pakistan.” | by this order, in its own list |
   | `object/the-koh-i-noor` | `jewellery` | The Koh-i-Noor | A diamond that was at Lahore until 1849 and is kept in London. | `tie`: “The stone was at Lahore until 1849.” | by this order, in its own list |
   | `topic/human-remains-from-the-indus-cemeteries` | `subject` | Human remains from the cemeteries of the Indus cities | Where the remains of the people buried at the Indus cities are kept, and who asks for them. | `tie`: “The cemeteries of Harappa lie in the Punjab of Pakistan.” | by this order, in its own list |
   | `topic/relics-of-the-buddha` | `religion` | Relics of the Buddha from Taxila and Peshawar | Relics that excavators found at Taxila and near Peshawar, and where they were taken. | `tie`: “They were found at Taxila and near Peshawar.” | by this order, in its own list |

   **`x.frame`** of each record is the value of `frame` in step 3. Write it into the record's row in its list in the same commit as the frame, not earlier: `check frames` fails when one stands without the other.
3. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The labels stand in the order of the check. A wished account without a source is left out here; when the search finds one, its label returns to the place that the table of labels gives it. One needed account without a source keeps its label and has its one sentence; with two, the page waits and its row is **not** committed (“A framed page”, step 4). No other label is put in, and the order never changes. `Academic debate` becomes `Academic consensus` only when two sources say that scholars agree.

   ```json
   {
   "event/the-division-of-the-finds-of-mohenjo-daro-in-1947": {"frame": "taken-and-divided", "kind": "G", "labels": ["Academic consensus", "Official position of Pakistan", "Official position of India"], "left_to_others": ["gift", "saved", "discovered"], "way_out": "place/mohenjo-daro"},
   "topic/the-sculpture-of-gandhara-abroad": {"frame": "taken-and-divided", "kind": "G", "labels": ["Academic consensus", "Official position of Pakistan"], "left_to_others": ["gift", "saved", "discovered"], "way_out": "monument/takht-i-bahi"},
   "object/the-koh-i-noor": {"frame": "koh-i-noor", "kind": "G", "labels": ["Academic consensus", "Official position of India", "Official position of Pakistan"], "left_to_others": ["gift", "saved", "discovered"], "way_out": "monument/lahore-fort"},
   "topic/human-remains-from-the-indus-cemeteries": {"frame": "taken-and-divided", "kind": "G", "labels": ["Academic consensus", "Official position of Pakistan"], "left_to_others": ["gift", "saved", "discovered"], "way_out": "place/harappa"},
   "topic/relics-of-the-buddha": {"frame": "taken-and-divided", "kind": "G", "labels": ["Academic consensus", "Official position of Pakistan"], "left_to_others": ["gift", "saved", "discovered"], "way_out": "place/taxila"}
   }
   ```

4. **Write the pages,** each as “A framed page” says. Write the division of the finds first: it is the example page of kind G.

   **“Holder's statement”** is the first perspective of the row. It is no label. It stands in the agreed core, attributed and dated: “The museum in <city> states: …”, as the engine's method says of kind G (“the provenance as the holder states it”).

   **Iran:** section 5 of the frames asks for its position on the Koh-i-Noor, and section 1 does not list the state. No paper of Iran or of Afghanistan is known: both labels stay out of the page and the card, and the closing part and `open` of the card say that the museum has not read them. When a paper of Iran is found, add “Iran” to the line `Official position of <another state>` of section 1 in the same pull request.

   What Buddhist tradition tells of the relics stands on the page of the Buddha in Gandhara (P-54a); the page on the relics links to it.
5. **Write these cards** in `content/tensions/`, each in the shape of “The shape of a card” of this folder's README, and place them in `cards` of `site/data/pages.json`:

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `whose-is-the-koh-i-noor.json`, “Whose is the Koh-i-Noor” | the holder's statement, in `agreed`; the official position of India, and those of Pakistan, Afghanistan and Iran as soon as a paper of theirs is read | `object/the-koh-i-noor` |
   | `where-the-dancing-girl-belongs.json`, “Where the Dancing Girl belongs” | the agreement on the division of 1947, in `agreed`; the official positions of India and Pakistan, each as soon as its paper is read, in the order of the page on the division; without either the card waits | the record of the Dancing Girl (Q17008494) and the page on the division |

6. **Which pages go in.** Count for each page the needed accounts without a source. None or one, and two accounts or more with a source: the page goes in, and the one gap has its sentence. Two or more: the page waits as “A framed page”, step 4, says, and leaves nothing half done: `below-floor` and `contested` stay; no frame, no text, no `x.frame`, no `x.tensions`, no row in `ingest/frames.json` and no card is committed; one row in `docs/work-orders/QUESTIONS.md` holds the id of the page with its class and names the source that is wanted. The other pages are merged without it. A card of several pages goes in with the first of them, with the readings that have a source.
7. Reader A and reader B for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json` in the form of “A framed page”, step 10. In the same commit take `below-floor` out of the `flags` of each record whose page is read; `contested` stays. Import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- excavated, divided in 1947, exported, smuggled, seized, returned: each only when a document says it.
- “gift” for a thing surrendered, “saved” and “discovered” belong to those who use them.
- Human remains: words, no photograph, no link to a picture of them. The page says who asks for them and what has been answered.
- A dealer or a collector who may be living is not named, unless a judgment names them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's page has changed since the harvest: cite the page as read, with its day;
- an object of P-05 has a gap in its provenance after 1947: name the gap in the holder's words, and ask before calling it anything;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `node .engine/bin/museum.ts check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `python3 -I docs/work-orders/proof.py read event/the-division-of-the-finds-of-mohenjo-daro-in-1947 topic/the-sculpture-of-gandhara-abroad object/the-koh-i-noor topic/human-remains-from-the-indus-cemeteries topic/relics-of-the-buddha tension/whose-is-the-koh-i-noor tension/where-the-dancing-girl-belongs` | 0 without a line of two readers, or only pages that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-division-of-the-finds-of-mohenjo-daro-in-1947.md content/en/topic/the-sculpture-of-gandhara-abroad.md content/en/object/the-koh-i-noor.md content/en/topic/human-remains-from-the-indus-cemeteries.md content/en/topic/relics-of-the-buddha.md` | core 300 to 600 words; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-55-five.md 5 content/en/event/the-division-of-the-finds-of-mohenjo-daro-in-1947.md content/en/topic/the-sculpture-of-gandhara-abroad.md content/en/object/the-koh-i-noor.md content/en/topic/human-remains-from-the-indus-cemeteries.md content/en/topic/relics-of-the-buddha.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: the holder of the Koh-i-Noor and all four states of the row stand on the page or in its closing part, Iran and Afghanistan too. |
| `for p in event/the-division-of-the-finds-of-mohenjo-daro-in-1947 topic/the-sculpture-of-gandhara-abroad object/the-koh-i-noor topic/human-remains-from-the-indus-cemeteries topic/relics-of-the-buddha; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
