# P-54a · The Buddha in Gandhara, and the places of pilgrimage

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; for the four pages of kind E the answer to question 1 of the README |
| May run beside | every other order of group B that touches other pages |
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

1. **The row “The Buddha in Gandhara; the saints of Lahore, Multan, Sehwan and Pakpattan; the birthplace of Guru Nanak; Hinglaj and Katas Raj”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E.
   - The agreed core is taken from: what stands at the place, and since when it is attested.
   - Perspectives, in this order: As each tradition tells it; Academic consensus on the texts and the sites.
   - The museum's own words: "is told", "pilgrims visit", "the inscription says".
   - Left to those who use them: "myth", "really", "proved", "idol".

2. **The row “Shi'i and Sunni; Deobandi, Barelvi and Ahl-i Hadith; the Sufi shrines”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F.
   - The agreed core is taken from: dated events; the founding documents of the schools.
   - Perspectives, in this order: Sunni sources first; Academic consensus; Shi'i account; each school under its own name.
   - The museum's own words: founded, taught, visited, attacked.
   - Left to those who use them: "grave worship"; "innovation"; "Wahhabi" as an insult; "sectarian" as blame for one side.

- **Sources, by whose account they carry:** **Nankana Sahib:** the Puratan Janam Sakhi 1926, `puratan-janam-sakhi`; Macauliffe 1909, `thesikhreligion01macauoft`; Bainiwal 2020, `https://www.mdpi.com/2077-1444/11/11/560`. **The Buddha:** Xuanzang, `siyukibuddhistre01hsuoft`, and Faxian, `recordofbuddhist00fahsuoft`, for what pilgrims were told at each place; Olivieri 2022; Foucher 1905. **Hinglaj:** the Hinglaj Puran 1905, `hinglaj-puran_202604`; the Las Bela gazetteer, `in.ernet.dli.2015.279673`. **Katas Raj:** the Archaeological Survey's reports; Cunningham 1871, `cu31924023029485`; an own account is missing. **Multan:** the gazetteer 1902, `in.ernet.dli.2015.181748`; Epigraphia Indo-Moslemica 1921. **Sehwan:** the gazetteer of 1907, `in.ernet.dli.2015.181584`; Cousens 1929, `in.ernet.dli.2015.36039`. **Pakpattan:** the gazetteer of Montgomery 1900, `in.ernet.dli.2015.105623`; Temple's legends, `in.ernet.dli.2015.54803`. A tradition speaks through its own books: name each one that is missing.
- **Example:** `content/en/monument/shrine-of-data-ganj-bakhsh.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”.

## Steps

1. Branch `wo/P-54a-places-of-pilgrimage` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `monument/gurdwara-janam-asthan`, “The birthplace of Guru Nanak at Nankana Sahib” (Q3695654): the example page of kind E | E, `ancient` | by the row: `As Sikh tradition tells it`; `Academic consensus` | `place/nankana-sahib` |
   | `topic/the-buddha-in-gandhara`, “The Buddha in Gandhara” (the person: Q9441) | E, `ancient` | by the row: `As Buddhist tradition tells it`; `Academic consensus` | `monument/takht-i-bahi` |
   | `monument/hinglaj-mata`, “Hinglaj” (Q2722882) | E, `ancient` | by the row: `As Hindu tradition tells it`; `Academic consensus` | `area/balochistan` |
   | `monument/katas-raj`, “Katas Raj” (Q3629175) | E, `ancient` | by the row: `As Hindu tradition tells it`; `Academic consensus` | `area/punjab` |
   | `monument/shrine-of-baha-ud-din-zakariya`, at Multan (Q39061227) | F, `islamic` | `As Sunni tradition tells it`; `Academic consensus` or `Academic debate`; `As Sufi tradition tells it` | `place/multan` |
   | `monument/shrine-of-lal-shahbaz-qalandar`, at Sehwan (Q28793115) | F, `islamic` | the same, and `As Shi'i tradition tells it`, `As Hindu tradition tells it` | `place/sehwan` |
   | `monument/shrine-of-baba-farid`, at Pakpattan (Q38251923) | F, `islamic` | the same as Multan, and `As Sikh tradition tells it` | `area/punjab` |

   The three shrines follow the slice's page, which is kind F by section 7 of the frames. For the four pages of kind E the row puts the tradition first, and the engine's order `ancient` puts the academic view first: question 1. Until it is answered, write them in the order of the row, keep them on their own branch, and do not give them to the readers. The three shrines go first.

3. No tension card belongs to this order by section 5 of the frames.
4. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
5. Two fresh readers for each page and each card, one after the other. Repair, read again, and write the lines into `content/reviews/pages.json`. Then build and `addresses:lock`.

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
| pages with a line in `content/reviews/pages.json` | 7 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| the longest and the shortest account of each page, by `wc -w` | at most 1.5 to 1 |
| `npm run check:built`, on a page of the kinds A, B and C | the text card, no seal, no picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also, for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
