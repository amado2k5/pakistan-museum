# P-54c · Shi'i and Sunni, the schools, the shrines, and the question on the Ahmadis

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-30d |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
| Size | 4 pages; the core of each 300 to 500 words, each account 100 to 200 words. Counted from the two rows |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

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

- **Sources, by whose account they carry:** The founding documents of the schools, each by its own printed book with year and page: the ground work has none of them; ask for the free editions, and take care that no title or publisher is one that the hard block covers. Arabic, Persian and Urdu books of 1931 or later: citation only. Nicholson 1911, `kashfalmahjub00usmauoft`, for a Sufi book of this land; the slice's page of the shrine at Lahore. For the Ahmadis: the second amendment and the ordinance of 1984 in the Pakistan Code; the court judgments; `in.ernet.dli.2015.219408` and `in.ernet.dli.2015.215977`; the academic view is missing: ask. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/schools-shrines-and-the-question-on-the-ahmadis.json` with the step `{ "name": "schools-shrines-and-the-question-on-the-ahmadis", "run": "selected", "stage": "library", "list": "schools-shrines-and-the-question-on-the-ahmadis" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/P-54c-schools-shrines-and-the-question-on-the-ahmadis` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `topic/shii-and-sunni-in-pakistan`, “Shi'i and Sunni in this land” | F, `islamic` | `As Sunni tradition tells it`; `Academic consensus`; `As Shi'i tradition tells it` | `place/multan` |
   | `topic/deobandi-barelvi-and-ahl-i-hadith`, “Deobandi, Barelvi and Ahl-i Hadith” | F, `islamic` | `As Sunni tradition tells it`, with each school under its own name inside the account; `Academic consensus` | `area/punjab` |
   | `topic/the-sufi-shrines`, “The Sufi shrines, and what Muslims say about visiting them” | F, `islamic` | `As Sunni tradition tells it`; `Academic consensus`; `As Sufi tradition tells it`; `As Shi'i tradition tells it` | `area/sindh` |
   | `topic/the-question-on-the-ahmadis`, “The question on which Muslims and the Ahmadiyya community differ” | F, `islamic` | `As Sunni tradition tells it`; `Academic consensus`; `Ahmadi's own account` | `group/the-ahmadiyya-community` only when that page has no frame; else `area/punjab` |

   The fourth page has the order Sunni sources, academic view, Ahmadi account, as the row of the frames and the engine's order `islamic` have it. The community's own page (P-30d, kind D) keeps the Ahmadi account first. A way out never leads to a framed page (the check stops it): use `area/punjab`.

3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that P-04 or P-05 made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/shii-and-sunni-in-pakistan` | `tie`: “Sunni and Shi'i Muslims live in Pakistan.” |
   | `topic/deobandi-barelvi-and-ahl-i-hadith` | `tie`: “The three schools have mosques in Pakistan.” |
   | `topic/the-sufi-shrines` | `tie`: “The shrines that this page names stand in Pakistan.” |
   | `topic/the-question-on-the-ahmadis` | `tie`: “The constitution of Pakistan speaks of this question since 1974.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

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
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-500 account=100-200 content/en/topic/shii-and-sunni-in-pakistan.md content/en/topic/deobandi-barelvi-and-ahl-i-hadith.md content/en/topic/the-sufi-shrines.md content/en/topic/the-question-on-the-ahmadis.md` | core 300 to 500 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-54c-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every school that the cited books name stands on the page or in its list of gaps, not only the three of the title. |
| `for p in topic/shii-and-sunni-in-pakistan topic/deobandi-barelvi-and-ahl-i-hadith topic/the-sufi-shrines topic/the-question-on-the-ahmadis; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
