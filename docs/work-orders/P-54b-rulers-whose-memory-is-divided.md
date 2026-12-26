# P-54b · Sindh in 711 and 712, Mahmud of Ghazni, Aurangzeb, Ranjit Singh

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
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
   - Kind: A and E.
   - The agreed core is taken from: the early chronicles, each with its date and distance from the events.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; Sindhi, Hindu and Sikh accounts; Official position of Pakistan as its textbooks give it.
   - The museum's own words: conquered, taxed, built, destroyed, endowed.
   - Left to those who use them: "first Pakistani"; "invader"; "liberator"; "idol-breaker" as praise or blame.

- **Sources, by whose account they carry:** **711 and 712:** al-Baladhuri, `FutuhAlBoldan` and `originsofislamic02albauoft`; the Chachnama in English, `in.ernet.dli.2015.285133`, and its extracts on Zenodo, 16140704 and 16211689; Elliot and Dowson, `cu31924024066593`. **Mahmud:** al-Biruni in Sachau's English, `alberunisindiaac01biru`; Juzjani, `in.ernet.dli.2015.23988`. **Aurangzeb:** the chronicles in Elliot and Dowson's later volumes (ask for them); Latif 1891, `in.ernet.dli.2015.34649`; Macauliffe 1909 for the Sikh account of Guru Tegh Bahadur. **Ranjit Singh:** Osborne 1840, `courtcampofrunje00osboiala`; Shahamat Ali 1847, `sikhsafghansinco00shahrich`; Latif 1891; Ahmed 2024 on Sikh buildings in Lahore, `https://journals.umt.edu.pk/index.php/JAABE/article/view/4206` (CC BY 4.0). **Pakistan's textbooks:** a textbook with its year and page; the ground work has none: ask, and until then say that it is missing. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** `content/en/monument/shrine-of-data-ganj-bakhsh.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”.

## Steps

1. Branch `wo/P-54b-rulers-whose-memory-is-divided` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/sindh-in-711-and-712`, “Sindh in 711 and 712” | A, `islamic` | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; `Sindhi's own account`, `Hindu's own account`; `Official position of Pakistan` as its textbooks give it | `monument/grand-mosque-of-banbhore` |
   | `person/mahmud-of-ghazni`, “Mahmud of Ghazni” | A, `islamic` | the same, without the Sindhi account where it has no source | `period/ghaznavids-and-ghurids` |
   | `person/aurangzeb`, “Aurangzeb” (Q485547) | A, `islamic` | `As Sunni tradition tells it`; `Academic debate`; the own accounts Hindu, Sikh; `Official position of Pakistan` | `monument/badshahi-mosque` |
   | `person/ranjit-singh`, “Ranjit Singh” (Q332620) | A, `islamic` | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; the own accounts Sikh, Hindu; `Official position of Pakistan` | `monument/samadhi-of-ranjit-singh` |

   All four are quiet pages. The row says “A and E”; they are written as kind A, which may have the order `islamic`. For the own accounts write the label in the form of section 1 of the frames, with the names of the communities that stand there.

3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and place them in `cards` of `site/data/pages.json`:

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `sindh-in-711-and-712.json`, “Sindh in 711 and 712: whose story is told” | the early chronicles, in `agreed`; the Sindhi account; `Official position of Pakistan` as its textbooks give it; `Academic debate` | the event and `period/arab-sindh-and-multan` |
   | `was-ranjit-singhs-kingdom-tolerant.json`, “Was Ranjit Singh's kingdom tolerant” | the Persian chronicles of Lahore, in `agreed`; the Sikh account; `Academic debate` | `person/ranjit-singh` |

4. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
5. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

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
| `python3 -I docs/work-orders/proof.py views` with the texts of this order | core 300 to 600 words; two accounts or more; the longest at most 1.5 times the shortest |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card, without a seal and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
