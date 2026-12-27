# P-30d · Christian, Parsi, Ahmadi, Twelver Shi'i and Ismaili

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-09a; P-30c |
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

- **Sources of the communities themselves, and beside them:** Christian: Sarwar 2021 on the sung Punjabi Psalms, `https://www.mdpi.com/2077-1444/12/12/1116` (CC BY 4.0); Imad-ud-din's life by himself, `ldpd_10987304_000`. Parsi: Karaka 1884, `historyofparsisi01karauoft`; Dhalla 1914, `zoroastriantheol00dhaluoft`, by the high priest of the Parsis of Karachi. Ahmadi: the Review of Religions 1902, `in.ernet.dli.2015.219408`; The Teachings of Islam 1910, `in.ernet.dli.2015.215977`; for the agreed core, the law of Pakistan with its dates: the second amendment of 1974 and the ordinance of 1984 as the Pakistan Code prints them, `https://pakistancode.gov.pk/english/index.php`, and the court judgments. Ismaili: Visram 2025 on the ginans, `https://doi.org/10.1515/opth-2025-0045` (link and record only: “What the ground work saved on request” of this folder's README); Khoja Vruttant 1892, `bk593`, in Gujarati. Twelver Shi'i: see the table of labels. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | Rizvi and Naqvi in Jafri 2023 | yes | their printed words as speakers of the Twelver Shi'i gatherings of Karachi, with Jafri named; Jafri's judgment is academic |
  | the press office of the Ahmadiyya Muslim Community | yes | the community itself; a release that names an armed group is not cited |
  | the Institute of Ismaili Studies 2025 | yes | an institution of the community; when its reader holds it for a scholarly voice, look for a page of the Ismaili Council for Pakistan |
  | Gill 2019, Qadir 2018 | no | the academic view |
  | Sarwar 2021 | yes | the author teaches at the Gujranwala Theological Seminary, as the article's first page says |
  | Imad-ud-din's life by himself | yes | a Christian priest of the Punjab |
  | Karaka 1884, Dhalla 1914 | yes | Parsi authors; Dhalla was high priest at Karachi |
  | the Review of Religions 1902, The Teachings of Islam 1910 | yes | published by the community |
  | the Pakistan Code, the court judgments | no | the law and the courts: the agreed core |
  | Visram 2025 | no | link and record only |
  | Khoja Vruttant 1892 | no | until a reader of Gujarati has shown, with the page, that its author speaks for the Ismailis |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `group/christians-of-pakistan` | `The Christian community's own account` | needed | Sarwar 2021, `https://www.mdpi.com/2077-1444/12/12/1116`; Imad-ud-din, `ldpd_10987304_000` |
  | `group/christians-of-pakistan` | `Academic consensus` | needed | Navyug Gill, “Limits of Conversion”, Journal of Asian Studies 2019, `https://www.cambridge.org/core/journals/journal-of-asian-studies/article/limits-of-conversion-caste-labor-and-the-question-of-emancipation-in-colonial-panjab/7BE9EA08A9A7DD8432B6054B51CD6407` (free to read, no open licence): a historian: many labourers of the lowest castes of the Punjab became Christians before 1947, and the change of faith did not free them from their place in the village |
  | `group/parsis-of-pakistan` | `The Parsi community's own account` | needed | Karaka 1884, `historyofparsisi01karauoft`; Dhalla 1914, `zoroastriantheol00dhaluoft` |
  | `group/parsis-of-pakistan` | `Academic consensus` | needed | **none known.** Wanted: a scholar on the Parsis of Karachi with a free text. Grigor, “Time of Historicism, Print Revival, and Parsi Patronage of Architecture”, Iranian Studies 2023, was opened and is no such account: it speaks of Bombay and Iran, and names Karachi once. Until then the gap sentence |
  | `group/the-ahmadiyya-community` | `The Ahmadi community's own account` | needed | the Review of Religions 1902, `in.ernet.dli.2015.219408`; the community's press office, for example 24 May 2018, `https://www.pressahmadiyya.com/press-releases/2018/05/ahmadiyya-muslim-community-condemns-attempted-demolition-mosque-historical-building-sialkot-pakistan/` |
  | `group/the-ahmadiyya-community` | `Academic consensus` | needed | Ali Qadir, “Doors to the Imaginal”, Religions 9 (2018) 91, `https://www.mdpi.com/2077-1444/9/4/91` (CC BY 4.0): a scholar: tells how the community came to be excluded by law in 1974, and reads its founder beside older Persian thought; the article speaks of its “heresy” in quotation marks, and the page does not take over the word |
  | `group/twelver-shiis-of-pakistan` | `The Twelver Shi'i community's own account` | needed | the speakers ʿAli Raza Rizvi and Shahenshah Naqvi of Karachi, whose words Jafri prints, with Jafri named (the same article) |
  | `group/twelver-shiis-of-pakistan` | `Academic consensus` | needed | Mohammad Nabeel Jafri, “Orating Origins”, Critical Pakistan Studies 1 (2023), `https://www.cambridge.org/core/product/BE25B5ADC93582BBBE0732F7EC39F609/core-reader` (CC BY 4.0) |
  | `group/ismailis-of-pakistan` | `The Ismaili community's own account` | needed | the Institute of Ismaili Studies, an institution of the community, on its places at Karachi and in Hunza, 1 December 2025, `https://www.iis.ac.uk/news/2025/december/heritage-stewardship-journey/` |
  | `group/ismailis-of-pakistan` | `Academic consensus` | needed | **none known.** Wanted: a scholar on the Ismailis of this land with a free text. Emadi 2018, “End of a Princely State in Hunza”, `https://core.ac.uk/download/234691322.pdf`, did not open on 27 December 2026: the host asks for a bot check, and nobody passes one. Until then the gap sentence |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `group/christians-of-pakistan`; `group/the-ahmadiyya-community`; `group/twelver-shiis-of-pakistan`.
  - Waits: `group/parsis-of-pakistan` (`Academic consensus`); `group/ismailis-of-pakistan` (`Academic consensus`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `x.frame` in `ingest/selected/fixed.json`; the records of the table that `ingest/selected/fixed.json` does not hold, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (P-30a writes it, the other three find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-30d-faiths-of-the-land` from `main`. Open every document of the table of labels and note the last page that was read. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. **Each record carries `tie`,** with its source in `x.s.tie`, `flags` `["below-floor"]` until its text is read, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without `tie`, an edge to a place, an age or an area a community gets no page, and no check says so.

   | `id` | `kind` | `label` | `desc` | `tie`, to be read in a source | The record |
   |---|---|---|---|---|---|
   | `group/christians-of-pakistan` | `religious-community` | Christians of Pakistan | The Christian communities of Pakistan. | “Christians live in the Punjab and in Karachi.” | by this order, in `ingest/selected/communities.json`; no number: Q630063 is “Christianity in Pakistan” |
   | `group/parsis-of-pakistan` | `religious-community` | Parsis of Pakistan | The Zoroastrian community of Karachi and of other towns. | “Parsis live in Karachi.” | by this order, in `ingest/selected/communities.json`; no item found |
   | `group/the-ahmadiyya-community` | `religious-community` | The Ahmadiyya community | A community that Mirza Ghulam Ahmad founded in the Punjab in 1889. | “The community has a centre at Rabwah.” | by this order, in `ingest/selected/communities.json`; no number: Q4695651 is “Ahmadiyya in Pakistan” |
   | `group/twelver-shiis-of-pakistan` | `religious-community` | Twelver Shi'is of Pakistan | Shi'i Muslims of Pakistan who follow twelve Imams. | “Twelver Shi'is live in Gilgit-Baltistan and in the Punjab.” | by this order, in `ingest/selected/communities.json`; no item found |
   | `group/ismailis-of-pakistan` | `religious-community` | Ismailis of Pakistan | Shi'i Muslims of Pakistan who follow a living Imam, the Aga Khan. | “Ismailis live in Hunza and in Karachi.” | by this order, in `ingest/selected/communities.json`; no item found |

   The Ahmadi page follows a second row of the frames, for its part D:

   **The row “The Ahmadis”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
      - Kind: D and F.
      - The agreed core is taken from: The second amendment of 1974; the ordinance of 1984; court judgments.
      - Perspectives, in this order: On the page about the community (D): Ahmadi account in the community's own words; Academic consensus; the law of Pakistan stands in the agreed core, dated. On the question on which Muslims differ (F): Sunni sources first; Academic consensus; Ahmadi account.
      - The museum's own words: "the Ahmadiyya community"; "the constitution of Pakistan has classed Ahmadis as non-Muslims since 1974".
      - Left to those who use them: "Qadiani" and "Mirzai", which the law and some writers use and the community rejects; "sect"; "heretic".

2. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The kind D has one order, so there is no key `order`. `x.frame` of each record is the value of `frame`: write it into the record's row in its list in the same commit, not earlier, because `check frames` fails when one stands without the other. `Academic consensus` becomes `Academic debate` when the page has one scholar alone. Add each label to `labels` when its page is written. The row of a page that waits is **not** committed (step 4), and a page that waits leaves nothing half done (“A framed page”, step 4).

   ```json
   {
   "group/christians-of-pakistan": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Christian community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "area/punjab"},
   "group/parsis-of-pakistan": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Parsi community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "place/karachi"},
   "group/the-ahmadiyya-community": {"frame": "ahmadiyya-community", "kind": "D", "labels": ["The Ahmadi community's own account", "Academic consensus"], "left_to_others": ["Qadiani", "Mirzai", "sect", "heretic"], "way_out": "area/punjab"},
   "group/twelver-shiis-of-pakistan": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Twelver Shi'i community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "area/gilgit-baltistan"},
   "group/ismailis-of-pakistan": {"frame": "peoples-and-faiths", "kind": "D", "labels": ["The Ismaili community's own account", "Academic consensus"], "left_to_others": ["tribal"], "way_out": "area/gilgit-baltistan"}
   }
   ```
   The Ahmadi page has the same two accounts as the others: the law of Pakistan stands in its agreed core, dated.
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
- The Ahmadi page is this order's page of kind D. The question on which Muslims differ is kind F and belongs to P-54c. The two pages link to each other.
- “Qadiani” and “Mirzai” stand only under “Left to those who use them”, with who uses them. No address, file name, label or alt text holds them.
- The sentence of the row stands on the Ahmadi page to the letter: “the constitution of Pakistan has classed Ahmadis as non-Muslims since 1974”. It is cited to the amendment.
- The order of the communities in lists is A to Z. No page counts or compares sects.
- The Bible of the mission societies is a source for a language, not for what a community says of itself.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an account of the Ahmadi community's own calls for the title of a prophet: give it as the community's own words, under its label, in quotation, and ask if the check stops it;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py read group/christians-of-pakistan group/parsis-of-pakistan group/the-ahmadiyya-community group/twelver-shiis-of-pakistan group/ismailis-of-pakistan` | 0 without a line of two readers, or only communities that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/christians-of-pakistan.md content/en/group/parsis-of-pakistan.md content/en/group/the-ahmadiyya-community.md content/en/group/twelver-shiis-of-pakistan.md content/en/group/ismailis-of-pakistan.md` | 400 to 700 words on the whole page; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-30d-five.md 5 content/en/group/christians-of-pakistan.md content/en/group/parsis-of-pakistan.md content/en/group/the-ahmadiyya-community.md content/en/group/twelver-shiis-of-pakistan.md content/en/group/ismailis-of-pakistan.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: the amendment of 1974 and the ordinance of 1984 are tied to a case, a departure or an attack only by a source that ties them. |
| `for p in group/christians-of-pakistan group/parsis-of-pakistan group/the-ahmadiyya-community group/twelver-shiis-of-pakistan group/ismailis-of-pakistan; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `dist/person/index.html`, read at the five names of this order | a name whose page went in is a link; a name that waits has “Its page is not written yet.” behind it; the communities stand from A to Z |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
