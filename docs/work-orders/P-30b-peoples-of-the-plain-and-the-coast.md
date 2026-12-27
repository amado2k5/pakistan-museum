# P-30b · Peoples of the plain, the plateau and the coast: Punjabi, Saraiki, Sindhi, Baloch, Sheedi

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-09a; P-30a |
| May run beside | every other order of group B but P-30a to P-30d: these four run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `ingest/selected/fixed.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus writes; reader A is Opus and reader B is Sonnet, two agents that had no part in the text |
| Size | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the list of labels in section 1 of the frames (20 communities) |
| Second reader | yes, readers A and B for every page, with the sources open: neither the writer nor the corrector |

## Goal

Each community of this order has its page under the name that it uses for itself, with its own account first and the academic view beside it at the same size. A member of the community finds a page that was written with their sources and not about them from outside.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.
- `docs/engineering/03-information-architecture.md`, section 2.21; `docs/engineering/02-journeys.md`, section 2.7.

## Inputs

- **The frame of this order:**

1. **The row “Each people and faith of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others; "kafir" for the Kalash; "untouchable"; "tribal" as a rank.

- **Sources of the communities themselves, and beside them:** Punjabi: the legends that singers told to Temple, `in.ernet.dli.2015.54803`; the page of the Academy of the Punjab in North America, `https://apnaorg.com/`, read and cited. Saraiki: Skemp's Multani stories 1917, `multanistoriesco00skemuoft`, told by speakers. Sindhi: Shah Abdul Latif by Gidvani, `shahabdullatif00gidv`; the Sindhi Adabi Board, `https://www.sindhiadabiboard.org/`, read and cited. Baloch: the ballads in Dames 1907, `popularpoetryofb01dameuoft`, in which the tribes tell their own past; Raisani 2018, `https://njips.nust.edu.pk/index.php/njips/article/view/12`, for the academic view. Sheedi: see the table of labels. Beside them: Rose 1919, `b2901086x_0001`, and Ibbetson 1916, `panjabcastes00ibbe`, for numbers and dates. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | Hussain 2019; Kazmi 2019; Ullah, Khalid and Hassan 2017 | no | the academic view |
  | the songs in Temple | yes | the words of the Punjabi singers, with Temple named as the one who prints them; not for Temple's notes |
  | the Academy of the Punjab in North America | yes | its publisher is Punjabi; name the page and its year |
  | the stories in Skemp 1917 | yes, for some pages | only for a story whose Saraiki teller the book names; not for Skemp's words |
  | Gidvani, Shah Abdul Latif | yes | when the book shows that its author is Sindhi; note the page |
  | the Sindhi Adabi Board | yes | a Sindhi publisher |
  | the ballads in Dames 1907 | yes | the ballads themselves, with Dames named; not for the notes |
  | Raisani 2018 | no | it speaks as a scholar: the academic view |
  | Rose 1919, Ibbetson 1916 | no | officers of a colonial government; numbers and dates only |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `group/punjabis` | `The Punjabi community's own account` | needed | the singers in Temple, `in.ernet.dli.2015.54803`; the Academy of the Punjab in North America, `https://apnaorg.com/` |
  | `group/punjabis` | `Academic consensus` | needed | Sara Kazmi, “Radical Re-tellings of Hir”, South Asia Multidisciplinary Academic Journal 2019, `https://journals.openedition.org/samaj/5294` (CC BY-NC-ND 4.0): how the poets Amrita Pritam and Nasreen Anjum Bhatti took up the tale of Hir to speak of 1947, of the state and of women; it carries the language and its poetry, not the whole people |
  | `group/saraikis` | `The Saraiki community's own account` | needed | the tellers whom Skemp 1917 names, `multanistoriesco00skemuoft` |
  | `group/saraikis` | `Academic consensus` | needed | Sana Ullah, Ijaz Khalid and Shazia Hassan, “Issue of SaraikiStan: Post 18th Amendment”, Global Social Sciences Review 2017, `https://zenodo.org/records/4326576` (CC BY 4.0): political scientists at Mardan and at the National Defence University: the call for a province of their own grew from a sense of neglect inside Punjab |
  | `group/sindhis` | `The Sindhi community's own account` | needed | the Sindhi Adabi Board, `https://www.sindhiadabiboard.org/`; Gidvani, `shahabdullatif00gidv` |
  | `group/sindhis` | `Academic consensus` | needed | Ghulam Hussain, “Appropriation of Caste Spaces in Pakistan”, Religions 10 (2019) 627, `https://www.mdpi.com/2077-1444/10/11/627` |
  | `group/baloch` | `The Baloch community's own account` | needed | the ballads in Dames 1907, `popularpoetryofb01dameuoft` |
  | `group/baloch` | `Academic consensus` | needed | Raisani 2018, `https://njips.nust.edu.pk/index.php/njips/article/view/12` |
  | `group/sheedis` | `The Sheedi community's own account` | needed | **none known.** Wanted: a Sheedi speaker, author or body by name. The page of 16 July 2007, `https://www.dawn.com/news/256583/karachi-manghopir-urs-a-living-tribute-to-sheedi-culture`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `group/sheedis` | `Academic consensus` | needed | Ghulam Hussain, “Appropriation of Caste Spaces in Pakistan”, Religions 10 (2019) 627, `https://www.mdpi.com/2077-1444/10/11/627`: what it says of the Sheedis |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `group/punjabis`; `group/saraikis`; `group/sindhis`; `group/baloch`.
  - Waits: `group/sheedis` (`The Sheedi community's own account`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `x.frame` in `ingest/selected/fixed.json`; the records of the table that `ingest/selected/fixed.json` does not hold, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (P-30a writes it, the other three find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-30b-peoples-of-the-plain-and-the-coast` from `main`. Open every document of the table of labels and note the last page that was read. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. **Each record carries `tie`,** with its source in `x.s.tie`, `flags` `["below-floor"]` until its text is read, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without `tie`, an edge to a place, an age or an area a community gets no page, and no check says so.

   | `id` | `kind` | `label` | `desc` | `tie`, to be read in a source | The record |
   |---|---|---|---|---|---|
   | `group/punjabis` | `people` | Punjabis | The people of the Punjab, on both sides of the border of 1947. | “Punjabis live in the Punjab.” | in `ingest/selected/fixed.json` since P-04 |
   | `group/saraikis` | `people` | Saraikis | A people of the south of the Punjab whose language is Saraiki. | “Saraikis live in the south of the Punjab.” | by this order, in `ingest/selected/communities.json`; no item found |
   | `group/sindhis` | `people` | Sindhis | The people of Sindh, whose language is Sindhi. | “Sindhis live in Sindh.” | in `ingest/selected/fixed.json` since P-04 |
   | `group/baloch` | `people` | Baloch | A people of today's Pakistan, Iran and Afghanistan whose language is Balochi. | “Baloch live in Balochistan and in Sindh.” | by this order, in `ingest/selected/communities.json`; no item found |
   | `group/sheedis` | `people` | Sheedis | A people of Sindh and Balochistan whose forebears came from East Africa. | “Sheedis live in Sindh and in Balochistan.” | in `ingest/selected/fixed.json` since P-04 |

2. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The kind D has one order, so there is no key `order`. `x.frame` of each record is the value of `frame`: write it into the record's row in its list in the same commit, not earlier, because `check frames` fails when one stands without the other. `Academic consensus` becomes `Academic debate` when the page has one scholar alone. Add each label to `labels` when its page is written. The row of a page that waits is **not** committed (step 4), and a page that waits leaves nothing half done (“A framed page”, step 4).

   ```json
   {
   "group/punjabis": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Punjabi community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "area/punjab"},
   "group/saraikis": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Saraiki community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "place/multan"},
   "group/sindhis": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Sindhi community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "area/sindh"},
   "group/baloch": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Baloch community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "area/balochistan"},
   "group/sheedis": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Sheedi community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "area/sindh"}
   }
   ```

3. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested, what they made); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; “Academic consensus” beside it; the names that others gave, with who used them; the way out.
4. **When no source of the community's own is in the harvest or on an open page,** the page waits: the own account is what a page of kind D is for. Look first in this order: the harvest; a society, council or temple trust of the community that has a public page; a printed book by a member with a free text. Then the record keeps `below-floor`; no row of `frames`, no `x.frame` and no text of it are committed; one row in `docs/work-orders/QUESTIONS.md` holds the id with its class (`group/<slug>`) and names the source that is wanted, and `ground-work` is asked for it. The other pages of this order are merged without it. The list of communities on `/person/` then prints “Its page is not written yet.” behind the name: P-01 wrote that sentence into the list, and this order only looks that it is there.
5. Reader A and reader B for each page, one after the other. Repair, read again, and write the lines in the form of “A framed page”, step 10. In the same commit take `below-floor` out of the record's `flags`, and import. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it.
- No sentence says what a community “really” is, believes or comes from. The verbs are “says”, “tells”, “keeps”.
- A census of 1901 or 1911 gives a number; its ranks and judgments of castes and tribes are not repeated.
- Living members are not named as examples, unless they have a record of their own.
- No total of a community is printed without its counter and its year; where two differ, both stand.
- Hoshu Sheedi, Q3696287, has a record: the page of the Sheedis may tell the life with its source.
- Sheedi history includes the slave trade from East Africa: it is told by dates, ports and numbers with their source, and by the community's own words where a source has them.
- The Baloch page tells a people. The conflict since 1948 is P-52's: one dated line and the link once it is read.
- Whether Saraiki is a language or a dialect of Punjabi is answered differently: each answer with who gives it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only own account of a people comes from an organisation that a court or an official list has banned: it is not used, and the question gives the entry number that the check prints, never the name;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py read group/punjabis group/saraikis group/sindhis group/baloch group/sheedis` | 0 without a line of two readers, or only communities that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/punjabis.md content/en/group/saraikis.md content/en/group/sindhis.md content/en/group/baloch.md content/en/group/sheedis.md` | 400 to 700 words on the whole page; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-30b-five.md 5 content/en/group/punjabis.md content/en/group/saraikis.md content/en/group/sindhis.md content/en/group/baloch.md content/en/group/sheedis.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 5: a ballad that is known only through Dames is given as “a ballad that Dames printed in 1907”, with his page. |
| `for p in group/punjabis group/saraikis group/sindhis group/baloch group/sheedis; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `dist/person/index.html`, read at the five names of this order | a name whose page went in is a link; a name that waits has “Its page is not written yet.” behind it; the communities stand from A to Z |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
