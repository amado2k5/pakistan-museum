# P-53 · Peoples for whom the museum has no label yet

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-30a; P-30b; P-30c; P-30d; the answer to question 4 of the README for any text of their own |
| May run beside | every other order of group B |
| Model | Opus; the reader Opus |
| Size | estimated: 10 to 20 peoples; the list of step 1 gives the number |
| Second reader | yes: the list, each source, and every page that is written after the answer |

## Goal

A Brahui, a Balti, a Gujjar or a Zikri who looks for their people under “People” finds the name that they use, and the honest sentence that its page is not written yet. Once the founder has added the labels, each has its page.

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

- The closed list of labels, section 1 of the frames, has 20 communities. The data show more: Brahui Q1258854, Burusho Q367765, the speakers of Shina, Balti Q33086, Wakhi Q34208, Khowar Q938216, Torwali Q2665246, Palula Q2449549 and Indus Kohistani Q33399, Gujjar, Kohistani, Hindkowan, Pahari, Zikri, Noorbakhshi, Jain and Buddhist communities, and 35 tribes of the check list `states-and-dynasties.json` (kind `Q133311`).
- Sources: Bray 1913, `lifehistoryofbra00brayuoft`, a life told by a Brahui; Brahui, Balti and Palula texts of `research-A.md`, section 6a; Badshah and others 2025 on the Zikri, `https://zenodo.org/records/17564507` (CC BY 4.0), a view from outside; Gupta 2014 on Baltis, read and cited; Biddulph 1880; the Hindu Kush Areal Typology, `https://hindukush.clld.org/` (CC BY 4.0).
- Record class: `group`; example in the engine's `fixture/data/group/test-00.jsonl`. File written now: `ingest/selected/peoples.json`; file written later: `content/en/group/<slug>.md`.

## Steps

1. Branch `wo/P-53-peoples-without-a-label` from `main`. Write the list: each people or faith that a source of the harvest names as living in this land today, with the name that it uses for itself, the source of that name, number and counter where one exists, and the page of the source.
2. Make a `group` record for each by “Records by hand”: label, names, places, language, sources. No text. The list “People” then says “Its page is not written yet.”
3. Look at what each record may say in one line: where the people live and which language they speak. No origin, no rank, no word of a census writer.
4. Write the table of the list into the pull request, with one column for each: own source yes or no; academic source yes or no. It is the material for question 4.
5. Second reader for the list and its sources. Repair, build, `addresses:lock`, hand back. This is the end of the first part.
6. **After the founder's answer,** and only for the labels that the answer adds: add the label to section 1's list in `schema/perspectives.json`, write the page as P-30a says (kind D, own account first), two fresh readers, a second pull request.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A tribe is no state and no rank. The 35 tribes of the check list get a record only when a source beyond a list of names tells of them.
- The Zikri have only one source from outside: the record stands, and its page waits even after an answer, until a source of their own is found.
- Nobody is put into a people by their name or their place of birth.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a group says of itself that it is no people but a branch of another: write both statements and ask;

## Done when

| Command | Result |
|---|---|
| `ls content/en/group/` before and after the first part | the same list: no text was added |
| the table in the pull request | one row for each record of `ingest/selected/peoples.json`, each with a source and a page |
| `/person/` in the built site | each people stands from A to Z with “Its page is not written yet.” |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table; the number of peoples with a source of their own; what question 4 needs.
