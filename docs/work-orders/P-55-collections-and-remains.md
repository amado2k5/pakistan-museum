# P-55 · What was taken and what was divided

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-05; P-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
| Size | 5 pages and 2 cards; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the row, section 5 and section 7 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A visitor can follow the finds of the Indus cities, the sculpture of Gandhara, the Koh-i-Noor and the relics from the ground to the place where they are kept today, in the words of those who hold them and of those who ask for them.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “What was taken and what was divided: the finds of the Indus cities, the sculpture of Gandhara, the Koh-i-Noor; human remains from the Indus cemeteries; relics of the Buddha”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: G.
   - The agreed core is taken from: each holder's statement; the agreement on the division of collections in 1947; seizure and return records.
   - Perspectives, in this order: Holder's statement, in the agreed core; Academic consensus; Official positions of Pakistan and India.
   - The museum's own words: excavated, divided in 1947, exported, smuggled, seized, returned.
   - Left to those who use them: "gift" for a thing surrendered; "saved"; "discovered".

- **Sources, by whose account they carry:** **The division:** the agreements between India and Pakistan, `in.ernet.dli.2015.35519`, read and cited; the annual reports of the Archaeological Survey; the holders' own pages: the National Museum at New Delhi and the National Museum of Pakistan. **Gandhara:** the records of P-05 with their provenance, by number; Lim 1970, `https://bulletin.rijksmuseum.nl/article/view/21107` (CC BY 4.0); The Rediscovery and Reception of Gandharan Art, `oapen-20.500.12657-58985`, read and cited; seizures and returns by the statement of the court or office that made them. **The Koh-i-Noor:** the treaty of Lahore of 1849; the statement of its holder; dated statements of the four states. **Remains and relics:** the holders' statements; Marshall 1918 for Taxila; the annual report 1908-09, `in.ernet.dli.2015.35539`, for the casket of Peshawar. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/collections-and-remains.json` with the step `{ "name": "collections-and-remains", "run": "selected", "stage": "library", "list": "collections-and-remains" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/P-55-collections-and-remains` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-division-of-the-finds-of-mohenjo-daro-in-1947`, “The division of the finds of Mohenjo-daro in 1947”: the example page of kind G | G, `modern` | `Academic consensus`; `Official position of Pakistan`, `Official position of India` | `place/mohenjo-daro` |
   | `topic/the-sculpture-of-gandhara-abroad`, “The sculpture of Gandhara in museums abroad” | G, `modern` | the same | `monument/takht-i-bahi` |
   | `object/the-koh-i-noor`, “The Koh-i-Noor” | G, `modern` | `Academic consensus`; the official positions of Afghanistan, India, Iran and Pakistan, dated | `monument/lahore-fort` |
   | `topic/human-remains-from-the-indus-cemeteries`, “Human remains from the cemeteries of the Indus cities” | G, `modern` | `Academic consensus`; `Official position of Pakistan`, `Official position of India` | `place/harappa` |
   | `topic/relics-of-the-buddha`, “Relics of the Buddha from Taxila and Peshawar” | G, `modern` | the same; what Buddhist tradition tells of the relics stands on the page of the Buddha in Gandhara (P-54a), and this page links to it | `place/taxila` |

   **“Holder's statement”** is the first perspective of the row. It is no label. It stands in the agreed core, attributed and dated: “The museum in <city> states: …”, as the engine's method says of kind G (“the provenance as the holder states it”).

   After the core comes the academic view, then the official positions, as the row and the engine's order `modern` have it.

3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and place them in `cards` of `site/data/pages.json`:

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `whose-is-the-koh-i-noor.json`, “Whose is the Koh-i-Noor” | the holder's statement, in `agreed`; the official positions of Afghanistan, India, Iran and Pakistan | `object/the-koh-i-noor` |
   | `where-the-dancing-girl-belongs.json`, “Where the Dancing Girl belongs” | the agreement on the division of 1947, in `agreed`; the official positions of India and Pakistan | the record of the Dancing Girl (Q17008494) and the page on the division |

4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that P-04 or P-05 made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-division-of-the-finds-of-mohenjo-daro-in-1947` | `start` 1947 |
   | `topic/the-sculpture-of-gandhara-abroad` | `tie`: “It was found at sites that lie in today's Pakistan.” |
   | `object/the-koh-i-noor` | `tie`: “The stone was at Lahore until 1849.” |
   | `topic/human-remains-from-the-indus-cemeteries` | `tie`: “The cemeteries of Harappa lie in the Punjab of Pakistan.” |
   | `topic/relics-of-the-buddha` | `tie`: “They were found at Taxila and near Peshawar.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- excavated, divided in 1947, exported, smuggled, seized, returned: each only when a document says it.
- “gift” for a thing surrendered, “saved” and “discovered” belong to those who use them.
- Human remains: words, no photograph, no link to a picture of them. The page says who asks for them and what has been answered.
- A dealer or a collector who may be living is not named, unless a judgment names them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's page has changed since the harvest: cite the page as read, with its day;
- an object of P-05 has a gap in its provenance after 1947: name the gap in the holder's words, and ask before calling it anything;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 5 pages and 2 cards, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-division-of-the-finds-of-mohenjo-daro-in-1947.md content/en/topic/the-sculpture-of-gandhara-abroad.md content/en/object/the-koh-i-noor.md content/en/topic/human-remains-from-the-indus-cemeteries.md content/en/topic/relics-of-the-buddha.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-55-five.md 25` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: the holder of the Koh-i-Noor and all four states that ask for it stand on the page or in its list of gaps, Iran and Afghanistan too. |
| `for p in event/the-division-of-the-finds-of-mohenjo-daro-in-1947 topic/the-sculpture-of-gandhara-abroad object/the-koh-i-noor topic/human-remains-from-the-indus-cemeteries topic/relics-of-the-buddha; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
