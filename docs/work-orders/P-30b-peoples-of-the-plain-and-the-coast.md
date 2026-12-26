# P-30b · Peoples of the plain, the plateau and the coast: Punjabi, Saraiki, Sindhi, Baloch, Sheedi

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B; it touches only the files of its own groups |
| Model | Opus; both readers Opus |
| Size | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the list of labels in section 1 of the frames (20 communities) |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

Each community of this order has its page under the name that it uses for itself, with its own account first and the academic view beside it at the same size. A member of the community finds a page that was written with their sources and not about them from outside.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.
- `docs/engineering/03-information-architecture.md`, section 2.21; `docs/engineering/02-journeys.md`, section 2.7.

## Inputs

- **The frame of this order:**

1. **The row “Each people and faith of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others; "kafir" for the Kalash; "untouchable"; "tribal" as a rank.

- **Sources of the communities themselves, and beside them:** Punjabi: the legends that singers told to Temple, `in.ernet.dli.2015.54803`; the page of the Academy of the Punjab in North America, `https://apnaorg.com/`, read and cited. Saraiki: Skemp's Multani stories 1917, `multanistoriesco00skemuoft`, told by speakers. Sindhi: Shah Abdul Latif by Gidvani, `shahabdullatif00gidv`; the Sindhi Adabi Board, `https://www.sindhiadabiboard.org/`, read and cited. Baloch: the ballads in Dames 1907, `popularpoetryofb01dameuoft`, in which the tribes tell their own past; Raisani 2018, `https://njips.nust.edu.pk/index.php/njips/article/view/12`, for the academic view. Sheedi: no source of their own in the harvest. Beside them: Rose 1919, `b2901086x_0001`, and Ibbetson 1916, `panjabcastes00ibbe`, for numbers and dates.
- **Example:** `content/en/monument/shrine-of-data-ganj-bakhsh.md`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that P-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`.

## Steps

1. Branch `wo/P-30b-peoples-of-the-plain-and-the-coast` from `main`. Look in `data/group/` for each community. If P-04 made the record, its id stands. If not, write it by hand, with the slug below.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest |
   |---|---|---|
   | Punjabi | `punjabis` | Q854323 |
   | Saraiki | `saraikis` | none found |
   | Sindhi | `sindhis` | Q1258074 |
   | Baloch | `baloch` | none found |
   | Sheedi | `sheedis` | Q13685 (the item covers Siddis of India too: say so) |

3. **The frame of each page:** `kind` D; `order` with the community's account first; `labels`: `<Community>'s own account`, then `Academic consensus` or `Academic debate`; `left_to_others`: the names given by others; `way_out`: a place where the community lives, or its language.
4. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested, what they made); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; “Academic consensus” beside it; the names that others gave, with who used them; the way out.
5. **When no source of the community's own is in the harvest or on an open page,** the page has the agreed facts and one account, and by “A framed page”, step 4, it is not published. Look first in this order: the harvest; a society, council or temple trust of the community that has a public page; a printed book by a member with a free text. Send what is missing to `ground-work`. The list “People” then says “Its page is not written yet.”
6. Two fresh readers for each page, one after the other. Repair, read again, and write the lines. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it.
- No sentence says what a community “really” is, believes or comes from. The verbs are “says”, “tells”, “keeps”.
- A census of 1901 or 1911 gives a number; its ranks and judgments of castes and tribes are not repeated.
- Living members are not named as examples, unless they have a record of their own.
- No total of a community is printed without its counter and its year; where two differ, both stand.
- Hoshu Sheedi, Q3696287, has a record: the page of the Sheedis may tell the life with its source.
- Sheedi history includes the slave trade from East Africa: it is told by dates, ports and numbers with their source, and by the community's own words where a source has them.
- The Baloch page tells a people. The conflict since 1948 is P-52's: one dated line and the link once it is read.
- Whether Saraiki is a language or a dialect of Punjabi is answered differently: each answer with who gives it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only own account of a people comes from an organisation that a court or an official list has banned: it is not used, and the question gives the entry number that the check prints, never the name;

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/` | 5 texts of this order, or fewer with one line each in `docs/work-orders/QUESTIONS.md` |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `/person/` in the built site | lists the communities from A to Z; one without a page says “Its page is not written yet.” |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
