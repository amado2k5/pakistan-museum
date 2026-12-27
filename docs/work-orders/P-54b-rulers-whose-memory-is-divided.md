# P-54b · Sindh in 711 and 712, Mahmud of Ghazni, Aurangzeb, Ranjit Singh

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/selected/fixed.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus writes; reader A is Opus and reader B is Sonnet, two agents that had no part in the text |
| Size | 4 pages and 2 cards; the core of each 400 to 600 words, each account 100 to 200 words. Counted from the row and section 5 of the frames |
| Second reader | yes, readers A and B for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Four rulers and moments that divide their readers are told by the earliest books, each with its date and its distance from the events. The visitor sees what was built, taxed, destroyed and endowed, and who remembers it how.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “Sindh in 711 and 712; Mahmud of Ghazni; Aurangzeb; Ranjit Singh”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E and A.
   - The agreed core is taken from: the early chronicles, each with its date and distance from the events.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; Sindhi, Hindu and Sikh accounts; Official position of Pakistan as its textbooks give it.
   - The museum's own words: conquered, taxed, built, destroyed, endowed.
   - Left to those who use them: "first Pakistani"; "invader"; "liberator"; "idol-breaker" as praise or blame.

- **Sources, by whose account they carry:** **711 and 712:** al-Baladhuri, `FutuhAlBoldan` and `originsofislamic02albauoft`; the Chachnama in English, `in.ernet.dli.2015.285133`, and its extracts on Zenodo, 16140704 and 16211689; Elliot and Dowson, `cu31924024066593`. **Mahmud:** al-Biruni in Sachau's English, `alberunisindiaac01biru`; Juzjani, `in.ernet.dli.2015.23988`. **Aurangzeb:** the chronicles in Elliot and Dowson's later volumes (ask for them); Latif 1891, `in.ernet.dli.2015.34649`; Macauliffe 1909 for the Sikh account of Guru Tegh Bahadur. **Ranjit Singh:** Osborne 1840, `courtcampofrunje00osboiala`; Shahamat Ali 1847, `sikhsafghansinco00shahrich`; Latif 1891; Ahmed 2024 on Sikh buildings in Lahore, `https://journals.umt.edu.pk/index.php/JAABE/article/view/4206` (CC BY 4.0). **Pakistan's textbooks:** a textbook with its year and page; the ground work has none: ask, and until then say that it is missing. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | Teja Singh 1922 | yes | a Sikh author, for the passages on Ranjit Singh |
  | al-Baladhuri, Juzjani, the Chachnama | yes | Muslim authors, for “As Sunni tradition tells it”, each with its translator, its year and its distance from the event |
  | the chronicles in Elliot and Dowson | yes | the chronicle's words, with the editors named; never the editors' own |
  | al-Biruni in Sachau | no | a scholar from outside on the Hindus: the academic view or the core |
  | Macauliffe 1909 | no | an officer from outside; a Sikh text that he prints counts, with Macauliffe named |
  | Osborne 1840, Shahamat Ali 1847 | no | travellers with a British mission |
  | Latif 1891, Ahmed 2024 | no | the academic view |
  | a textbook of Pakistan | no | an official position |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `event/sindh-in-711-and-712` | `As Sunni tradition tells it` | needed | al-Baladhuri, `originsofislamic02albauoft`; the Chachnama, `in.ernet.dli.2015.285133` |
  | `event/sindh-in-711-and-712` | `Academic debate` | needed | **none known.** Wanted: a scholar with an open text: the article “Čač-nāma” of the Encyclopaedia Iranica refuses our programs. Until then the gap sentence |
  | `event/sindh-in-711-and-712` | `The Sindhi community's own account` | needed | **none known.** Wanted: a Sindhi author on Dahir and Aror, for example G. M. Syed, whose words we have not read. Until then the gap sentence |
  | `event/sindh-in-711-and-712` | `The Hindu community's own account` | wished | **none known.** Wanted: a Hindu author on 711. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `event/sindh-in-711-and-712` | `Official position of Pakistan` | needed | **none known.** Wanted: a textbook of Pakistan with its year and page. Until then the gap sentence |
  | `person/mahmud-of-ghazni` | `As Sunni tradition tells it` | needed | Juzjani, `in.ernet.dli.2015.23988` |
  | `person/mahmud-of-ghazni` | `Academic debate` | needed | al-Biruni in Sachau, `alberunisindiaac01biru` |
  | `person/mahmud-of-ghazni` | `The Hindu community's own account` | needed | **none known.** Wanted: a Hindu author on the raids. Until then the gap sentence |
  | `person/mahmud-of-ghazni` | `Official position of Pakistan` | wished | **none known.** Wanted: a textbook of Pakistan with its year and page. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `person/aurangzeb` | `As Sunni tradition tells it` | needed | **none known.** Wanted: a chronicle of the reign: a later volume of Elliot and Dowson. Until then the gap sentence |
  | `person/aurangzeb` | `Academic debate` | needed | Latif 1891, `in.ernet.dli.2015.34649` |
  | `person/aurangzeb` | `The Hindu community's own account` | needed | **none known.** Wanted: a Hindu author on the reign. Until then the gap sentence |
  | `person/aurangzeb` | `The Sikh community's own account` | needed | the Sikh texts on Guru Tegh Bahadur in Macauliffe 1909, `thesikhreligion01macauoft` |
  | `person/aurangzeb` | `Official position of Pakistan` | wished | **none known.** Wanted: a textbook of Pakistan with its year and page. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `person/ranjit-singh` | `As Sunni tradition tells it` | needed | **none known.** Wanted: a Muslim chronicle or author of Lahore on the reign. Until then the gap sentence |
  | `person/ranjit-singh` | `Academic debate` | needed | Latif 1891; Ahmed 2024, `https://journals.umt.edu.pk/index.php/JAABE/article/view/4206` |
  | `person/ranjit-singh` | `The Hindu community's own account` | wished | **none known.** Wanted: a Hindu author on the reign. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `person/ranjit-singh` | `The Sikh community's own account` | needed | Teja Singh 1922, `gurdwarareformmo00singrich`: the passages on Ranjit Singh and the gurdwaras |
  | `person/ranjit-singh` | `Official position of Pakistan` | wished | **none known.** Wanted: a textbook of Pakistan with its year and page. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `person/mahmud-of-ghazni` (one gap: `The Hindu community's own account`); `person/ranjit-singh` (one gap: `As Sunni tradition tells it`).
  - Waits: `event/sindh-in-711-and-712` (`Academic debate`, `The Sindhi community's own account`, `Official position of Pakistan`); `person/aurangzeb` (`As Sunni tradition tells it`, `The Hindu community's own account`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `x.frame` in `ingest/selected/fixed.json`; `ingest/frames.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`; for the records that this order makes, `ingest/selected/rulers-whose-memory-is-divided.json` with the step `{ "name": "rulers-whose-memory-is-divided", "run": "selected", "stage": "library", "list": "rulers-whose-memory-is-divided" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-54b-rulers-whose-memory-is-divided` from `main`. Open every source of “Inputs” and note the last page that was read. Ask `ground-work` at once for what “What is missing today” names. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked.
2. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. A `tie` is a sentence that a source says; `x.s.tie` names it. Without `tie`, an age, an area or an edge to a place a record gets no page, and no check says so. `flags` of each is `["contested","below-floor"]`: `contested` stays for good, `below-floor` goes out with the page (step “Reader A and reader B”).

   | `id` | `kind` | `label` | `desc` | What binds it to this land | The record |
   |---|---|---|---|---|---|
   | `event/sindh-in-711-and-712` | `event` | Sindh in 711 and 712 | The campaign of an Umayyad army in Sindh, from the coast to Aror and Multan. | `start` 711, `end` 712 | in `ingest/selected/fixed.json` since P-04 |
   | `person/mahmud-of-ghazni` | `person` | Mahmud of Ghazni | as the importer gives it | the years of the life, from Q189271 | made by the importer (P-04); its frame goes into `ingest/frames.json`, see below |
   | `person/aurangzeb` | `person` | Aurangzeb | as the importer gives it | the years of the life, from Q485547 | made by the importer (P-04); its frame goes into `ingest/frames.json`, see below |
   | `person/ranjit-singh` | `person` | Ranjit Singh | as the importer gives it | the years of the life, from Q332620 | made by the importer (P-04); its frame goes into `ingest/frames.json`, see below |

   **`x.frame`** of each record is the value of `frame` in step 3. Write it into the record's row in its list in the same commit as the frame, not earlier: `check frames` fails when one stands without the other. A person that the importer made has no such row: its frame stands in `ingest/frames.json`. Write there, in the commit of the frames: `{"person/mahmud-of-ghazni":"sindh-711-and-divided-memories","person/aurangzeb":"sindh-711-and-divided-memories","person/ranjit-singh":"sindh-711-and-divided-memories"}`, each under the id that its record has (“Ids that an importer makes” of this folder's README). Then import: the ingest writes `x.frame`, and the flag `below-floor` until both readers' line stands. After the line, import once more, and look that the flag is gone. An id without a record, or a frame that `schema/perspectives.json` does not know, stops the run.
3. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The labels stand in the order of the check. A wished account without a source is left out here; when the search finds one, its label returns to the place that the table of labels gives it. One needed account without a source keeps its label and has its one sentence; with two, the page waits and its row is **not** committed (“A framed page”, step 4). No other label is put in, and the order never changes. `Academic debate` becomes `Academic consensus` only when two sources say that scholars agree.

   ```json
   {
   "event/sindh-in-711-and-712": {"frame": "sindh-711-and-divided-memories", "kind": "E", "order": "islamic", "labels": ["As Sunni tradition tells it", "Academic debate", "The Sindhi community's own account", "Official position of Pakistan"], "left_to_others": ["first Pakistani", "invader", "liberator", "idol-breaker"], "way_out": "monument/grand-mosque-banbhore"},
   "person/mahmud-of-ghazni": {"frame": "sindh-711-and-divided-memories", "kind": "E", "order": "islamic", "labels": ["As Sunni tradition tells it", "Academic debate", "The Hindu community's own account"], "left_to_others": ["first Pakistani", "invader", "liberator", "idol-breaker"], "way_out": "period/ghaznavids-and-ghurids"},
   "person/aurangzeb": {"frame": "sindh-711-and-divided-memories", "kind": "E", "order": "islamic", "labels": ["As Sunni tradition tells it", "Academic debate", "The Hindu community's own account", "The Sikh community's own account"], "left_to_others": ["first Pakistani", "invader", "liberator", "idol-breaker"], "way_out": "monument/badshahi-mosque"},
   "person/ranjit-singh": {"frame": "sindh-711-and-divided-memories", "kind": "E", "order": "islamic", "labels": ["As Sunni tradition tells it", "Academic debate", "The Sikh community's own account"], "left_to_others": ["first Pakistani", "invader", "liberator", "idol-breaker"], "way_out": "monument/samadhi-of-ranjit-singh"}
   }
   ```

