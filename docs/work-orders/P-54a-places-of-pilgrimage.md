# P-54a · The Buddha in Gandhara, and the places of pilgrimage

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; both readers Opus |
| Size | 7 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the row; the shrine of Data Ganj Bakhsh at Lahore is done in the slice |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A pilgrim and a historian can read the same page about Nankana Sahib, Sehwan, Hinglaj or Takht-i-Bahi: what stands there, since when it is attested, and what each tradition tells of it, side by side.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.

## Inputs

- **The frames of this order:**

1. **The row “The Buddha in Gandhara; the birthplace of Guru Nanak; Hinglaj and Katas Raj”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E.
   - The agreed core is taken from: what stands at the place, and since when it is attested.
   - Perspectives, in this order: Academic consensus on the texts and the sites; As each tradition tells it.
   - The museum's own words: "is told", "pilgrims visit", "the inscription says".
   - Left to those who use them: "myth", "really", "proved", "idol".

2. **The row “The saints of Lahore, Multan, Sehwan and Pakpattan, and their shrines”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F.
   - The agreed core is taken from: what stands at the place, and since when it is attested.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; every other account: Sufi, Shi'i, and Hindu and Sikh where the saint is theirs too.
   - The museum's own words: "is told", "pilgrims visit", "the inscription says".
   - Left to those who use them: "myth", "really", "proved", "grave worship".

- **Sources, by whose account they carry:** **Nankana Sahib:** the Puratan Janam Sakhi 1926, `puratan-janam-sakhi`; Macauliffe 1909, `thesikhreligion01macauoft`; Bainiwal 2020, `https://www.mdpi.com/2077-1444/11/11/560`. **The Buddha:** Xuanzang, `siyukibuddhistre01hsuoft`, and Faxian, `recordofbuddhist00fahsuoft`, for what pilgrims were told at each place; Olivieri 2022, in the harvest: `$MUSEUM_RAW/articles/edizionicafoscari.unive.it/stoneyards-gandhara.pdf`; Foucher 1905. **Hinglaj:** the Hinglaj Puran 1905, `hinglaj-puran_202604`; the Las Bela gazetteer, `in.ernet.dli.2015.279673`. **Katas Raj:** the Archaeological Survey's reports; Cunningham 1871, `cu31924023029485`; an own account is missing. **Multan:** the gazetteer 1902, `in.ernet.dli.2015.181748`; Epigraphia Indo-Moslemica 1921. **Sehwan:** the gazetteer of 1907, `in.ernet.dli.2015.181584`; Cousens 1929, `in.ernet.dli.2015.36039`. **Pakpattan:** the gazetteer of Montgomery 1900, `in.ernet.dli.2015.105623`; Temple's legends, `in.ernet.dli.2015.54803`. A tradition speaks through its own books: name each one that is missing. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/places-of-pilgrimage.json` with the step `{ "name": "places-of-pilgrimage", "run": "selected", "stage": "library", "list": "places-of-pilgrimage" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/P-54a-places-of-pilgrimage` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `monument/gurdwara-janam-asthan`, “The birthplace of Guru Nanak at Nankana Sahib” (Q3695654): the example page of kind E | E, `ancient` | `Academic consensus`; `As Sikh tradition tells it` | `place/nankana-sahib` |
   | `topic/the-buddha-in-gandhara`, “The Buddha in Gandhara” (the person: Q9441) | E, `ancient` | `Academic consensus`; `As Buddhist tradition tells it` | `monument/takht-i-bahi` |
   | `monument/hinglaj-mata`, “Hinglaj” (Q2722882) | E, `ancient` | `Academic consensus`; `As Hindu tradition tells it` | `area/balochistan` |
   | `monument/katas-raj`, “Katas Raj” (Q3629175) | E, `ancient` | `Academic consensus`; `As Hindu tradition tells it` | `area/punjab` |
   | `monument/shrine-of-baha-ud-din-zakariya`, at Multan (Q39061227) | F, `islamic` | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; `As Sufi tradition tells it` | `place/multan` |
   | `monument/shrine-of-lal-shahbaz-qalandar`, at Sehwan (Q28793115) | F, `islamic` | the same, and `As Shi'i tradition tells it`, `As Hindu tradition tells it` | `place/sehwan` |
   | `monument/shrine-of-baba-farid`, at Pakpattan (Q38251923) | F, `islamic` | the same as Multan, and `As Sikh tradition tells it` | `area/punjab` |

   The three shrines are kind F, as the row on the saints and the slice's page have it. The four pages of kind E have the academic view first, then the tradition, as the row and the engine's order `ancient` have it.

3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that P-04 or P-05 made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `monument/gurdwara-janam-asthan` | `["located_in","place/nankana-sahib"]` |
   | `topic/the-buddha-in-gandhara` | `tie`: “The sites that this page names lie in today's Pakistan.” |
   | `monument/hinglaj-mata` | `tie`: “Hinglaj lies in Balochistan.” |
   | `monument/katas-raj` | `tie`: “Katas Raj lies in the Salt Range of the Punjab.” |
   | `monument/shrine-of-baha-ud-din-zakariya` | `["located_in","place/multan"]` |
   | `monument/shrine-of-lal-shahbaz-qalandar` | `["located_in","place/sehwan"]` |
   | `monument/shrine-of-baba-farid` | `tie`: “The shrine stands at Pakpattan in the Punjab.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- “is told”, “pilgrims visit”, “the inscription says”. “myth”, “really”, “proved” and “idol” are not the museum's words.
- The attack on the shrine at Sehwan belongs to P-52: one dated line and the link once it is read.
- The verses of the Guru Granth Sahib are cited by page, and quoted only from a source whose licence covers the text.
- No picture of people at prayer whose faces can be known.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a tradition's holder is not the owner of the place today and the two disagree about it;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check hard-block` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 7 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/monument/gurdwara-janam-asthan.md content/en/topic/the-buddha-in-gandhara.md content/en/monument/hinglaj-mata.md content/en/monument/katas-raj.md content/en/monument/shrine-of-baha-ud-din-zakariya.md content/en/monument/shrine-of-lal-shahbaz-qalandar.md content/en/monument/shrine-of-baba-farid.md` | core 300 to 600 words; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-54a-five.md 35` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 5: what Xuanzang was told at a stupa stands as “in Beal's English of 1884”, or whatever edition was read, with its page. |
| `for p in monument/gurdwara-janam-asthan topic/the-buddha-in-gandhara monument/hinglaj-mata monument/katas-raj monument/shrine-of-baha-ud-din-zakariya monument/shrine-of-lal-shahbaz-qalandar monument/shrine-of-baba-farid; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
