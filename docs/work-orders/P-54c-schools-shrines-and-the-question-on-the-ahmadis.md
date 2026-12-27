# P-54c · Shi'i and Sunni, the schools, the shrines, and the question on the Ahmadis

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-09a; P-30d |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/selected/fixed.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus writes; reader A is Opus and reader B is Sonnet, two agents that had no part in the text |
| Size | 4 pages; the core of each 300 to 500 words, each account 100 to 200 words. Counted from the two rows |
| Second reader | yes, readers A and B for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A reader can learn what Muslims of this land differ on, from the books of each school and in its own name, without a word that ranks them.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “Shi'i and Sunni; Deobandi, Barelvi and Ahl-i Hadith; the Sufi shrines”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F.
   - The agreed core is taken from: dated events; the founding documents of the schools.
   - Perspectives, in this order: Sunni sources first; Academic consensus; Shi'i account; each school under its own name.
   - The museum's own words: founded, taught, visited, attacked.
   - Left to those who use them: "grave worship"; "innovation"; "Wahhabi" as an insult; "sectarian" as blame for one side.

2. **The row “The Ahmadis”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D and F.
   - The agreed core is taken from: The second amendment of 1974; the ordinance of 1984; court judgments.
   - Perspectives, in this order: On the page about the community (D): Ahmadi account in the community's own words; Academic consensus; the law of Pakistan stands in the agreed core, dated. On the question on which Muslims differ (F): Sunni sources first; Academic consensus; Ahmadi account.
   - The museum's own words: "the Ahmadiyya community"; "the constitution of Pakistan has classed Ahmadis as non-Muslims since 1974".
   - Left to those who use them: "Qadiani" and "Mirzai", which the law and some writers use and the community rejects; "sect"; "heretic".

