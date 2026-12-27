# P-30a · Peoples of the mountains and the north-west: Kashmiri, the people of Gilgit-Baltistan, Pashtun, Hazara, Kalash

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09 |
| May run beside | every other order of group B but P-30a to P-30d: these four run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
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

- **Sources of the communities themselves, and beside them:** Kalash: the interviews of Choudhry and others 2017, `https://doi.org/10.1080/17482631.2016.1267344` (CC BY 4.0), in the harvest: `$MUSEUM_RAW/articles/pmc/kalasha-wellbeing.pdf`, and beside it Siiger 1967, `https://journal.fi/scripta/article/view/67023`, read and cited; Biddulph 1880, `in.ernet.dli.2015.40611`, for dates only. Kashmiri: Chronicles from Kashmir, `oapen-20.500.12657-41764` (CC BY 4.0). Pashtun: the Pashto poets themselves in Raverty 1862, `selectionsfrompo00raverich`, for the past; a source of today is missing. The people of Gilgit-Baltistan: The Empty Granary of Ishkoman 2025, `https://ojs.soap2.ch/roadsides/article/view/8243` (link and record only: “What the ground work saved on request” of this folder's README); own accounts are missing. Hazara: none in the harvest. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that P-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (P-30a writes it, the other three find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`.

## Steps

1. Branch `wo/P-30a-peoples-of-the-mountains` from `main`. Look in `data/group/` for each community. If P-04 made the record, its id stands. If not, write it by hand, with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them, or an age or an area, a community gets no page, and no check says so. A record that P-04 made without any of them gets its edge in `schema/record-fixes.json`. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest | `tie`, to be read in a source |
   |---|---|---|---|
   | Kashmiri | `kashmiris` | Q1196649 | “Kashmiris live in Azad Jammu and Kashmir.” |
   | the people of Gilgit-Baltistan | `people-of-gilgit-baltistan` | none; Burusho Q367765 is one people among them | “They live in Gilgit-Baltistan.” |
   | Pashtun | `pashtuns` | Q2556103 | “Pashtuns live in Khyber Pakhtunkhwa and in Balochistan.” |
   | Hazara | `hazaras` | Q115473 | “Hazaras live in Quetta.” |
   | Kalash | `kalash` | Q845748 | “The Kalash live in valleys of Chitral.” |

   The Kalash page is the example page of kind D (section 7 of the frames). Write it first, and let both readers finish it before the next page begins.

3. **The frame of each page:** `kind` D; no `order`, because the engine asks for one only in the kinds A and E; `labels`, the community's account first: `<Community>'s own account`, then `Academic consensus` or `Academic debate`; `left_to_others`: the names given by others; `way_out`: a place where the community lives, or its language.
4. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages, since when they are attested, what they made); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source; “Academic consensus” beside it; the names that others gave, with who used them; the way out.
5. **When no source of the community's own is in the harvest or on an open page,** the page has the agreed facts and one account, and by “A framed page”, step 4, it is not published. Look first in this order: the harvest; a society, council or temple trust of the community that has a public page; a printed book by a member with a free text. Send what is missing to `ground-work`. The list of communities on `/person/` then prints “Its page is not written yet.” behind the name: P-01 wrote that sentence into the list, and this order only looks that it is there.
6. Two fresh readers for each page, one after the other. Repair, read again, and write the lines. Then build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it.
- No sentence says what a community “really” is, believes or comes from. The verbs are “says”, “tells”, “keeps”.
- A census of 1901 or 1911 gives a number; its ranks and judgments of castes and tribes are not repeated.
- Living members are not named as examples, unless they have a record of their own.
- No total of a community is printed without its counter and its year; where two differ, both stand.
- “Kafir” is a name given by others: it stands once on the Kalash page, with who used it, never in a title, a label, an address or an alt text. The title of Siiger's article holds the word: cite it as a source, and add that others gave the name.
- The Kalash page has no photograph of a person who may be living, and none of a rite that its people do not show.
- Attacks on Hazaras belong to P-52. The page has one dated line and the link once that page is read.
- The page on Kashmiris and the page on the people of Gilgit-Baltistan carry the Kashmir note.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- there are several Kashmiri accounts and only one has a source: publish only when the page says which others there are;

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/*.md` piped to `wc -l` | 5 (the texts of the orders before are among them), or fewer with one row each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-30a-five.md 25` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: the study of 2017 on the Kalash is told with whom its authors asked and how many, and to its conclusion, not by the one sentence that suits the page. |
| `for p in group/kashmiris group/people-of-gilgit-baltistan group/pashtuns group/hazaras group/kalash; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where P-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `grep -o 'Its page is not written yet' dist/person/index.html` piped to `wc -l` | as many as the row above prints, and the communities of the later orders; the communities stand from A to Z. This count alone proves nothing: it is also right when every page is missing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