4. **Write the pages,** each as “A framed page” says. The row says “E and A”: the first letter is the kind of the record (decision E28 of the engine), so all four are written as kind E, with the order `islamic`. They keep the usual look (`docs/engineering/03-information-architecture.md`, section 2.20). The position of Pakistan is the one that its textbooks give, with the year and the page of the book. The page on Mahmud has no Sindhi label: the row's communities stand on it as far as the sources of the raids name them.
5. **Write these cards** in `content/tensions/`, each in the shape of “The shape of a card” of this folder's README, and place them in `cards` of `site/data/pages.json`:

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `sindh-in-711-and-712.json`, “Sindh in 711 and 712: whose story is told” | the early chronicles, in `agreed`; `Academic debate`; `The Sindhi community's own account`; `Official position of Pakistan` as its textbooks give it | the event and `period/arab-sindh-and-multan` |
   | `was-ranjit-singhs-kingdom-tolerant.json`, “Was Ranjit Singh's kingdom tolerant” | the Persian chronicles of Lahore, in `agreed`; `Academic debate`; `The Sikh community's own account` | `person/ranjit-singh` |

6. **Which pages go in.** Count for each page the needed accounts without a source. None or one, and two accounts or more with a source: the page goes in, and the one gap has its sentence. Two or more: the page waits as “A framed page”, step 4, says, and leaves nothing half done: `below-floor` and `contested` stay; no frame, no text, no `x.frame`, no `x.tensions`, no row in `ingest/frames.json` and no card is committed; one row in `docs/work-orders/QUESTIONS.md` holds the id of the page with its class and names the source that is wanted. The other pages are merged without it. A card of several pages goes in with the first of them, with the readings that have a source.
7. Reader A and reader B for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json` in the form of “A framed page”, step 10. In the same commit take `below-floor` out of the `flags` of each record whose page is read; `contested` stays. Import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- conquered, taxed, built, destroyed, endowed: each with what, where and the source that says it.
- “first Pakistani”, “invader”, “liberator” and “idol-breaker” belong to those who use them.
- A chronicle's number is that chronicle's number, with its distance from the event in years.
- Muhammad ibn al-Qasim is told by dated acts: no praise and no blame in the museum's voice.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a chronicle's passage exists only in an old English translation whose words judge: quote no judgment, name the edition;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `node .engine/bin/museum.ts check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `python3 -I docs/work-orders/proof.py read event/sindh-in-711-and-712 person/mahmud-of-ghazni person/aurangzeb person/ranjit-singh tension/sindh-in-711-and-712 tension/was-ranjit-singhs-kingdom-tolerant` | 0 without a line of two readers, or only pages that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/sindh-in-711-and-712.md content/en/person/mahmud-of-ghazni.md content/en/person/aurangzeb.md content/en/person/ranjit-singh.md` | core 400 to 600 words; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-54b-five.md 5 content/en/event/sindh-in-711-and-712.md content/en/person/mahmud-of-ghazni.md content/en/person/aurangzeb.md content/en/person/ranjit-singh.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a historian on the temples and mosques of Aurangzeb's reign is told with the main reason first and then the others, never only the half that one side quotes. |
| `for p in event/sindh-in-711-and-712 person/mahmud-of-ghazni person/aurangzeb person/ranjit-singh; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
