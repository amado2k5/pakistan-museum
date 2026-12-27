# P-51 · Jammu and Kashmir, the princely states, and the frontier

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
| Size | 4 pages and 1 card; the core of each 400 to 600 words, each account 100 to 200 words. Counted from the three rows and section 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The status of Jammu and Kashmir, the accession of the princely states and the border with Afghanistan are told by documents and dates, and each state and people says in its own words what it holds. The museum gives no verdict, and says so on every map.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “Jammu and Kashmir”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: UN Security Council resolution 47 and those that followed; the ceasefire line of 1949 and the Line of Control of 1972; the Simla Agreement; the boundary agreement of 1963 between China and Pakistan; the reports of the UN human rights office; counts with who counted.
   - Perspectives, in this order: Findings of UN bodies; Academic consensus or debate; Official positions of China, India and Pakistan, in alphabetical order; Kashmiri accounts (there are several).
   - The museum's own words: "the part of Jammu and Kashmir that Pakistan administers: Azad Jammu and Kashmir, and Gilgit-Baltistan"; "the part that India administers"; "the part that China administers"; "the Line of Control"; every map draws that line as the UN draws it and carries the note "The final status of Jammu and Kashmir has not been agreed".
   - Left to those who use them: "occupied"; "integral part"; "jugular vein"; "liberated"; "terrorist"; "freedom fighter"; "martyr"; the names of armed groups.

2. **The row “The princely states, 1947 to 1949: Kalat, Junagadh, Bahawalpur, Khairpur, Swat, Chitral, Hunza”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: The instruments of accession; official records.
   - Perspectives, in this order: Academic consensus; Official positions of Pakistan and India; Baloch account for Kalat.
   - The museum's own words: "the Khan of Kalat signed the accession on <date>".
   - Left to those who use them: "annexation"; "merger"; "liberation".

3. **The row “The frontier with Afghanistan”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: The agreement of 1893; later treaties; official statements.
   - Perspectives, in this order: Academic consensus; Official positions of Afghanistan (dated) and Pakistan; Pashtun account.
   - The museum's own words: "the border drawn in 1893, called the Durand Line".
   - Left to those who use them: "imaginary line"; "Pashtunistan" as a settled name.

- **Sources, by whose account they carry:** **UN:** resolutions 38, 39, 47, 51, 80, 91, 96, 98, 122, 123 and 126, and 209, 210, 211, 214 and 215 of 1965, on English Wikisource, by number; the reports of the UN human rights office of 2018 and 2019: ask the ground work (`un.org` answers it badly). **Agreements:** the ceasefire line of 1949, the Simla Agreement of 1972 and the boundary agreement of 1963 have no permitted copy yet; they are on the ground work's by-hand list, and are cited only when a page of them has been read. **Pakistan:** `https://www.mofa.gov.pk/kashmir`; Kashmir in Maps 1954, `dli.pahar.3012`; Zafrulla Khan's speech of 1948, `India-pakistanDisputeOnKashmirextractsFromTheSpeechDeliveredBefore`. **India:** Defending Kashmir 1949, `DefendingKashmir`; Kashmir 1956, `Kashmir_1956`. **China:** nothing in the harvest. **Scholars:** the two chapters of 2022, `oapen-20.500.12657-54352` and `oapen-20.500.12657-54354`; Foreign Relations of the United States 1948, vol. V part 1. **Kashmiri:** Chronicles from Kashmir 2020, `oapen-20.500.12657-41764`; the governments of both parts are administrations, not the people's own account. **The states:** Foreign Relations of the United States 1947, vol. III; the instruments of accession where a page can be read; Raisani 2018 for Kalat. **The frontier:** the agreement of 1893 and the treaties of 1919 and 1921. Most are read and cited, never copied. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/kashmir-the-states-and-the-frontier.json` with the step `{ "name": "kashmir-the-states-and-the-frontier", "run": "selected", "stage": "library", "list": "kashmir-the-states-and-the-frontier" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/P-51-kashmir-the-states-and-the-frontier` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `topic/jammu-and-kashmir`, “Jammu and Kashmir” | B, `modern` | `Finding of the UN Security Council`, `Finding of the UN human rights office`; `Academic consensus` or `Academic debate`; `Official position of China`, `Official position of India`, `Official position of Pakistan`; the own accounts Kashmiri, and the people of Gilgit-Baltistan | `area/azad-jammu-and-kashmir` |
   | `topic/the-line-of-control`, “The Line of Control” (Q1366583): the example page of kind B | B, `modern` | the same labels in the same order | `area/gilgit-baltistan` |
   | `topic/the-princely-states-1947-to-1949`, “The princely states, 1947 to 1949” | B, `modern` | `Academic consensus`; `Official position of Pakistan`, `Official position of India`; Baloch for Kalat | `area/balochistan` |
   | `topic/the-durand-line`, “The frontier with Afghanistan” (Q288292) | B, `modern` | `Academic consensus`; `Official position of Afghanistan` (dated), `Official position of Pakistan`; Pashtun | `place/peshawar` |

   Write the Line of Control first. The page on the states has one paragraph for each: Kalat, Junagadh, Bahawalpur, Khairpur, Swat, Chitral, Hunza, with the date on which its ruler signed and the document. “There are several” Kashmiri accounts: the page names each one that it has and each that it lacks, on both sides of the line.

