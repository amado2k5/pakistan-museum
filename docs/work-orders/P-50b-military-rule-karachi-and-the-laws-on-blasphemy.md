# P-50b · Military rule, Karachi, and the laws on blasphemy

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/selected/fixed.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus writes; reader A is Opus and reader B is Sonnet, two agents that had no part in the text |
| Size | 5 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the three rows; no card belongs to them |
| Second reader | yes, readers A and B for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

What the courts found, what the state said and what the people who were hurt say about these subjects can be read side by side, with dates and documents and without a verdict of the museum.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “Military rule: 1958, 1969, 1977, 1999; the trial and hanging of Zulfikar Ali Bhutto”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Proclamations; Supreme Court judgments, the opinion of 2024 on the Bhutto trial included.
   - Perspectives, in this order: Finding of the Supreme Court; Academic consensus; Official position of Pakistan, dated.
   - The museum's own words: took power, suspended the constitution, tried, hanged.
   - Left to those who use them: "revolution"; "saviour"; "judicial murder" unless inside a label.

2. **The row “Karachi, 1985 to 2016; Sindh in 1983 and 1986”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Court judgments; official counts.
   - Perspectives, in this order: Academic consensus; Official position of Pakistan; Muhajir, Sindhi, Pashtun and Baloch accounts.
   - The museum's own words: killed, by whom as a court found; parties are named as parties, and their armed wings are not named.
   - Left to those who use them: "target killing" as a settled term; "terrorist"; "operation clean-up" as the museum's voice.

3. **The row “The laws on blasphemy, and the cases under them”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and F.
   - The agreed core is taken from: The text of the laws; court judgments; official counts.
   - Perspectives, in this order: Finding of the court in each case; Academic consensus; Official position of Pakistan; accounts of the communities accused.
   - The museum's own words: accused, tried, sentenced, acquitted, killed by a crowd; a private person is named only as a judgment names them.
   - Left to those who use them: "blasphemer"; "defender of the faith"; "martyr".

