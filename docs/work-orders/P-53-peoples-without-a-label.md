# P-53 · Peoples for whom the museum has no label yet

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09a; P-30a; P-30b; P-30c; P-30d |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus writes; reader A is Opus and reader B is Sonnet, two agents that had no part in the text |
| Size | estimated: 10 to 20 peoples as records, and a page for each that has a published source of its own; the list of step 1 gives both numbers |
| Second reader | yes: the list and its sources; and readers A and B for every page, neither the writer nor the corrector |

## Goal

A Brahui, a Balti or a Gujjar who looks for their people under “People” finds the name that they use. A people that has spoken in print has its page; for the others the museum says honestly that the page is not written yet.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.20.
- `docs/engineering/03-information-architecture.md`, sections 2.4 and 2.21.

## Inputs

- **The frame of this order:**

1. **The row “Each people and faith of the land”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others; "kafir" for the Kalash; "untouchable"; "tribal" as a rank.

- The closed list of labels, section 1 of the frames, has 20 communities. The data show more peoples: Brahui Q1258854, Burusho Q367765, the speakers of Shina, Balti Q33086, Wakhi Q34208, Khowar Q938216, Torwali Q2665246, Palula Q2449549 and Indus Kohistani Q33399, Gujjar, Kohistani, Hindkowan, Pahari, and 35 tribes of the check list `states-and-dynasties.json` (kind `Q133311`). Faiths: Zikri, Noorbakhshi, Jain, Buddhist.
- Sources: Bray 1913, `lifehistoryofbra00brayuoft`; Brahui, Balti and Palula texts of `research-A.md`, section 6a; Badshah and others 2025 on the Zikri, `https://zenodo.org/records/17564507` (CC BY 4.0), a view from outside; Gupta 2014 on Baltis, read and cited; Biddulph 1880; the Hindu Kush Areal Typology, `https://hindukush.clld.org/` (CC BY 4.0).
- **The decision of 26 December 2026:** a people with a published source of its own gets a label. The schools (Deobandi, Barelvi, Ahl-i Hadith) and the faiths Zikri and Noorbakhshi get none: they stand by name inside the Sunni account or as names in the list, until a page of kind F names its sources.
- Record class: `group`; example in the engine's `fixture/data/group/test-00.jsonl`, and the rows of `ingest/selected/communities.json`. Files that this order writes: `ingest/selected/peoples.json` and its step; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `content/en/group/<slug>.md`; `labels` and `frames` of `schema/perspectives.json`; the line of labels in section 1 of `docs/engineering/05-editorial-frames.md`; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-53-peoples-without-a-label` from `main`. Write the list into `docs/work-orders/proof/P-53-peoples.md`, one row each: every people or faith that a source of the harvest names as living in this land today, with the name that it uses for itself, the source of that name, number and counter where one exists, the page of the source, and last the answer of step 3 with its proof.
2. Make a `group` record for each by “Records by hand”, with every field: `id` `group/<name of the people in small letters>`, `kind` `people`, `label`, `desc` in one sentence (where they live and which language they speak), names, places, language, `src`, `flags` `["below-floor"]` until a page of it is read, and **`tie`**, the sentence of its source that says where in this land the people live (“Brahuis live in Balochistan.”), with that source in `x.s.tie`. Without `tie` or an edge to a place no page is made, and no check says so. The list of communities on `/person/` then prints “Its page is not written yet.” behind the name (P-01 wrote the sentence into the list; look that it is there).
3. For each people answer one question, with the page that proves it: **has it a published source of its own?** That is a book, an article, a site or a recording whose author, or whose named speaker, says that they belong to the people, and which speaks about it. A grammar, a word list, a Bible of a mission or a book by an outsider is none (“Whose own account it is” of this folder's README). For the sources of this order: Bray 1913 yes, only for the words of a Brahui whom the book names, with Bray named as the one who prints them; the Brahui, Balti and Palula texts only for a speaker whom they name; Badshah 2025, Gupta 2014, Biddulph 1880 and the Hindu Kush Areal Typology no.
4. The second reader checks the list and each answer. Repair.
5. **For each people with yes:** add `The <People> community's own account` to `labels` of `schema/perspectives.json`, and the people's name to the line `The <Community> community's own account` in section 1 of `docs/engineering/05-editorial-frames.md`, in the same pull request, so that both lists are one. Write the frame, `"group/<slug>": {"frame":"peoples-and-faiths","kind":"D","labels":["The <People> community\'s own account","Academic consensus"],"left_to_others":["tribal"],"way_out":"<the land or the town>"}`, with `x.frame` in the record's row, and the page, as P-30a says: 400 to 700 words, five citations. Then `node .engine/bin/museum.ts check frames`: it must pass.
6. Reader A and reader B for each page, one after the other; the lines into `content/reviews/pages.json`; in the same commit `below-floor` out of the record's `flags`; import, build, `addresses:lock`.
7. **For each people with no,** and for the faiths: the record, `below-floor` and the sentence stay, and no frame and no text is committed. Ask `ground-work` once for a source of their own, with the list.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A tribe is no state and no rank. If the importer has made a `group` of an item already, take the item into `leave_out` of `ingest/wikidata.json` with the reason “has its record by hand” and keep the importer's id in the list. The 35 tribes of the check list get a record only when a source beyond a list of names tells of them.
- One line of a record says where the people live and which language they speak. No origin, no rank, no word of a census writer.
- Nobody is put into a people by their name or their place of birth.
- No label is added for a school or for the faiths Zikri and Noorbakhshi.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a group says of itself that it is no people but a branch of another: write both statements and ask;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-53-peoples.md 10` | 0 open: each has its answer, yes or no, with the page that proves it |
| `grep -c '"id": *"group/' ingest/selected/peoples.json` | the number of rows of that table |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass; no page of this order is unread |
| `grep -o "[A-Z][A-Za-z' -]*'s own account" schema/perspectives.json` piped to `sort -u` | each people of the list stands in the line of labels in section 1 of the frames, and each people of that line that has a page stands here |
| `python3 -I docs/work-orders/proof.py built peoples`, after the build | 0 without a page, or only pages with a row in `docs/work-orders/QUESTIONS.md`; the build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200`, and behind it the path `content/en/group/<slug>.md` of each people with “yes” | nothing is outside |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-53-five.md` | 0 open: five rows for each page, one for each test of “A framed page”, step 13. Test 5: a Brahui speaker who is known only through Bray is given as “told to Bray”, with his page. |
| `dist/person/index.html`, read at the names of `ingest/selected/peoples.json` | each people with “no” in the table of step 1 has “Its page is not written yet.” behind its name |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table; the labels that were added; the peoples that wait for a source of their own.
