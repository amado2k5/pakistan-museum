# P-50b · Military rule, Karachi, and the laws on blasphemy

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
| Size | 5 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the three rows; no card belongs to them |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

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

- **Sources, by whose account they carry:** **Courts:** the judgments of the Supreme Court of Pakistan on its own site, read page by page after its robots.txt: the four judgments on military rule, the appeal of 1979 and the opinion of 2024 on the Bhutto trial, the acquittal of 2018 in the best-known case under the blasphemy laws and the review of 2019. **Laws:** the Pakistan Code, `https://pakistancode.gov.pk/english/index.php`; the constitution of the National Assembly, `https://na.gov.pk/uploads/documents/1549886415_632.pdf`. **State:** proclamations and dated statements in Foreign Relations of the United States 1955–57 vol. VIII and 1964–68 vol. XXV. **Scholars and counts:** Kirmani 2024 on Lyari, `https://journals.openedition.org/samaj/9435`; the yearly reports of the Human Rights Commission of Pakistan, `https://hrcp-web.org/hrcpweb/publications/`, read and cited. **Communities:** thin; name what is missing. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/military-rule-karachi-and-the-laws-on-blasphemy.json` with the step `{ "name": "military-rule-karachi-and-the-laws-on-blasphemy", "run": "selected", "stage": "library", "list": "military-rule-karachi-and-the-laws-on-blasphemy" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/P-50b-military-rule-karachi-and-the-laws-on-blasphemy` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/military-rule-in-pakistan`, “Military rule: 1958, 1969, 1977 and 1999” | A, `modern` | `Finding of the Supreme Court of Pakistan`; `Academic consensus`; `Official position of Pakistan`, dated | `period/pakistan` |
   | `event/the-trial-of-zulfikar-ali-bhutto`, “The trial and hanging of Zulfikar Ali Bhutto” (the person: Q131355) | A, `modern` | the same | `area/sindh` |
   | `event/karachi-1985-to-2016`, “Karachi, 1985 to 2016” | A, `modern` | `Academic consensus`; `Official position of Pakistan`; the own accounts Muhajir, Sindhi, Pashtun, Baloch | `place/karachi` |
   | `event/sindh-in-1983-and-1986`, “Sindh in 1983 and 1986” | A, `modern` | the same, as far as each has a source | `area/sindh` |
   | `topic/the-laws-on-blasphemy`, “The laws on blasphemy, and the cases under them” | A, `modern` | `Finding of the Supreme Court of Pakistan`, or of another court that is named; `Academic consensus`; `Official position of Pakistan`; the own accounts of the communities accused: Ahmadi, Christian, Hindu | `area/punjab` |

3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that P-04 or P-05 made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/military-rule-in-pakistan` | `start` 1958 |
   | `event/the-trial-of-zulfikar-ali-bhutto` | `start` 1977, `end` 1979 |
   | `event/karachi-1985-to-2016` | `start` 1985, `end` 2016, and `["occurred_at","place/karachi"]` |
   | `event/sindh-in-1983-and-1986` | `start` 1983, `end` 1986 |
   | `topic/the-laws-on-blasphemy` | `tie`: “These laws stand in the Pakistan Penal Code.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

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
- the site of the court refuses robots: the judgment goes to the by-hand list of the ground work, and the page waits;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 5 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/military-rule-in-pakistan.md content/en/event/the-trial-of-zulfikar-ali-bhutto.md content/en/event/karachi-1985-to-2016.md content/en/event/sindh-in-1983-and-1986.md content/en/topic/the-laws-on-blasphemy.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-50b-five.md 25` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: the opinion of 2024 is tied to the trial of 1977 to 1979 in the words of the court itself, and in no others. |
| `for p in event/military-rule-in-pakistan event/the-trial-of-zulfikar-ali-bhutto event/karachi-1985-to-2016 event/sindh-in-1983-and-1986 topic/the-laws-on-blasphemy; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card, without a seal and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