- **Sources, by whose account they carry:** The founding documents of the schools, each by its own printed book with year and page: the ground work has none of them; ask for the free editions, and take care that no title or publisher is one that the hard block covers. Arabic, Persian and Urdu books of 1931 or later: citation only. Nicholson 1911, `kashfalmahjub00usmauoft`, for a Sufi book of this land; the slice's page of the shrine at Lahore. For the Ahmadis: the second amendment and the ordinance of 1984 in the Pakistan Code; the court judgments; `in.ernet.dli.2015.219408` and `in.ernet.dli.2015.215977`. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | Rizvi and Naqvi in Jafri 2023 | yes | for “As Shi'i tradition tells it”, with Jafri named |
  | Jafri 2023, Qadir 2018, Delage 2016 | no | the academic view |
  | al-Hujwiri in Nicholson 1911 | yes | for “As Sufi tradition tells it”, with Nicholson named; not for Nicholson's preface |
  | the Review of Religions 1902, The Teachings of Islam 1910 | yes | published by the Ahmadi community |
  | the constitution, the ordinance, the judgments | no | the law and the courts: the core |
  | a founding book of a school | yes | when the school printed it; none is in the harvest |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `topic/shii-and-sunni-in-pakistan` | `As Sunni tradition tells it` | needed | **none known.** Wanted: a founding book or a statement of a Sunni school. Until then the gap sentence |
  | `topic/shii-and-sunni-in-pakistan` | `Academic consensus` | needed | Mohammad Nabeel Jafri, “Orating Origins”, Critical Pakistan Studies 1 (2023), `https://www.cambridge.org/core/product/BE25B5ADC93582BBBE0732F7EC39F609/core-reader` (CC BY 4.0) |
  | `topic/shii-and-sunni-in-pakistan` | `As Shi'i tradition tells it` | needed | the speakers ʿAli Raza Rizvi and Shahenshah Naqvi of Karachi, whose words Jafri prints, with Jafri named (the same article) |
  | `topic/deobandi-barelvi-and-ahl-i-hadith` | `As Sunni tradition tells it` | needed | **none known.** Wanted: the founding book of each of the three schools. Until then the gap sentence |
  | `topic/deobandi-barelvi-and-ahl-i-hadith` | `Academic consensus` | needed | **none known.** Wanted: a scholar on the three schools with a free text. Until then the gap sentence |
  | `topic/the-sufi-shrines` | `As Sunni tradition tells it` | needed | **none known.** Wanted: a founding book of a Sunni school on visits to tombs. Until then the gap sentence |
  | `topic/the-sufi-shrines` | `Academic consensus` | needed | Rémy Delage, “L’espace du pèlerinage comme « territoire circulatoire »”, Les Cahiers d’Outre-Mer 274 (2016), `https://journals.openedition.org/com/7863` (CC BY-NC-ND 4.0), in French: a geographer: who comes to Sehwan, by which roads and for which feasts, and how Shi'is, wandering faqirs and others share the shrine |
  | `topic/the-sufi-shrines` | `As Sufi tradition tells it` | needed | al-Hujwiri in Nicholson 1911, `kashfalmahjub00usmauoft` |
  | `topic/the-sufi-shrines` | `As Shi'i tradition tells it` | wished | **none known.** Wanted: a Shi'i book on visits to tombs. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `topic/the-question-on-the-ahmadis` | `As Sunni tradition tells it` | needed | **none known.** Wanted: a book or a statement of a Sunni school. Until then the gap sentence |
  | `topic/the-question-on-the-ahmadis` | `Academic consensus` | needed | Ali Qadir, “Doors to the Imaginal”, Religions 9 (2018) 91, `https://www.mdpi.com/2077-1444/9/4/91` (CC BY 4.0): a scholar: sets the claims of the founder beside older Persian thought, and tells of the amendment of 1974 |
  | `topic/the-question-on-the-ahmadis` | `The Ahmadi community's own account` | needed | the Review of Religions 1902, `in.ernet.dli.2015.219408`; The Teachings of Islam 1910, `in.ernet.dli.2015.215977` |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `topic/shii-and-sunni-in-pakistan` (one gap: `As Sunni tradition tells it`); `topic/the-sufi-shrines` (one gap: `As Sunni tradition tells it`); `topic/the-question-on-the-ahmadis` (one gap: `As Sunni tradition tells it`).
  - Waits: `topic/deobandi-barelvi-and-ahl-i-hadith` (`As Sunni tradition tells it`, `Academic consensus`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `x.frame` in `ingest/selected/fixed.json`; `content/reviews/pages.json`; `site/addresses.lock`; for the records that this order makes, `ingest/selected/schools-shrines-and-the-question-on-the-ahmadis.json` with the step `{ "name": "schools-shrines-and-the-question-on-the-ahmadis", "run": "selected", "stage": "library", "list": "schools-shrines-and-the-question-on-the-ahmadis" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-54c-schools-shrines-and-the-question-on-the-ahmadis` from `main`. Open every source of “Inputs” and note the last page that was read. Ask `ground-work` at once for what “What is missing today” names. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked.
2. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. A `tie` is a sentence that a source says; `x.s.tie` names it. Without `tie`, an age, an area or an edge to a place a record gets no page, and no check says so. `flags` of each is `["contested","below-floor"]`: `contested` stays for good, `below-floor` goes out with the page (step “Reader A and reader B”).

   | `id` | `kind` | `label` | `desc` | What binds it to this land | The record |
   |---|---|---|---|---|---|
   | `topic/shii-and-sunni-in-pakistan` | `religion` | Shi'i and Sunni in this land | What Sunni and Shi'i Muslims of this land hold in common, and what they differ on. | `tie`: “Sunni and Shi'i Muslims live in Pakistan.” | by this order, in its own list |
   | `topic/deobandi-barelvi-and-ahl-i-hadith` | `religion` | Deobandi, Barelvi and Ahl-i Hadith | Three schools of Sunni Muslims in South Asia, and what each teaches in its own books. | `tie`: “The three schools have mosques in Pakistan.” | by this order, in its own list |
   | `topic/the-sufi-shrines` | `religion` | The Sufi shrines, and what Muslims say about visiting them | What Muslims of different schools say about visits to the tombs of Sufi saints. | `tie`: “The shrines that this page names stand in Pakistan.” | by this order, in its own list |
   | `topic/the-question-on-the-ahmadis` | `religion` | The question on which Muslims and the Ahmadiyya community differ | What Sunni sources and the Ahmadiyya community each say on the question that divides them. | `tie`: “The constitution of Pakistan speaks of this question since 1974.” | by this order, in its own list |

   **`x.frame`** of each record is the value of `frame` in step 3. Write it into the record's row in its list in the same commit as the frame, not earlier: `check frames` fails when one stands without the other.
3. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The labels stand in the order of the check. A wished account without a source is left out here; when the search finds one, its label returns to the place that the table of labels gives it. One needed account without a source keeps its label and has its one sentence; with two, the page waits and its row is **not** committed (“A framed page”, step 4). No other label is put in, and the order never changes. `Academic debate` becomes `Academic consensus` only when two sources say that scholars agree.

   ```json
   {
   "topic/shii-and-sunni-in-pakistan": {"frame": "schools-and-shrines", "kind": "F", "labels": ["As Sunni tradition tells it", "Academic consensus", "As Shi'i tradition tells it"], "left_to_others": ["grave worship", "innovation", "Wahhabi", "sectarian"], "way_out": "place/multan"},
   "topic/deobandi-barelvi-and-ahl-i-hadith": {"frame": "schools-and-shrines", "kind": "F", "labels": ["As Sunni tradition tells it", "Academic consensus"], "left_to_others": ["grave worship", "innovation", "Wahhabi", "sectarian"], "way_out": "area/punjab"},
   "topic/the-sufi-shrines": {"frame": "schools-and-shrines", "kind": "F", "labels": ["As Sunni tradition tells it", "Academic consensus", "As Sufi tradition tells it"], "left_to_others": ["grave worship", "innovation", "Wahhabi", "sectarian"], "way_out": "area/sindh"},
   "topic/the-question-on-the-ahmadis": {"frame": "ahmadis", "kind": "F", "labels": ["As Sunni tradition tells it", "Academic consensus", "The Ahmadi community's own account"], "left_to_others": ["Qadiani", "Mirzai", "sect", "heretic"], "way_out": "area/punjab"}
   }
   ```

4. **Write the pages,** each as “A framed page” says. In the page on the three schools each stands under its own name inside the Sunni account. The page on the question has the order of the row: Sunni sources, academic view, Ahmadi account. The community's own page (P-30d, kind D) keeps the Ahmadi account first. A way out never leads to a framed page: the check stops it.
5. No tension card belongs to this order by section 5 of the frames.
6. **Which pages go in.** Count for each page the needed accounts without a source. None or one, and two accounts or more with a source: the page goes in, and the one gap has its sentence. Two or more: the page waits as “A framed page”, step 4, says, and leaves nothing half done: `below-floor` and `contested` stay; no frame, no text, no `x.frame`, no `x.tensions`, no row in `ingest/frames.json` and no card is committed; one row in `docs/work-orders/QUESTIONS.md` holds the id of the page with its class and names the source that is wanted. The other pages are merged without it. A card of several pages goes in with the first of them, with the readings that have a source.
7. Reader A and reader B for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json` in the form of “A framed page”, step 10. In the same commit take `below-floor` out of the `flags` of each record whose page is read; `contested` stays. Import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- Each school under the name that it uses, in the order of the alphabet inside one account.
- founded, taught, visited, attacked. “grave worship”, “innovation”, “Wahhabi” as an insult, “sectarian” as blame, “sect” and “heretic” are not the museum's words.
- A party, a militia or a seminary that grew from a school is not told here. If it is on the block list, it is told nowhere.
- The museum gives no ruling and quotes no fatwa against a community as its own voice.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only free book of a school comes from a publisher or a body that the hard block covers: give the number of the entry;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `node .engine/bin/museum.ts check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `python3 -I docs/work-orders/proof.py read topic/shii-and-sunni-in-pakistan topic/deobandi-barelvi-and-ahl-i-hadith topic/the-sufi-shrines topic/the-question-on-the-ahmadis` | 0 without a line of two readers, or only pages that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-500 account=100-200 content/en/topic/shii-and-sunni-in-pakistan.md content/en/topic/deobandi-barelvi-and-ahl-i-hadith.md content/en/topic/the-sufi-shrines.md content/en/topic/the-question-on-the-ahmadis.md` | core 300 to 500 words; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-54c-five.md 5 content/en/topic/shii-and-sunni-in-pakistan.md content/en/topic/deobandi-barelvi-and-ahl-i-hadith.md content/en/topic/the-sufi-shrines.md content/en/topic/the-question-on-the-ahmadis.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every school that the cited books name stands on the page or in its list of gaps, not only the three of the title. |
| `for p in topic/shii-and-sunni-in-pakistan topic/deobandi-barelvi-and-ahl-i-hadith topic/the-sufi-shrines topic/the-question-on-the-ahmadis; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
