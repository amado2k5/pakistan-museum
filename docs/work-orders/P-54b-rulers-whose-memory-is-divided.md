# P-54b · Sindh in 711 and 712, Mahmud of Ghazni, Aurangzeb, Ranjit Singh

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
| Size | 4 pages and 2 cards; the core of each 400 to 600 words, each account 100 to 200 words. Counted from the row and section 5 of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Four rulers and moments that divide their readers are told by the earliest books, each with its date and its distance from the events. The visitor sees what was built, taxed, destroyed and endowed, and who remembers it how.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “Sindh in 711 and 712; Mahmud of Ghazni; Aurangzeb; Ranjit Singh”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E and A.
   - The agreed core is taken from: the early chronicles, each with its date and distance from the events.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; Sindhi, Hindu and Sikh accounts; Official position of Pakistan as its textbooks give it.
   - The museum's own words: conquered, taxed, built, destroyed, endowed.
   - Left to those who use them: "first Pakistani"; "invader"; "liberator"; "idol-breaker" as praise or blame.

- **Sources, by whose account they carry:** **711 and 712:** al-Baladhuri, `FutuhAlBoldan` and `originsofislamic02albauoft`; the Chachnama in English, `in.ernet.dli.2015.285133`, and its extracts on Zenodo, 16140704 and 16211689; Elliot and Dowson, `cu31924024066593`. **Mahmud:** al-Biruni in Sachau's English, `alberunisindiaac01biru`; Juzjani, `in.ernet.dli.2015.23988`. **Aurangzeb:** the chronicles in Elliot and Dowson's later volumes (ask for them); Latif 1891, `in.ernet.dli.2015.34649`; Macauliffe 1909 for the Sikh account of Guru Tegh Bahadur. **Ranjit Singh:** Osborne 1840, `courtcampofrunje00osboiala`; Shahamat Ali 1847, `sikhsafghansinco00shahrich`; Latif 1891; Ahmed 2024 on Sikh buildings in Lahore, `https://journals.umt.edu.pk/index.php/JAABE/article/view/4206` (CC BY 4.0). **Pakistan's textbooks:** a textbook with its year and page; the ground work has none: ask, and until then say that it is missing. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/rulers-whose-memory-is-divided.json` with the step `{ "name": "rulers-whose-memory-is-divided", "run": "selected", "stage": "library", "list": "rulers-whose-memory-is-divided" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/P-54b-rulers-whose-memory-is-divided` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/sindh-in-711-and-712`, “Sindh in 711 and 712” | E, `islamic` | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; `Sindhi's own account`, `Hindu's own account`; `Official position of Pakistan` as its textbooks give it | `monument/grand-mosque-of-banbhore` |
   | `person/mahmud-of-ghazni`, “Mahmud of Ghazni” | E, `islamic` | the same, without the Sindhi account where it has no source | `period/ghaznavids-and-ghurids` |
   | `person/aurangzeb`, “Aurangzeb” (Q485547) | E, `islamic` | `As Sunni tradition tells it`; `Academic debate`; the own accounts Hindu, Sikh; `Official position of Pakistan` | `monument/badshahi-mosque` |
   | `person/ranjit-singh`, “Ranjit Singh” (Q332620) | E, `islamic` | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; the own accounts Sikh, Hindu; `Official position of Pakistan` | `monument/samadhi-of-ranjit-singh` |

   The row says “E and A”: the first letter is the kind of the record, so all four are written as kind E, with the order `islamic`. They keep the usual look (`docs/engineering/03-information-architecture.md`, section 2.20). For the own accounts write the label in the form of section 1 of the frames, with the names of the communities that stand there.

3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and place them in `cards` of `site/data/pages.json`:

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `sindh-in-711-and-712.json`, “Sindh in 711 and 712: whose story is told” | the early chronicles, in `agreed`; the Sindhi account; `Official position of Pakistan` as its textbooks give it; `Academic debate` | the event and `period/arab-sindh-and-multan` |
   | `was-ranjit-singhs-kingdom-tolerant.json`, “Was Ranjit Singh's kingdom tolerant” | the Persian chronicles of Lahore, in `agreed`; the Sikh account; `Academic debate` | `person/ranjit-singh` |

4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that P-04 or P-05 made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/sindh-in-711-and-712` | `start` 711, `end` 712 |
   | `person/mahmud-of-ghazni` | the years of the life, from Q189271 |
   | `person/aurangzeb` | the years of the life, from Q485547 |
   | `person/ranjit-singh` | the years of the life, from Q332620 |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- conquered, taxed, built, destroyed, endowed: each with what, where and the source that says it.
- “first Pakistani”, “invader”, “liberator” and “idol-breaker” belong to those who use them.
- A chronicle's number is that chronicle's number, with its distance from the event in years.
- Muhammad ibn al-Qasim is told by dated acts: no praise and no blame in the museum's voice.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a chronicle's passage exists only in an old English translation whose words judge: quote no judgment, name the edition;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages and 2 cards, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/sindh-in-711-and-712.md content/en/person/mahmud-of-ghazni.md content/en/person/aurangzeb.md content/en/person/ranjit-singh.md` | core 400 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-54b-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a historian on the temples and mosques of Aurangzeb's reign is told with the main reason first and then the others, never only the half that one side quotes. |
| `for p in event/sindh-in-711-and-712 person/mahmud-of-ghazni person/aurangzeb person/ranjit-singh; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card, without a seal and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