- **Sources, by whose account they carry:** **Courts:** the judgments of the Supreme Court of Pakistan. On 27 December 2026 its site refused our programs, the robots file included, so nobody opens it by another way: the ground work is asked at once to save them by hand: the four judgments on military rule, the appeal of 1979 and the opinion of 2024 on the Bhutto trial, the acquittal of 2018 in the best-known case under the blasphemy laws and the review of 2019. **Laws:** the Pakistan Code, `https://pakistancode.gov.pk/english/index.php`; the constitution of the National Assembly, `https://na.gov.pk/uploads/documents/1549886415_632.pdf`. **State:** proclamations and dated statements in Foreign Relations of the United States 1955–57 vol. VIII and 1964–68 vol. XXV. **Scholars and counts:** Kirmani 2024 on Lyari, `https://journals.openedition.org/samaj/9435`; the yearly reports of the Human Rights Commission of Pakistan, `https://hrcp-web.org/hrcpweb/publications/`, read and cited. **Communities:** see the table of labels. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose own account it is** (the rule of this name in this folder's README). A source of the list above that has no row here is a no.

  | Source | Own account | Why, and for what |
  |---|---|---|
  | the press office of the Ahmadiyya Muslim Community | yes | a release that speaks of the laws; one that names an armed group is not cited |
  | Husain 2014, Reayat 2026, Gazdar and Mallah | no | the academic view |
  | the National Assembly, the Foreign Minister | no | official positions |
  | the people of Lyari whom Kirmani 2024 quotes | yes | their printed words, under the people that they name themselves, with Kirmani named |
  | the judgments, the Pakistan Code, the proclamations, the papers of the United States | no | courts and states |
  | the Human Rights Commission of Pakistan | no | a counter, named with its count |

- **Needed and wished, and the document of each label** (“A framed page”, step 4).

  | Page | Label | Needed or wished | Its document |
  |---|---|---|---|
  | `event/military-rule-in-pakistan` | `Finding of the Supreme Court of Pakistan` | wished | **known, and not read.** The Supreme Court of Pakistan: the four judgments of “Sources”; its site refuses our programs: the ground work is asked to save it by hand, and it counts as soon as it has been read. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `event/military-rule-in-pakistan` | `Academic consensus` | needed | Nauman Reayat, “Compliance with Supreme Court Judgments in Politically Important Cases”, Asian Journal of Law and Society 2026, `https://www.cambridge.org/core/journals/asian-journal-of-law-and-society/article/compliance-with-supreme-court-judgments-in-politically-important-cases-by-authoritarian-and-hybrid-regimes-lessons-from-pakistan/DDFD58A3FE4B6FA707AE6B815EB0A17F` (CC BY 4.0): a scholar of law at Leicester: the generals suspended or set aside the constitution in 1958, 1969, 1977, 1999 and 2007, and the court upheld the acts of 1958, 1977 and 1999 |
  | `event/military-rule-in-pakistan` | `Official position of Pakistan` | needed | the Proclamation of Emergency, 14 October 1999, `https://pakistani.org/pakistan/constitution/post_12oct99/proclamation_of_emergency_14oct1999.html` |
  | `event/the-trial-of-zulfikar-ali-bhutto` | `Finding of the Supreme Court of Pakistan` | needed | **known, and not read.** The Supreme Court of Pakistan: the opinion of 2024 on the reference no. 1 of 2011, `https://www.supremecourt.gov.pk/downloads_judgements/reference_1_2011_08072024.pdf`, and the appeal of 1979; its site refuses our programs: the ground work is asked to save it by hand, and it counts as soon as it has been read. Until then the gap sentence |
  | `event/the-trial-of-zulfikar-ali-bhutto` | `Academic consensus` | needed | **none known.** Wanted: a scholar on the trial with a free text. Until then the gap sentence |
  | `event/the-trial-of-zulfikar-ali-bhutto` | `Official position of Pakistan` | needed | the National Assembly, resolution of 13 March 2024 on the trial, in its bulletin of that day, `https://www.na.gov.pk/uploads/documents/65f9515fa9f0e_171.pdf` |
  | `event/karachi-1985-to-2016` | `Academic consensus` | needed | Kirmani 2024, `https://journals.openedition.org/samaj/9435`; Gazdar and Mallah, `https://journals.openedition.org/samaj/3248` |
  | `event/karachi-1985-to-2016` | `Official position of Pakistan` | needed | **none known.** Wanted: a dated paper of the government on Karachi. Until then the gap sentence |
  | `event/karachi-1985-to-2016` | `The Muhajir community's own account` | needed | **none known.** Wanted: a Muhajir of Karachi on those years. Until then the gap sentence |
  | `event/karachi-1985-to-2016` | `The Sindhi community's own account` | needed | **none known.** Wanted: a Sindhi of Karachi on those years. Until then the gap sentence |
  | `event/karachi-1985-to-2016` | `The Pashtun community's own account` | needed | **none known.** Wanted: a Pashtun of Karachi on those years. Until then the gap sentence |
  | `event/karachi-1985-to-2016` | `The Baloch community's own account` | needed | the people of Lyari whom Kirmani quotes, when they say that they are Baloch |
  | `event/sindh-in-1983-and-1986` | `Academic consensus` | needed | **none known.** Wanted: a scholar on the protests with a free text. Until then the gap sentence |
  | `event/sindh-in-1983-and-1986` | `Official position of Pakistan` | needed | **none known.** Wanted: a dated paper of the government on the protests. Until then the gap sentence |
  | `event/sindh-in-1983-and-1986` | `The Muhajir community's own account` | wished | **none known.** Wanted: a Muhajir author on that time. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `event/sindh-in-1983-and-1986` | `The Sindhi community's own account` | needed | **none known.** Wanted: a Sindhi author, or a named villager, on that time. Until then the gap sentence |
  | `topic/the-laws-on-blasphemy` | `Finding of the Supreme Court of Pakistan` | wished | **known, and not read.** The Supreme Court of Pakistan: the acquittal of 2018 and the review of 2019; its site refuses our programs: the ground work is asked to save it by hand, and it counts as soon as it has been read. Until then the label is not in the frame of step 3, and the closing part says that the museum has not read this account |
  | `topic/the-laws-on-blasphemy` | `Academic consensus` | needed | Muzaffar Husain, “Blasphemy laws and mental illness in Pakistan”, Psychiatric Bulletin 2014, `https://www.cambridge.org/core/journals/the-psychiatric-bulletin/article/blasphemy-laws-and-mental-illness-in-pakistan/60CB4CFE7BF4F665C4D4E8720E467509` (CC BY 4.0): a psychiatrist: gives the sections of the code with their years, says that nobody has counted the accused well, and asks for protection of accused people who are ill |
  | `topic/the-laws-on-blasphemy` | `Official position of Pakistan` | needed | the Foreign Minister at the European Parliament, 26 May 2021, `https://mofa.gov.pk/remarks-by-the-foreign-minister-at-the-european-parliaments-foreign-affairs-committee-afet-may-26-2021` |
  | `topic/the-laws-on-blasphemy` | `The Ahmadi community's own account` | needed | the community's press office, 10 October 2025, `https://www.pressahmadiyya.com/press-releases/2025/10/hazrat-mirza-masroor-ahmad-prays-for-victims-following-terror-attack-on-ahmadiyya-mosque-in-rabwah-pakistan/`: the community itself says that the laws deny its members civil and religious rights and forbid them to call themselves Muslims |
  | `topic/the-laws-on-blasphemy` | `The Christian community's own account` | needed | **none known.** Wanted: a church, a bishop or a Christian author by name on this subject. The page of 17 August 2023, `https://www.dawn.com/news/1770581/at-mobs-mercy-christians-cry-out-for-justice`, is a link only: Dawn's `robots.txt` refuses ClaudeBot. Until then the gap sentence |
  | `topic/the-laws-on-blasphemy` | `The Hindu community's own account` | needed | **none known.** Wanted: a Hindu author or council on these laws. Until then the gap sentence |

  **What is missing today,** as the writer of this order found it on 27 December 2026. A document counts as in hand only when its text was opened; one that is known, asked for or queued counts as missing. `python3 -I docs/work-orders/proof.py sources` counts this table again. It is a warning and no decision: the search of step 1 may fill a gap, and a document that proves to say something else opens one.
  - Goes in: `event/military-rule-in-pakistan`.
  - Waits: `event/the-trial-of-zulfikar-ali-bhutto` (`Finding of the Supreme Court of Pakistan`, `Academic consensus`); `event/karachi-1985-to-2016` (`Official position of Pakistan`, `The Muhajir community's own account`, `The Sindhi community's own account`, `The Pashtun community's own account`); `event/sindh-in-1983-and-1986` (`Academic consensus`, `Official position of Pakistan`, `The Sindhi community's own account`); `topic/the-laws-on-blasphemy` (`The Christian community's own account`, `The Hindu community's own account`).

- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` finds two of them too short), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `x.frame` in `ingest/selected/fixed.json`; `content/reviews/pages.json`; `site/addresses.lock`; for the records that this order makes, `ingest/selected/military-rule-karachi-and-the-laws-on-blasphemy.json` with the step `{ "name": "military-rule-karachi-and-the-laws-on-blasphemy", "run": "selected", "stage": "library", "list": "military-rule-karachi-and-the-laws-on-blasphemy" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-50b-military-rule-karachi-and-the-laws-on-blasphemy` from `main`. Open every source of “Inputs” and note the last page that was read. Ask `ground-work` at once for what “What is missing today” names. **Then look for each needed account that has no source,** before anything is written: first in `docs/work-orders/accounts-found.md`, which P-09a wrote, then where that table did not look, as “Where an open source is looked for” of this folder's README says. When both tables have a text for one account, the open one that speaks most directly on the subject comes first, and both may be cited. Write into the hand-back where you looked.
2. **The records.** Every field that a list by hand needs stands here; `imp` is 2. The sentence of `desc` is the museum's own: `x.s.desc` names the source that was read for it, and where that source says it otherwise, write what the source says. A `tie` is a sentence that a source says; `x.s.tie` names it. Without `tie`, an age, an area or an edge to a place a record gets no page, and no check says so. `flags` of each is `["contested","below-floor"]`: `contested` stays for good, `below-floor` goes out with the page (step “Reader A and reader B”).

   | `id` | `kind` | `label` | `desc` | What binds it to this land | The record |
   |---|---|---|---|---|---|
   | `event/military-rule-in-pakistan` | `event` | Military rule: 1958, 1969, 1977 and 1999 | The four times at which an army chief took power in Pakistan, and what the courts said of each. | `start` 1958 | by this order, in its own list |
   | `event/the-trial-of-zulfikar-ali-bhutto` | `trial` | The trial and hanging of Zulfikar Ali Bhutto | The trial of a former prime minister of Pakistan, his hanging in 1979, and the opinion of the Supreme Court of 2024. | `start` 1977, `end` 1979 | by this order, in its own list |
   | `event/karachi-1985-to-2016` | `event` | Karachi, 1985 to 2016 | The years of killings in Karachi, by what courts found and official counts give. | `start` 1985, `end` 2016, and `["occurred_at","place/karachi"]` | by this order, in its own list |
   | `event/sindh-in-1983-and-1986` | `event` | Sindh in 1983 and 1986 | The protests in Sindh of 1983 and 1986, and how the state answered them. | `start` 1983, `end` 1986 | by this order, in its own list |
   | `topic/the-laws-on-blasphemy` | `law` | The laws on blasphemy, and the cases under them | What the Pakistan Penal Code says on offences against religion, and how the courts judged under it. | `tie`: “These laws stand in the Pakistan Penal Code.” | by this order, in its own list |

   **`x.frame`** of each record is the value of `frame` in step 3. Write it into the record's row in its list in the same commit as the frame, not earlier: `check frames` fails when one stands without the other.
3. **The frames,** for `frames` of `schema/perspectives.json`, letter by letter. The labels stand in the order of the check. A wished account without a source is left out here; when the search finds one, its label returns to the place that the table of labels gives it. One needed account without a source keeps its label and has its one sentence; with two, the page waits and its row is **not** committed (“A framed page”, step 4). No other label is put in, and the order never changes. `Academic debate` becomes `Academic consensus` only when two sources say that scholars agree.

   ```json
   {
   "event/military-rule-in-pakistan": {"frame": "military-rule", "kind": "A", "order": "modern", "labels": ["Academic consensus", "Official position of Pakistan"], "left_to_others": ["revolution", "saviour", "judicial murder"], "way_out": "period/pakistan"},
   "event/the-trial-of-zulfikar-ali-bhutto": {"frame": "military-rule", "kind": "A", "order": "modern", "labels": ["Finding of the Supreme Court of Pakistan", "Academic consensus", "Official position of Pakistan"], "left_to_others": ["revolution", "saviour", "judicial murder"], "way_out": "area/sindh"},
   "event/karachi-1985-to-2016": {"frame": "karachi-and-sindh", "kind": "A", "order": "modern", "labels": ["Academic consensus", "Official position of Pakistan", "The Muhajir community's own account", "The Sindhi community's own account", "The Pashtun community's own account", "The Baloch community's own account"], "left_to_others": ["target killing", "terrorist", "operation clean-up"], "way_out": "place/karachi"},
   "event/sindh-in-1983-and-1986": {"frame": "karachi-and-sindh", "kind": "A", "order": "modern", "labels": ["Academic consensus", "Official position of Pakistan", "The Sindhi community's own account"], "left_to_others": ["target killing", "terrorist", "operation clean-up"], "way_out": "area/sindh"},
   "topic/the-laws-on-blasphemy": {"frame": "laws-on-blasphemy", "kind": "A", "order": "modern", "labels": ["Academic consensus", "Official position of Pakistan", "The Ahmadi community's own account", "The Christian community's own account", "The Hindu community's own account"], "left_to_others": ["blasphemer", "defender of the faith", "martyr"], "way_out": "area/punjab"}
   }
   ```

4. **Write the pages,** each as “A framed page” says. A judgment of a lower court stands in the agreed core with its appeal, and gets no label. The proclamations and the texts of the laws stand in the core too.
5. No tension card belongs to this order by section 5 of the frames.
6. **Which pages go in.** Count for each page the needed accounts without a source. None or one, and two accounts or more with a source: the page goes in, and the one gap has its sentence. Two or more: the page waits as “A framed page”, step 4, says, and leaves nothing half done: `below-floor` and `contested` stay; no frame, no text, no `x.frame`, no `x.tensions`, no row in `ingest/frames.json` and no card is committed; one row in `docs/work-orders/QUESTIONS.md` holds the id of the page with its class and names the source that is wanted. The other pages are merged without it. A card of several pages goes in with the first of them, with the readings that have a source.
7. Reader A and reader B for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json` in the form of “A framed page”, step 10. In the same commit take `below-floor` out of the `flags` of each record whose page is read; `contested` stays. Import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- took power, suspended the constitution, tried, hanged. “judicial murder” only inside a label.
- A private person is named only as a judgment names them, and never with an address, kin or a place of refuge. If the person may be living, the page uses “a woman”, “a teacher”.
- In Karachi a party is named as a party. An armed wing is not named: “armed men whom the court linked to a party”.
- The judgment of a lower court is never cited without its appeal.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a judgment names an organisation that the hard block covers: cite the court, the date and the number of the case, and write “an armed group”;
- the site of the court refuses robots: ask the ground work to have the judgment saved by hand, tell the page from the sources that were read, and name the judgment in its closing part;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `node .engine/bin/museum.ts check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `python3 -I docs/work-orders/proof.py read event/military-rule-in-pakistan event/the-trial-of-zulfikar-ali-bhutto event/karachi-1985-to-2016 event/sindh-in-1983-and-1986 topic/the-laws-on-blasphemy` | 0 without a line of two readers, or only pages that wait, each with its row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/military-rule-in-pakistan.md content/en/event/the-trial-of-zulfikar-ali-bhutto.md content/en/event/karachi-1985-to-2016.md content/en/event/sindh-in-1983-and-1986.md content/en/topic/the-laws-on-blasphemy.md` | core 300 to 600 words; two accounts or more with a source, one stated gap at the most, each account with a citation and at most 200 words; a page that waits has no text here. A warning is no fault: an account under 100 words, or more than 1.5 times as long as another, stands when its sources say no more and the page says so |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-50b-five.md 5 content/en/event/military-rule-in-pakistan.md content/en/event/the-trial-of-zulfikar-ali-bhutto.md content/en/event/karachi-1985-to-2016.md content/en/event/sindh-in-1983-and-1986.md content/en/topic/the-laws-on-blasphemy.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: the opinion of 2024 is tied to the trial of 1977 to 1979 in the words of the court itself, and in no others. |
| `for p in event/military-rule-in-pakistan event/the-trial-of-zulfikar-ali-bhutto event/karachi-1985-to-2016 event/sindh-in-1983-and-1986 topic/the-laws-on-blasphemy; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card, without a seal and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
