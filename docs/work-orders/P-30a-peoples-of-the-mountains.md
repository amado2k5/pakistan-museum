# P-30a · Peoples of the mountains and the north-west: Kashmiri, the people of Gilgit-Baltistan, Pashtun, Hazara, Kalash

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-09a |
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

- **Sources of the communities themselves, and beside them:** Kalash: the interviews of Choudhry and others 2017, `https://doi.org/10.1080/17482631.2016.1267344` (CC BY 4.0), in the harvest: `$MUSEUM_RAW/articles/pmc/kalasha-wellbeing.pdf`, and beside it Siiger 1967, `https://journal.fi/scripta/article/view/67023`, read and cited; Biddulph 1880, `in.ernet.dli.2015.40611`, for dates only. Kashmiri: Chronicles from Kashmir, `oapen-20.500.12657-41764` (CC BY 4.0). Pashtun: the Pashto poets themselves in Raverty 1862, `selectionsfrompo00raverich`, for the past. The people of Gilgit-Baltistan, beside the table of labels: The Empty Granary of Ishkoman 2025, `https://ojs.soap2.ch/roadsides/article/view/8243` (link and record only: “What the ground work saved on request” of this folder's README). What the harvest lacks stands in the table of labels. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | the residents of Waziristan in Radio Free Europe/Radio Liberty 2018 | yes | the page calls them Pashtuns; the two reporters are named |
  | Sökefeld 2014, Creasy 2009, Ali 2026 | no | the academic view |
  | the Kalasha whom Choudhry and others interviewed, 2017 | yes | their printed words, with the four authors named as those who print them; the authors' own judgment is academic |
  | Siiger 1967 | no | a scholar from outside |
  | Biddulph 1880 | no | a colonial officer; dates only |
  | Chronicles from Kashmir 2020 | yes, for some pages | only for the words that the book gives to a Kashmiri by name; not for its editor's |
  | the poets in Raverty 1862 | yes | each poem by its Pashtun poet, with Raverty named as the one who prints it; not for Raverty's words |
  | The Empty Granary of Ishkoman 2025 | no | nobody of us has read it: link and record only |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `group/kashmiris` | `The Kashmiri community's own account` | needed | Chronicles from Kashmir 2020, `oapen-20.500.12657-41764`, for the words of the Kashmiris whom it names |
  | `group/kashmiris` | `Academic consensus` | needed | the two chapters of 2022, `oapen-20.500.12657-54352` and `oapen-20.500.12657-54354` |
  | `group/people-of-gilgit-baltistan` | `the people of Gilgit-Baltistan's own account` | needed | **none known.** Wanted: a writer, a speaker or a body of Gilgit-Baltistan by name. Shigri, 17 June 2024, `https://www.dawn.com/news/1840437/empowering-gilgit-baltistan`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `group/people-of-gilgit-baltistan` | `Academic consensus` | needed | Martin Sökefeld, “Anthropology of Gilgit-Baltistan: Introduction”, Ethnoscripts 16 (2014), `https://doi.org/10.15460/ethnoscripts.2014.16.1.771` (CC BY-SA 4.0) |
  | `group/pashtuns` | `The Pashtun community's own account` | needed | for the past the poets in Raverty 1862, `selectionsfrompo00raverich`; for today residents of Waziristan, by name, in Umar Daraz Wazir and Abubakar Siddique, “For Waziristan's Displaced, A Life Still In Limbo”, Radio Free Europe/Radio Liberty, 9 August 2018, `https://www.rferl.org/a/for-waziristan-s-displaced-a-life-still-in-limbo/29421947.html` |
  | `group/pashtuns` | `Academic consensus` | needed | Abid Ali, “Borderland, Resistance, and Neo-Pashtun Consciousness”, Critical Pakistan Studies 2026, `https://www.cambridge.org/core/journals/critical-pakistan-studies/article/borderland-resistance-and-neopashtun-consciousness-the-case-of-pashtun-tahafuz-protection-movement-in-pakistan/E6697EF186C33F4CDC8ED9EF5C94F152` (CC BY 4.0): a scholar of Swabi, by interviews: war, displacement and the special laws of the frontier shaped how Pashtuns of Pakistan speak of themselves, and Pashtuns who disagree are heard too. Nothing that a movement or a party says in it is cited |
  | `group/hazaras` | `The Hazara community's own account` | needed | **none known.** Wanted: a Hazara writer, body or speaker of Quetta by name. The page of 2 April 2023, `https://www.dawn.com/news/1745465`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `group/hazaras` | `Academic consensus` | needed | Jennifer Creasy, The religious identity of the Hazaras of Afghanistan and modern-day Pakistan, thesis, Glasgow 2009, `https://theses.gla.ac.uk/1277/1/2009CreasyMTh.pdf`, with work among the Hazaras of Quetta |
  | `group/kalash` | `The Kalash community's own account` | needed | the Kalasha whom Choudhry and others interviewed, 2017 (CC BY), read at `https://www.ebi.ac.uk/europepmc/webservices/rest/PMC5328377/fullTextXML`: they speak of their festivals, of death, and of papers of identity without a word for their faith |
  | `group/kalash` | `Academic consensus` | needed | Siiger 1967, `https://journal.fi/scripta/article/view/67023`, and the judgment of the authors of 2017 |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `group/kashmiris`; `group/pashtuns`; `group/kalash`.
  - Waits: `group/people-of-gilgit-baltistan` (`the people of Gilgit-Baltistan's own account`); `group/hazaras` (`The Hazara community's own account`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `x.frame` in `ingest/selected/fixed.json`; the records of the table that `ingest/selected/fixed.json` does not hold, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (P-30a writes it, the other three find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-30a-peoples-of-the-mountains` from `main`. Open every document of the table of labels and note the last page that was read. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. **Each record carries `tie`,** with its source in `x.s.tie`, `flags` `["below-floor"]` until its text is read, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without `tie`, an edge to a place, an age or an area a community gets no page, and no check says so.

   | `id` | `kind` | `label` | `desc` | `tie`, to be read in a source | The record |
   |---|---|---|---|---|---|
   | `group/kashmiris` | `people` | Kashmiris | A people of the valley of Kashmir and of the lands around it. | “Kashmiris live in Azad Jammu and Kashmir.” | in `ingest/selected/fixed.json` since P-04 |
   | `group/people-of-gilgit-baltistan` | `community` | The people of Gilgit-Baltistan | The peoples of the valleys of Gilgit, Hunza, Nagar and Baltistan. | “They live in Gilgit-Baltistan.” | by this order, in `ingest/selected/communities.json`; no item in the harvest (Burusho, Q367765, is one people among them) |
   | `group/pashtuns` | `people` | Pashtuns | A people of today's Pakistan and Afghanistan whose language is Pashto. | “Pashtuns live in Khyber Pakhtunkhwa and in Balochistan.” | in `ingest/selected/fixed.json` since P-04 |
   | `group/hazaras` | `people` | Hazaras | A people of central Afghanistan, many of whom live in Quetta. | “Hazaras live in Quetta.” | in `ingest/selected/fixed.json` since P-04 |
   | `group/kalash` | `people` | The Kalash | A people of three valleys of Chitral, with a language and a faith of their own. | “The Kalash live in valleys of Chitral.” | in `ingest/selected/fixed.json` since P-04 |

   The Kalash page is the example page of kind D (section 7 of the frames). Write it first, and let both readers finish it before the next page begins.

2. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The kind D has one order, so there is no key `order`. `x.frame` of each record is the value of `frame`: write it into the record's row in its list in the same commit, not earlier, because `check frames` fails when one stands without the other. `Academic consensus` becomes `Academic debate` when the page has one scholar alone. Add each label to `labels` when its page is written. The row of a page that waits is **not** committed (step 4), and a page that waits leaves nothing half done (“A framed page”, step 4).

   ```json
   {
   "group/kashmiris": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Kashmiri community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "area/azad-jammu-and-kashmir"},
   "group/people-of-gilgit-baltistan": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["the people of Gilgit-Baltistan's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "area/gilgit-baltistan"},
   "group/pashtuns": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Pashtun community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "place/peshawar"},
   "group/hazaras": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Hazara community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "place/quetta"},
   "group/kalash": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Kalash community's own account", "Academic consensus"], "left_to_others": ["kafir", "tribal"], "way_out": "place/chitral"}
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
- “Kafir” is a name given by others: it stands once on the Kalash page, with who used it, never in a title, a label, an address or an alt text. The title of Siiger's article holds the word: cite it as a source, and add that others gave the name.
- The Kalash page has no photograph of a person who may be living, and none of a rite that its people do not show.
- Attacks on Hazaras belong to P-52. The page has one dated line and the link once that page is read.
- The page on Kashmiris and the page on the people of Gilgit-Baltistan carry the Kashmir note.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- there are several Kashmiri accounts and only one has a source: publish only when the page says which others there are;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py read group/kashmiris group/people-of-gilgit-baltistan group/pashtuns group/hazaras group/kalash` | 0 without a line of two readers, or only communities that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/kashmiris.md content/en/group/people-of-gilgit-baltistan.md content/en/group/pashtuns.md content/en/group/hazaras.md content/en/group/kalash.md` | 400 to 700 words on the whole page; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-30a-five.md 5 content/en/group/kashmiris.md content/en/group/people-of-gilgit-baltistan.md content/en/group/pashtuns.md content/en/group/hazaras.md content/en/group/kalash.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: the study of 2017 on the Kalash is told with whom its authors asked and how many, and to its conclusion, not by the one sentence that suits the page. |
| `for p in group/kashmiris group/people-of-gilgit-baltistan group/pashtuns group/hazaras group/kalash; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `dist/person/index.html`, read at the five names of this order | a name whose page went in is a link; a name that waits has “Its page is not written yet.” behind it; the communities stand from A to Z |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
