# P-30c · Muhajir, Bengali, Bihari, Hindu and Sikh

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-30b |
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

- **Sources of the communities themselves, and beside them:** Sikh: the Puratan Janam Sakhi 1926, `puratan-janam-sakhi`; Teja Singh 1922, `gurdwarareformmo00singrich`; Bainiwal 2020 on Kartarpur, `https://www.mdpi.com/2077-1444/11/11/560` (CC BY 4.0). Hindu: the Hinglaj Puran 1905, `hinglaj-puran_202604`; a source of today is missing. Bihari: Sultana 2025, `https://so07.tci-thaijo.org/index.php/DJIIH/article/view/7360`, which reports what people say of themselves, read and cited. Muhajir: the oral histories of the Citizens Archive of Pakistan, `https://www.citizensarchive.org/`, and of the 1947 Partition Archive, `https://www.1947partitionarchive.org/`, read and cited: all rights reserved. Bengali: thin; the ground work says so. A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/monument/shrine-of-data-ganj-bakhsh.md` (its accounts have 68, 85 and 181 words, and `proof.py views` refuses them), its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/the-year-ali-al-hujwiri-died.json`, its lines in `content/reviews/pages.json`. It is a page of kind F; a page of kind D has the community's own account first.
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that P-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (P-30a writes it, the other three find it); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`.

## Steps

1. Branch `wo/P-30c-muhajir-bengali-bihari-hindu-sikh` from `main`. Look in `data/group/` for each community. If P-04 made the record, its id stands. If not, write it by hand, with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a town or a valley also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them, or an age or an area, a community gets no page, and no check says so. A record that P-04 made without any of them gets its edge in `schema/record-fixes.json`. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest | `tie`, to be read in a source |
   |---|---|---|---|
   | Muhajir | `muhajirs` | Q12644212 | “Muhajirs live in Karachi and in other towns of Sindh.” |
   | Bengali | `bengalis-of-pakistan` | none found | “Bengalis live in Karachi.” |
   | Bihari | `biharis` | Q875898 is the item “Stranded Pakistanis in Bangladesh”: a word of one side, so it is no title | “Biharis live in Karachi.” |
   | Hindu | `hindus-of-pakistan` | none found | “Hindus live in Sindh and in other lands of Pakistan.” |
   | Sikh | `sikhs-of-pakistan` | Q7513720, “Sikhism in Pakistan” | “Sikhs live at Nankana Sahib and at Peshawar.” |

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
- The Bengali page tells two things and keeps them apart: the people of East Pakistan to 1971, and the Bengalis who live in Pakistan today.
- “Refugee” and “migrant (muhajir)” stand as each group names itself.
- “Untouchable” is a name given by others. The names that Dalit Hindus of Sindh use for themselves come from their own source.
- 1947 and 1971 are told by P-50a: dated lines and links.
- A party that speaks for a community is named as a party, and is not the community.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an own account of a private person is in an archive that asks for a user acknowledgement: the museum does not accept it for the founder;

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/*.md` piped to `wc -l` | 15 (the texts of the orders before are among them), or fewer with one row each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | 400 to 700 words on the whole page; two accounts or more, each 100 to 200 words with a citation; the longest at most 1.5 times the shortest |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-30c-five.md 25` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: two interviews of an archive are two people. They do not become “Muhajirs say”. |
| `for p in group/muhajirs group/bengalis-of-pakistan group/biharis group/hindus-of-pakistan group/sikhs-of-pakistan; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where P-04 made the record, use its id |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `grep -o 'Its page is not written yet' dist/person/index.html` piped to `wc -l` | as many as the row above prints, and the communities of the later orders; the communities stand from A to Z. This count alone proves nothing: it is also right when every page is missing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
