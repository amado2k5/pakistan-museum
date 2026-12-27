# P-30d · Christian, Parsi, Ahmadi, Twelver Shi'i and Ismaili

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-30c |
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

- **Sources of the communities themselves, and beside them:** Christian: Sarwar 2021 on the sung Punjabi Psalms, `https://www.mdpi.com/2077-1444/12/12/1116` (CC BY 4.0); Imad-ud-din's life by himself, `ldpd_10987304_000`. Parsi: Karaka 1884, `historyofparsisi01karauoft`; Dhalla 1914, `zoroastriantheol00dhaluoft`, by the high priest of the Parsis of Karachi. Ahmadi: the Review of Religions 1902, `in.ernet.dli.2015.219408`; The Teachings of Islam 1910, `in.ernet.dli.2015.215977`; for the agreed core, the law of Pakistan with its dates: the second amendment of 1974 and the ordinance of 1984 as the Pakistan Code prints them, `https://pakistancode.gov.pk/english/index.php`, and the court judgments. Ismaili: Visram 2025 on the ginans, `https://doi.org/10.1515/opth-2025-0045` (link and record only: “What the ground work saved on request” of this folder's README); Khoja Vruttant 1892, `bk593`, in Gujarati. Twelver Shi'i: none in the harvest. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that P-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (P-30a writes it, the other three find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`.

## Steps

1. Branch `wo/P-30d-faiths-of-the-land` from `main`. Look in `data/group/` for each community. If P-04 made the record, its id stands. If not, write it by hand, with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them, or an age or an area, a community gets no page, and no check says so. A record that P-04 made without any of them gets its edge in `schema/record-fixes.json`. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest | `tie`, to be read in a source |
   |---|---|---|---|
   | Christian | `christians-of-pakistan` | Q630063, “Christianity in Pakistan” | “Christians live in the Punjab and in Karachi.” |
   | Parsi | `parsis-of-pakistan` | none found | “Parsis live in Karachi.” |
   | Ahmadi | `the-ahmadiyya-community` | Q4695651, “Ahmadiyya in Pakistan” | “The community has a centre at Rabwah.” |
   | Twelver Shi'i | `twelver-shiis-of-pakistan` | none found | “Twelver Shi'is live in Gilgit-Baltistan and in the Punjab.” |
   | Ismaili | `ismailis-of-pakistan` | none found | “Ismailis live in Hunza and in Karachi.” |

   The Ahmadi page follows a second row of the frames, for its part D:

   **The row “The Ahmadis”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
      - Kind: D and F.
      - The agreed core is taken from: The second amendment of 1974; the ordinance of 1984; court judgments.
      - Perspectives, in this order: On the page about the community (D): Ahmadi account in the community's own words; Academic consensus; the law of Pakistan stands in the agreed core, dated. On the question on which Muslims differ (F): Sunni sources first; Academic consensus; Ahmadi account.
      - The museum's own words: "the Ahmadiyya community"; "the constitution of Pakistan has classed Ahmadis as non-Muslims since 1974".
      - Left to those who use them: "Qadiani" and "Mirzai", which the law and some writers use and the community rejects; "sect"; "heretic".

3. **The frame of each page:** `kind` D; no `order`, because the engine asks for one only in the kinds A and E; `labels`, the community's account first: `<Community>'s own account`, then `Academic consensus` or `Academic debate`. The Ahmadi page has the same two: the law of Pakistan stands in its agreed core, dated; `left_to_others`: the names given by others; `way_out`: a place where the community lives, or its language.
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
- The Ahmadi page is this order's page of kind D. The question on which Muslims differ is kind F and belongs to P-54c. The two pages link to each other.
- “Qadiani” and “Mirzai” stand only under “Left to those who use them”, with who uses them. No address, file name, label or alt text holds them.
- The sentence of the row stands on the Ahmadi page to the letter: “the constitution of Pakistan has classed Ahmadis as non-Muslims since 1974”. It is cited to the amendment.
- The order of the communities in lists is A to Z. No page counts or compares sects.
- The Bible of the mission societies is a source for a language, not for what a community says of itself.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an account of the Ahmadi community's own calls for the title of a prophet: give it as the community's own words, under its label, in quotation, and ask if the check stops it;

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/*.md` piped to `wc -l` | 20 (the texts of the orders before are among them), or fewer with one row each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-30d-five.md 25` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: the amendment of 1974 and the ordinance of 1984 are tied to a case, a departure or an attack only by a source that ties them. |
| `for p in group/christians-of-pakistan group/parsis-of-pakistan group/the-ahmadiyya-community group/twelver-shiis-of-pakistan group/ismailis-of-pakistan; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where P-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `grep -o 'Its page is not written yet' dist/person/index.html` piped to `wc -l` | as many as the row above prints, and the communities of the later orders; the communities stand from A to Z. This count alone proves nothing: it is also right when every page is missing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
