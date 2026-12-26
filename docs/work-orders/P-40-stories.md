# P-40 · Stories

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; question 2 of the README for every story after the first |
| May run beside | every other order of group B |
| Model | Opus; the reader Opus |
| Size | 1 story now and a list of candidates; the floor of `museum.json` is 20 stories. After the answer: 19 stories of 600 to 1,200 words each, in orders P-40a and the following, six stories in each |
| Second reader | yes, for a story that touches a subject of the frames |

## Goal

The first story, “A walk through Mughal Lahore”, becomes a full walk, and the founder gets a list from which to choose the others, built on what the museum really holds.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.18 and 2.19; `docs/engineering/01-concept.md`, section 11; `docs/engineering/02-journeys.md`, section 2.3.
- “A text and its citations” of this folder's README.

## Inputs

- The slice's story: `content/en/story/a-walk-through-mughal-lahore.md`, four parts today. A part has `:: place`, `:: period` and `:: see`.
- `docs/work-orders/accounts.md` and the table of records by age and land of P-09.
- No document of the museum names a story but this one: concept, section 11, leaves the choice to the data.
- Files that this order writes: the story with its `.cites.json`; `docs/work-orders/stories-for-the-founder.md`.

## Steps

1. Branch `wo/P-40-stories` from `main`.
2. Widen the walk to eight to ten parts, each a real place of Lahore with a record: add the picture wall (Vogel 1920, `in.ernet.dli.2015.104276`), the Badshahi Mosque Q330872, the tomb of Nur Jahan, the shrine of Mian Mir Q39061135, Gurdwara Dera Sahib Q39053987 and the Lahore Museum Q1640876, as far as they have records. The order is one that can be walked: write the distance between the stops. 900 to 1,400 words, one citation or more for each part.
3. Write the list of candidates: 30 stories, each with a title of plain words, one line, its kind, five to eight stops **by record id**, and its sources. Together they touch each of the fifteen ages at least once and each of the seven lands at least twice; no more than a third are in Punjab.
4. Build the list from the data: a stop without a record is no stop. Kinds: a walk, a road (from P-07), a craft, a life, a river, a book. For example: from Mehrgarh's fields to the streets of Mohenjo-daro; the coins of kings with two scripts; a pilgrim's road to Hinglaj; the tombs of Makli; the canals of the Punjab; the wooden mosques of Baltistan.
5. Mark each candidate that touches a subject of the frames, with its kind: such a story needs the framed page first and two readers.
6. Put the list before the founder in the pull request, as question 2 of the README. Then stop. When the answer is there, the session that leads this folder writes P-40a and the following from it, with the chosen titles.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No story is written, linked or announced before the founder has chosen it.
- The bright frame belongs to story pages only, and never to a story under a frame of the kinds A, B or C.
- A story on 1947, Kashmir or 1971 is not in the list: those are quiet pages.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- fewer than 30 candidates can be built from the records: hand over what there is, with the ages and lands that are thin;

## Done when

| Command | Result |
|---|---|
| the walk: `grep -c '^:: place' content/en/story/a-walk-through-mughal-lahore.md` | 8 to 10 |
| `docs/work-orders/stories-for-the-founder.md` | 30 candidates; every stop is an id that stands in `data/` |
| the table of candidates by age and by land | each age 1 or more, each land 2 or more |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the list of candidates by title and line, for the founder.
