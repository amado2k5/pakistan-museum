# P-52 · The wars since 1979, the attacks since 2001, and Balochistan since 1948

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; the seven sentences of section 4 of the frames, which the founder kept on 26 December 2026 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
| Size | 4 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the three rows and section 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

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

- **Sources, by whose account they carry:** **Peshawar 2014:** the report of the judicial commission that the Supreme Court released in 2020: ask the ground work for a page that is open. **Counts:** the yearly reports of the Human Rights Commission of Pakistan, `https://hrcp-web.org/hrcpweb/publications/`; official counts in the National Assembly's papers; the UN refugee agency's figures on Afghan refugees and on the displaced of 2009 and 2014 (not in the harvest: ask). **UN:** the reports on Afghanistan and those of the working group on enforced disappearances, by document number: the ground work has none. **United States:** Foreign Relations of the United States for 1979 and after, and dated statements. **Balochistan:** Raisani 2018, `https://njips.nust.edu.pk/index.php/njips/article/view/12`; the counts of the commission of inquiry on its own page. **Community voices:** thin or missing; the pages say so. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/wars-and-attacks-since-1979.json` with the step `{ "name": "wars-and-attacks-since-1979", "run": "selected", "stage": "library", "list": "wars-and-attacks-since-1979" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/P-52-wars-and-attacks-since-1979` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-army-public-school-peshawar`, “The Army Public School, Peshawar, 16 December 2014” (Q18670313): the example page of kind C | C, `modern` | `Finding of the judicial commission`; `Official position of Pakistan`; the account of the community attacked, with its label from section 1 | `place/peshawar` |
   | `topic/attacks-on-schools-shrines-and-markets-since-2001`, “Attacks on schools, shrines, mosques, churches and markets since 2001” | C, `modern` | `Finding of <the court or commission>`; `Official position of Pakistan`; the own accounts Christian, Hazara, Ahmadi, Twelver Shi'i | `area/khyber-pakhtunkhwa` |
   | `topic/the-wars-in-afghanistan-and-the-north-west-since-1979`, “The wars in Afghanistan and the north-west since 1979” | C, `modern` | `Finding of <UN body>`; `Academic consensus`; `Official position of Pakistan`, `Official position of the United States`; Pashtun | `area/khyber-pakhtunkhwa` |
   | `topic/balochistan-since-1948`, “Balochistan since 1948” | C, `modern` | `Finding of the commission of inquiry on enforced disappearances`, `Finding of the Supreme Court of Pakistan`, `Finding of the UN working group on enforced disappearances`; `Academic consensus` or `Academic debate`; `Official position of Pakistan`; Baloch | `area/balochistan` |

   The page on the attacks has one row for each attack that a court, a commission or an official count documents: date, place, number of people killed, source. It starts with places whose pages the museum has: the shrine of Data Ganj Bakhsh, the shrine of Lal Shahbaz Qalandar at Sehwan, All Saints Church at Peshawar, the Hazara quarters of Quetta. No list calls itself complete.

3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that P-04 or P-05 made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-army-public-school-peshawar` | `start` 16 December 2014, and `["occurred_at","place/peshawar"]` |
   | `topic/attacks-on-schools-shrines-and-markets-since-2001` | `tie`: “The places that this page names lie in Pakistan.” |
   | `topic/the-wars-in-afghanistan-and-the-north-west-since-1979` | `tie`: “People who fled the wars in Afghanistan came to Pakistan.” |
   | `topic/balochistan-since-1948` | `tie`: “Balochistan is a province of Pakistan.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Read the pages that already touch these subjects: `/age/pakistan/`, `/place/peshawar/`, `/place/quetta/`, `/place/karachi/`, `/area/khyber-pakhtunkhwa/`, `/area/balochistan/`. Each has one dated line and the link, and nothing that this order does not have.
6. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
7. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- **The seven sentences** of section 4 of the frames are written as they stand there. Only `<number>`, `<year>` and `<source>` are filled, each from a document that was read. The founder kept them on 26 December 2026: no question is open.
- The form for an attack is that of the row: “On <date> militants attacked <place> and killed <number> people”. Never the group's name, its claim or its reasons, not even in a source's title. A sentence that needs them is not written.
- “the authorities in Kabul” for 1996 to 2001 and since August 2021; “Afghan fighters against the Soviet army”; “strikes by unmanned United States aircraft”.
- The dead are not listed by name. A person with a record of their own is named, and the page tells their work first. Children are never named.
- No picture on any page of this order.
- Armed Baloch groups are “armed Baloch groups”. “missing persons” and “enforced disappearance” stand under the label of who uses them.
- The commit messages, file names and the pull request follow the same rules as the pages.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the check of the hard block stops a word that you hold for harmless: give the number of the entry and the line, change nothing in the list;
- a page would have one account alone;
- a source counts the dead of the state and of militants in one number: say so in the sentence;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-army-public-school-peshawar.md content/en/topic/attacks-on-schools-shrines-and-markets-since-2001.md content/en/topic/the-wars-in-afghanistan-and-the-north-west-since-1979.md content/en/topic/balochistan-since-1948.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-52-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: a law or a military operation after 16 December 2014 is tied to the attack on the school only by a document that names the attack as its cause. |
| `for p in event/the-army-public-school-peshawar topic/attacks-on-schools-shrines-and-markets-since-2001 topic/the-wars-in-afghanistan-and-the-north-west-since-1979 topic/balochistan-since-1948; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card, without a seal and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
