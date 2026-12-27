# P-30c · Muhajir, Bengali, Bihari, Hindu and Sikh

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-09a; P-30b |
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

- **Sources of the communities themselves, and beside them:** Sikh: the Puratan Janam Sakhi 1926, `puratan-janam-sakhi`; Teja Singh 1922, `gurdwarareformmo00singrich`; Bainiwal 2020 on Kartarpur, `https://www.mdpi.com/2077-1444/11/11/560` (CC BY 4.0). Hindu: the Hinglaj Puran 1905, `hinglaj-puran_202604`. Bihari: Sultana 2025, `https://so07.tci-thaijo.org/index.php/DJIIH/article/view/7360`, which reports what people say of themselves, read and cited. Muhajir: the oral histories of the Citizens Archive of Pakistan, `https://www.citizensarchive.org/`, and of the 1947 Partition Archive, `https://www.1947partitionarchive.org/`, read and cited: all rights reserved. Bengali: see the table of labels. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | Vankwani 2022 | yes | patron-in-chief of the Pakistan Hindu Council; the words of that office, with a note that Dalit Hindus speak for themselves too |
  | Chattha 2024, Hussain 2019 | no | the academic view |
  | the Puratan Janam Sakhi | yes | a Sikh book |
  | Teja Singh 1922 | yes | a Sikh author on the reform of the gurdwaras |
  | Bainiwal 2020 | no | it speaks as a scholar: the academic view |
  | the Hinglaj Puran 1905 | yes | for what Hindu tradition tells of Hinglaj; it says nothing of the people of today |
  | the people whom Sultana 2025 quotes | yes | their printed words, with Sultana named; Sultana's judgment is academic |
  | the speakers of the Citizens Archive of Pakistan and of the 1947 Partition Archive | yes | each speaker who says that they belong to the people, by the name and the year that the archive prints |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `group/muhajirs` | `The Muhajir community's own account` | needed | **none known.** Wanted: a Muhajir author, or a speaker of the two archives (`https://www.1947partitionarchive.org/`, `https://www.citizensarchive.org/`) who uses the word of themself. The page of 11 October 2026, `https://www.dawn.com/news/2035567`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `group/muhajirs` | `Academic consensus` | needed | **none known.** Wanted: a scholar on the Muhajirs with a free text. Gazdar and Mallah, `https://journals.openedition.org/samaj/3248`, was opened and is no such account: it studies a settlement of Karachi where fewer than 5 of 100 people are Muhajirs. Until then the gap sentence |
  | `group/bengalis-of-pakistan` | `The Bengali community's own account` | needed | **none known.** Wanted: Bengalis of Karachi by name, or a body of theirs. The page of 16 June 2018, `https://www.dawn.com/news/1414503`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `group/bengalis-of-pakistan` | `Academic consensus` | needed | Ilyas Chattha, “Prisoners of Pakistan”, Modern Asian Studies 2024, `https://www.cambridge.org/core/journals/modern-asian-studies/article/prisoners-of-pakistan-bengali-military-personnel-and-civil-servants-in-pakistan-19711974/A1DD8500DB876D2C3BEC764676E0CF61` (CC BY 4.0): a historian at Lahore: the state held Bengali soldiers, officials and their families in camps from 1971 to 1974, until they could leave; it does not speak of the Bengalis of Karachi today |
  | `group/biharis` | `The Bihari community's own account` | needed | the people whom Sultana 2025 quotes, `https://so07.tci-thaijo.org/index.php/DJIIH/article/view/7360` |
  | `group/biharis` | `Academic consensus` | needed | Sultana's own judgment, in the same article |
  | `group/hindus-of-pakistan` | `The Hindu community's own account` | needed | Ramesh Kumar Vankwani, patron-in-chief of the Pakistan Hindu Council, “Equal opportunities”, The News, 4 March 2022, `https://www.thenews.com.pk/print/938467-equal-opportunities` |
  | `group/hindus-of-pakistan` | `Academic consensus` | needed | Ghulam Hussain, “Appropriation of Caste Spaces in Pakistan”, Religions 10 (2019) 627, `https://www.mdpi.com/2077-1444/10/11/627`: on the Dalit Hindus of Sindh |
  | `group/sikhs-of-pakistan` | `The Sikh community's own account` | needed | Teja Singh 1922, `gurdwarareformmo00singrich`; the Puratan Janam Sakhi, `puratan-janam-sakhi` |
  | `group/sikhs-of-pakistan` | `Academic consensus` | needed | Bainiwal 2020, `https://www.mdpi.com/2077-1444/11/11/560` |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `group/biharis`; `group/hindus-of-pakistan`; `group/sikhs-of-pakistan`.
  - Waits: `group/muhajirs` (`The Muhajir community's own account`, `Academic consensus`); `group/bengalis-of-pakistan` (`The Bengali community's own account`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `x.frame` in `ingest/selected/fixed.json`; the records of the table that `ingest/selected/fixed.json` does not hold, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (P-30a writes it, the other three find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-30c-muhajir-bengali-bihari-hindu-sikh` from `main`. Open every document of the table of labels and note the last page that was read. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. **Each record carries `tie`,** with its source in `x.s.tie`, `flags` `["below-floor"]` until its text is read, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without `tie`, an edge to a place, an age or an area a community gets no page, and no check says so.

   | `id` | `kind` | `label` | `desc` | `tie`, to be read in a source | The record |
   |---|---|---|---|---|---|
   | `group/muhajirs` | `people` | Muhajirs | People who came from India to Pakistan after 1947, and their children. | “Muhajirs live in Karachi and in other towns of Sindh.” | in `ingest/selected/fixed.json` since P-04 |
   | `group/bengalis-of-pakistan` | `community` | Bengalis of Pakistan | The people of East Pakistan until 1971, and the Bengalis who live in Pakistan today. | “Bengalis live in Karachi.” | by this order, in `ingest/selected/communities.json`; no item found |
   | `group/biharis` | `community` | Biharis | People from Bihar and their children, who lived in East Pakistan and of whom a part came to Pakistan. | “Biharis live in Karachi.” | by this order, in `ingest/selected/communities.json`; no number: Q875898 is “Stranded Pakistanis in Bangladesh”, a word of one side |
   | `group/hindus-of-pakistan` | `religious-community` | Hindus of Pakistan | The Hindu communities of Sindh and of the other lands of Pakistan. | “Hindus live in Sindh and in other lands of Pakistan.” | by this order, in `ingest/selected/communities.json`; no item found |
   | `group/sikhs-of-pakistan` | `religious-community` | Sikhs of Pakistan | The Sikh communities of Pakistan, at Nankana Sahib, Peshawar and other places. | “Sikhs live at Nankana Sahib and at Peshawar.” | by this order, in `ingest/selected/communities.json`; no number: Q7513720 is “Sikhism in Pakistan”, a faith in a land and not its people |

2. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The kind D has one order, so there is no key `order`. `x.frame` of each record is the value of `frame`: write it into the record's row in its list in the same commit, not earlier, because `check frames` fails when one stands without the other. `Academic consensus` becomes `Academic debate` when the page has one scholar alone. Add each label to `labels` when its page is written. The row of a page that waits is **not** committed (step 4), and a page that waits leaves nothing half done (“A framed page”, step 4).

   ```json
   {
   "group/muhajirs": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Muhajir community's own account", "Academic consensus"], "left_to_others": ["refugee", "tribal"], "way_out": "place/karachi"},
   "group/bengalis-of-pakistan": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Bengali community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "place/karachi"},
   "group/biharis": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Bihari community's own account", "Academic consensus"], "left_to_others": ["stranded Pakistanis", "tribal"], "way_out": "place/karachi"},
   "group/hindus-of-pakistan": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Hindu community's own account", "Academic consensus"], "left_to_others": ["untouchable", "tribal"], "way_out": "area/sindh"},
   "group/sikhs-of-pakistan": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Sikh community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "place/nankana-sahib"}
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
- The Bengali page tells two things and keeps them apart: the people of East Pakistan to 1971, and the Bengalis who live in Pakistan today.
- “Refugee” and “migrant (muhajir)” stand as each group names itself.
- “Untouchable” is a name given by others. The names that Dalit Hindus of Sindh use for themselves come from their own source.
- 1947 and 1971 are told by P-50a: dated lines and links.
- A party that speaks for a community is named as a party, and is not the community.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an own account of a private person is in an archive that asks for a user acknowledgement: the museum does not accept it for the founder;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py read group/muhajirs group/bengalis-of-pakistan group/biharis group/hindus-of-pakistan group/sikhs-of-pakistan` | 0 without a line of two readers, or only communities that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/muhajirs.md content/en/group/bengalis-of-pakistan.md content/en/group/biharis.md content/en/group/hindus-of-pakistan.md content/en/group/sikhs-of-pakistan.md` | 400 to 700 words on the whole page; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-30c-five.md 5 content/en/group/muhajirs.md content/en/group/bengalis-of-pakistan.md content/en/group/biharis.md content/en/group/hindus-of-pakistan.md content/en/group/sikhs-of-pakistan.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: two interviews of an archive are two people. They do not become “Muhajirs say”. |
| `for p in group/muhajirs group/bengalis-of-pakistan group/biharis group/hindus-of-pakistan group/sikhs-of-pakistan; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `dist/person/index.html`, read at the five names of this order | a name whose page went in is a link; a name that waits has “Its page is not written yet.” behind it; the communities stand from A to Z |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
