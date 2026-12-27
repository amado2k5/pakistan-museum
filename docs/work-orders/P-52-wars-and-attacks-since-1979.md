# P-52 · The wars since 1979, the attacks since 2001, and Balochistan since 1948

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-09a; the seven sentences of section 4 of the frames, which the founder kept on 26 December 2026 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/selected/fixed.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus writes; reader A is Opus and reader B is Sonnet, two agents that had no part in the text |
| Size | 4 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the three rows and section 7 of the frames |
| Second reader | yes, readers A and B for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The violence of the last decades is told with dates, places and counts, and the people who were killed are told first by who they were. Nobody who did it gets a name, a claim or a reason on this site.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “The wars in Afghanistan and the north-west since 1979”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: C.
   - The agreed core is taken from: UN reports; official counts of the dead and the displaced; court judgments.
   - Perspectives, in this order: Findings of UN bodies; Academic consensus; Official positions of Pakistan and the United States; Pashtun account.
   - The museum's own words: "Afghan fighters against the Soviet army"; "militants"; "an armed group"; "the army's operations in <place>, <years>"; "the authorities in Kabul" for 1996 to 2001 and since August 2021; "strikes by unmanned United States aircraft".
   - Left to those who use them: every name of a listed group, in any language; "holy war" and "holy warriors" in the museum's voice; "students" as a name.

2. **The row “Attacks on schools, shrines, mosques, churches and markets since 2001”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: C.
   - The agreed core is taken from: Official counts; court judgments; the reports of judicial commissions.
   - Perspectives, in this order: Finding of the court or commission; Official position of Pakistan; the account of the community attacked.
   - The museum's own words: "On <date> militants attacked <place> and killed <number> people".
   - Left to those who use them: the group's name; its claim; its reasons.

3. **The row “Balochistan since 1948”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and C.
   - The agreed core is taken from: Official records; the counts of the commission on enforced disappearances; reports of the UN working group; court orders.
   - Perspectives, in this order: Findings of the commission, the courts and UN bodies; Academic consensus or debate; Official position of Pakistan; Baloch account.
   - The museum's own words: "five periods of armed conflict between Baloch groups and the state: <years>"; "people whom their families report as taken by state forces"; "armed Baloch groups", not named.
   - Left to those who use them: "insurgent"; "terrorist"; "freedom fighter"; "missing persons" and "enforced disappearance" each under the label of who uses it; "sardars' revolt".