3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and place them in `cards` of `site/data/pages.json`:

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `whose-is-jammu-and-kashmir.json`, “Whose is Jammu and Kashmir” | `Finding of the UN Security Council`; the official positions of China, India and Pakistan; the Kashmiri accounts | both pages on Kashmir |

   When no source of China's own has been read, the card leaves the label out and says so in `open`.

4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that P-04 or P-05 made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/jammu-and-kashmir` | `tie`: “Pakistan administers a part of Jammu and Kashmir.” |
   | `topic/the-line-of-control` | `tie`: “The line runs between the parts of Jammu and Kashmir that India and Pakistan administer.” |
   | `topic/the-princely-states-1947-to-1949` | `tie`: “Kalat, Bahawalpur, Khairpur, Swat and Chitral lie in today's Pakistan.” |
   | `topic/the-durand-line` | `tie`: “The line runs between Afghanistan and Pakistan.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Read `/area/gilgit-baltistan/` and `/area/azad-jammu-and-kashmir/`, their ages and their towns: the note stands on each, and no page says more about the status than the row does. Repair what P-20 and P-21 wrote.
6. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
7. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- The words of the row for the parts of the land are used to the letter, and the note “The final status of Jammu and Kashmir has not been agreed” stands on both pages, on the card and under every map.
- No armed group is named. The fourth sentence of section 4 of the frames is written as it stands there, with its figures and documents.
- “the Khan of Kalat signed the accession on <date>”: “annexation”, “merger” and “liberation” belong to those who use them.
- A map on these pages is a map of the museum (P-60) or none. An old official map may be shown as a document of its maker, with year and maker in the caption, never as the map of the land.
- Afghanistan's position is dated, because the authorities in Kabul changed in 1996, 2001 and 2021.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an official map or statement of one state is the only source for a line;
- a Kashmiri account comes from a group that the hard block covers;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/topic/jammu-and-kashmir.md content/en/topic/the-line-of-control.md content/en/topic/the-princely-states-1947-to-1949.md content/en/topic/the-durand-line.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-51-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every state and every party that the resolutions of the Security Council name stands on the page or in its list of gaps; China too, whose own text the museum has not read. |
| `for p in topic/jammu-and-kashmir topic/the-line-of-control topic/the-princely-states-1947-to-1949 topic/the-durand-line; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card, without a seal and without a picture as decoration |
| `grep -L "final status of Jammu and Kashmir" dist/area/gilgit-baltistan/index.html dist/area/azad-jammu-and-kashmir/index.html dist/topic/jammu-and-kashmir/index.html dist/topic/the-line-of-control/index.html` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