- **Sources, by whose account they carry:** **Peshawar 2014:** the report of the judicial commission that the Supreme Court released in 2020: the report itself is asked of the ground work. **Counts:** the yearly reports of the Human Rights Commission of Pakistan, `https://hrcp-web.org/hrcpweb/publications/`; official counts in the National Assembly's papers; the figures on Afghan refugees and on the displaced of 2009 and 2014, by the source that counted them, as an open source prints them. **UN:** no paper is in the harvest, and its sites are closed to our programs. Asked of the ground work by hand, and waited for by nobody: the reports of the UN mission in Afghanistan on the protection of civilians, and the report of the working group on enforced disappearances on its visit to Pakistan in 2012 (no document number is known to us). **United States:** Foreign Relations of the United States for 1979 and after, and the speech in the table of labels. **Balochistan:** Raisani 2018, `https://njips.nust.edu.pk/index.php/njips/article/view/12`; the counts of the commission of inquiry on its own page. **Community voices:** see the table of labels. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | the residents of Waziristan in Radio Free Europe/Radio Liberty 2018 | yes | the page calls them Pashtuns; the two reporters are named |
  | the Ahmadi press office 2018 | yes | for its own community |
  | Ali 2026 | no | the academic view |
  | a ministry, an amendment, a president | no | official positions |
  | the published words of the families of the pupils | yes | in the core, as step 4 says: no label is theirs |
  | Raisani 2018 | no | it speaks as a scholar |
  | the Human Rights Commission of Pakistan, the commissions, the National Assembly | no | counters and official bodies |
  | Foreign Relations of the United States | no | an official position |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `event/the-army-public-school-peshawar` | `Finding of the judicial commission on the Army Public School` | needed | **none known.** Wanted: the report of the commission, released on 25 September 2020; it is asked of the ground work. The page that quotes it, `https://dawn.com/news/1581564/aps-attack-judicial-commission-report-made-public-on-sc-orders`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `event/the-army-public-school-peshawar` | `Official position of Pakistan` | needed | the Constitution (Twenty-first Amendment) Act, 2015, its preamble, `https://pakistani.org/pakistan/constitution/amendments/21amendment.html`: its fourth recital names the attack on the Army Public School at Peshawar of 16 December 2014 |
  | `topic/attacks-on-schools-shrines-and-markets-since-2001` | `Finding of the Supreme Court of Pakistan` | wished | **known, and not read.** The Supreme Court of Pakistan: a judgment on attacks of this kind; its site refuses our programs: the ground work is asked to save it by hand, and it counts as soon as it has been read. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `topic/attacks-on-schools-shrines-and-markets-since-2001` | `Official position of Pakistan` | needed | the Constitution (Twenty-first Amendment) Act, 2015, its preamble, `https://pakistani.org/pakistan/constitution/amendments/21amendment.html` |
  | `topic/attacks-on-schools-shrines-and-markets-since-2001` | `The Christian community's own account` | needed | **none known.** Wanted: a church, a bishop or a Christian author by name on this subject. The page of 17 August 2023, `https://www.dawn.com/news/1770581/at-mobs-mercy-christians-cry-out-for-justice`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `topic/attacks-on-schools-shrines-and-markets-since-2001` | `The Hazara community's own account` | needed | **none known.** Wanted: a Hazara writer, body or family on an attack. The page of 2 April 2023, `https://www.dawn.com/news/1745465`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `topic/attacks-on-schools-shrines-and-markets-since-2001` | `The Ahmadi community's own account` | needed | the community's press office, 24 May 2018, as in P-30d |
  | `topic/attacks-on-schools-shrines-and-markets-since-2001` | `The Twelver Shi'i community's own account` | needed | **none known.** Wanted: a Twelver Shi'i council, congregation or family on an attack. Until then the gap sentence |
  | `topic/the-wars-in-afghanistan-and-the-north-west-since-1979` | `Finding of the UN Security Council` | wished | a resolution on Afghanistan in the print of English Wikisource; when none can be read the label goes |
  | `topic/the-wars-in-afghanistan-and-the-north-west-since-1979` | `Academic consensus` | needed | Abid Ali, “Borderland, Resistance, and Neo-Pashtun Consciousness”, Critical Pakistan Studies 2026, `https://www.cambridge.org/core/journals/critical-pakistan-studies/article/borderland-resistance-and-neopashtun-consciousness-the-case-of-pashtun-tahafuz-protection-movement-in-pakistan/E6697EF186C33F4CDC8ED9EF5C94F152` (CC BY 4.0): a scholar of Swabi, by interviews: war, displacement and the special laws of the frontier shaped how Pashtuns of Pakistan speak of themselves, and Pashtuns who disagree are heard too. Nothing that a movement or a party says in it is cited |
  | `topic/the-wars-in-afghanistan-and-the-north-west-since-1979` | `Official position of Pakistan` | needed | Ministry of Foreign Affairs, 29 May 2013, `https://mofa.gov.pk/drone-attack-in-north-waziristan` |
  | `topic/the-wars-in-afghanistan-and-the-north-west-since-1979` | `Official position of the United States` | needed | President Obama, National Defense University, 23 May 2013, `https://obamawhitehouse.archives.gov/the-press-office/2013/05/23/remarks-president-barack-obama` |
  | `topic/the-wars-in-afghanistan-and-the-north-west-since-1979` | `The Pashtun community's own account` | needed | residents of Waziristan, by name, in Umar Daraz Wazir and Abubakar Siddique, “For Waziristan's Displaced, A Life Still In Limbo”, Radio Free Europe/Radio Liberty, 9 August 2018, `https://www.rferl.org/a/for-waziristan-s-displaced-a-life-still-in-limbo/29421947.html` |
  | `topic/balochistan-since-1948` | `Finding of the commission of inquiry on enforced disappearances` | wished | **none known.** Wanted: the counts of the commission of inquiry. Its site opens, and its page `https://coioed.pk/balochistan/` was empty on 27 December 2026. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `topic/balochistan-since-1948` | `Finding of the Supreme Court of Pakistan` | wished | **known, and not read.** The Supreme Court of Pakistan: an order on missing persons; its site refuses our programs: the ground work is asked to save it by hand, and it counts as soon as it has been read. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `topic/balochistan-since-1948` | `Academic debate` | needed | Raisani 2018, `https://njips.nust.edu.pk/index.php/njips/article/view/12` |
  | `topic/balochistan-since-1948` | `Official position of Pakistan` | needed | the Foreign Office, 29 August 2024, `https://mofa.gov.pk/press-releases/transcript-of-the-press-briefing-by-the-spokesperson-on-thursday-29-august-2024` |
  | `topic/balochistan-since-1948` | `The Baloch community's own account` | needed | **none known.** Wanted: Baloch families or authors by name, in their own words. The page of 2 March 2014, `https://dawn.com/news/1090417`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `topic/the-wars-in-afghanistan-and-the-north-west-since-1979`; `topic/balochistan-since-1948` (one gap: `The Baloch community's own account`).
  - Waits: `event/the-army-public-school-peshawar` (`Finding of the judicial commission on the Army Public School`); `topic/attacks-on-schools-shrines-and-markets-since-2001` (`The Christian community's own account`, `The Hazara community's own account`, `The Twelver Shi'i community's own account`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `x.frame` in `ingest/selected/fixed.json`; `content/reviews/pages.json`; `site/addresses.lock`; for the records that this order makes, `ingest/selected/wars-and-attacks-since-1979.json` with the step `{ "name": "wars-and-attacks-since-1979", "run": "selected", "stage": "library", "list": "wars-and-attacks-since-1979" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-52-wars-and-attacks-since-1979` from `main`. Open every source of “Inputs” and note the last page that was read. Ask `ground-work` at once for what “What is missing today” names. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked.
2. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. A `tie` is a sentence that a source says; `x.s.tie` names it. Without `tie`, an age, an area or an edge to a place a record gets no page, and no check says so. `flags` of each is `["contested","below-floor"]`: `contested` stays for good, `below-floor` goes out with the page (step “Reader A and reader B”).

   | `id` | `kind` | `label` | `desc` | What binds it to this land | The record |
   |---|---|---|---|---|---|
   | `event/the-army-public-school-peshawar` | `event` | The Army Public School, Peshawar, 16 December 2014 | The attack of 16 December 2014 on a school in Peshawar, in which most of the people killed were pupils. | `start` 16 December 2014, and `["occurred_at","place/peshawar"]` | by this order, in its own list |
   | `topic/attacks-on-schools-shrines-and-markets-since-2001` | `history` | Attacks on schools, shrines, mosques, churches and markets since 2001 | Attacks since 2001 that a court, a commission or an official count documents, with date, place and number of people killed. | `tie`: “The places that this page names lie in Pakistan.” | by this order, in its own list |
   | `topic/the-wars-in-afghanistan-and-the-north-west-since-1979` | `history` | The wars in Afghanistan and the north-west since 1979 | The wars in Afghanistan since 1979, the people who fled to Pakistan, and the fighting in the north-west since 2001. | `tie`: “People who fled the wars in Afghanistan came to Pakistan.” | by this order, in its own list |
   | `topic/balochistan-since-1948` | `history` | Balochistan since 1948 | The periods of armed conflict between Baloch groups and the state since 1948, and the people whom their families report as taken. | `tie`: “Balochistan is a province of Pakistan.” | by this order, in its own list |

   **`x.frame`** of each record is the value of `frame` in step 3. Write it into the record's row in its list in the same commit as the frame, not earlier: `check frames` fails when one stands without the other.
3. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The labels stand in the order of the check. A wished account without a source is left out here; when the search finds one, its label returns to the place that the table of labels gives it. One needed account without a source keeps its label and has its one sentence; with two, the page waits and its row is **not** committed (“A framed page”, step 4). No other label is put in, and the order never changes. `Academic debate` becomes `Academic consensus` only when two sources say that scholars agree.

   ```json
   {
   "event/the-army-public-school-peshawar": {"frame": "attacks-since-2001", "kind": "C", "labels": ["Finding of the judicial commission on the Army Public School", "Official position of Pakistan"], "left_to_others": ["terrorist", "martyr"], "way_out": "place/peshawar"},
   "topic/attacks-on-schools-shrines-and-markets-since-2001": {"frame": "attacks-since-2001", "kind": "C", "labels": ["Official position of Pakistan", "The Christian community's own account", "The Hazara community's own account", "The Ahmadi community's own account", "The Twelver Shi'i community's own account"], "left_to_others": ["terrorist", "martyr"], "way_out": "area/khyber-pakhtunkhwa"},
   "topic/the-wars-in-afghanistan-and-the-north-west-since-1979": {"frame": "wars-since-1979", "kind": "C", "labels": ["Finding of the UN Security Council", "Academic consensus", "Official position of Pakistan", "Official position of the United States", "The Pashtun community's own account"], "left_to_others": ["holy war", "holy warriors", "students"], "way_out": "area/khyber-pakhtunkhwa"},
   "topic/balochistan-since-1948": {"frame": "balochistan-since-1948", "kind": "C", "labels": ["Academic debate", "Official position of Pakistan", "The Baloch community's own account"], "left_to_others": ["insurgent", "terrorist", "freedom fighter", "missing persons", "enforced disappearance", "sardars' revolt"], "way_out": "area/balochistan"}
   }
   ```

4. **Write the pages,** each as “A framed page” says. Write the page on the school at Peshawar first: it is the example page of kind C. It is an event, and Q18670313 is the item of the **school**: no number is written into this record.
   - **The label of the commission** is `Finding of the judicial commission on the Army Public School`. Section 2 of the frames asks for it (“Finding of the court or commission”) and section 1 does not list it: add “the judicial commission on the Army Public School” to the line `Finding of <body>` of section 1 in the same pull request.
   - **The families of the pupils** are the community attacked, and no label of section 1 is theirs. Their published words stand in the agreed core, attributed and dated. Nobody calls them by a people that they do not name themselves.
   - The page on the attacks has one row for each attack that a court, a commission or an official count documents: date, place, number of people killed, source. It starts with places whose pages the museum has: the shrine of Data Ganj Bakhsh, the shrine of Lal Shahbaz Qalandar at Sehwan, All Saints Church at Peshawar, the Hazara quarters of Quetta. No list calls itself complete. A finding of a commission or of another court stands in its row, by name, and gets no label.
   - **What the pages tell without a paper of the United Nations** (rule “Papers of the United Nations” of this folder's README): the page on the wars has the label `Finding of the UN Security Council` only when a resolution on Afghanistan was read, in the paper or in the print of English Wikisource; else the label goes, and the page stands on scholars, both states and the Pashtun account. The number of Afghan refugees is that of the UN refugee agency as another open source prints it, and the sentence names both; without one the form number 5 of section 4 is left out. The page on Balochistan has no label for the UN working group on enforced disappearances: section 1 lacks it, and its reports have not been read. The closing part of each page names what is missing.
5. No tension card belongs to this order by section 5 of the frames.
6. Read the pages that already touch these subjects: `/age/pakistan/`, `/place/peshawar/`, `/place/quetta/`, `/place/karachi/`, `/area/khyber-pakhtunkhwa/`, `/area/balochistan/`. Each has one dated line and the link, and nothing that this order does not have.
7. **Which pages go in.** Count for each page the needed accounts without a source. None or one, and two accounts or more with a source: the page goes in, and the one gap has its sentence. Two or more: the page waits as “A framed page”, step 4, says, and leaves nothing half done: `below-floor` and `contested` stay; no frame, no text, no `x.frame`, no `x.tensions`, no row in `ingest/frames.json` and no card is committed; one row in `docs/work-orders/QUESTIONS.md` holds the id of the page with its class and names the source that is wanted. The other pages are merged without it. A card of several pages goes in with the first of them, with the readings that have a source.
8. Reader A and reader B for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json` in the form of “A framed page”, step 10. In the same commit take `below-floor` out of the `flags` of each record whose page is read; `contested` stays. Import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- **The seven sentences** of section 4 of the frames are written as they stand there. Only `<number>`, `<year>` and `<source>` are filled, each from a document that was read; a sentence whose document nobody has read is left out, and the closing part of the page names it. The founder kept them on 26 December 2026: no question is open.
- The form for an attack is that of the row: “On <date> militants attacked <place> and killed <number> people”. Never the group's name, its claim or its reasons, not even in a source's title. A sentence that needs them is not written.
- “the authorities in Kabul” for 1996 to 2001 and since August 2021; “Afghan fighters against the Soviet army”; “strikes by unmanned United States aircraft”.
- The dead are not listed by name. A person with a record of their own is named, and the page tells their work first. Children are never named.
- No picture on any page of this order.
- Armed Baloch groups are “armed Baloch groups”. “missing persons” and “enforced disappearance” stand under the label of who uses them.
- The commit messages, file names and the pull request follow the same rules as the pages.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the check of the hard block stops a word that you hold for harmless: give the number of the entry and the line, change nothing in the list;
- a page would have one account with a source alone: it waits;
- a source counts the dead of the state and of militants in one number: say so in the sentence;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `node .engine/bin/museum.ts check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `python3 -I docs/work-orders/proof.py read event/the-army-public-school-peshawar topic/attacks-on-schools-shrines-and-markets-since-2001 topic/the-wars-in-afghanistan-and-the-north-west-since-1979 topic/balochistan-since-1948` | 0 without a line of two readers, or only pages that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-army-public-school-peshawar.md content/en/topic/attacks-on-schools-shrines-and-markets-since-2001.md content/en/topic/the-wars-in-afghanistan-and-the-north-west-since-1979.md content/en/topic/balochistan-since-1948.md` | core 300 to 600 words; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-52-five.md 5 content/en/event/the-army-public-school-peshawar.md content/en/topic/attacks-on-schools-shrines-and-markets-since-2001.md content/en/topic/the-wars-in-afghanistan-and-the-north-west-since-1979.md content/en/topic/balochistan-since-1948.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: a law or a military operation after 16 December 2014 is tied to the attack on the school only by a document that names the attack as its cause. |
| `for p in event/the-army-public-school-peshawar topic/attacks-on-schools-shrines-and-markets-since-2001 topic/the-wars-in-afghanistan-and-the-north-west-since-1979 topic/balochistan-since-1948; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card, without a seal and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
