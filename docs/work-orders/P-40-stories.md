# P-40 · Stories: the first walk, and the choice of the next nineteen

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-07 for the roads |
| May run beside | every other order of group B |
| Model | Opus |
| Size | 1 story and a list of 30 candidates; the floor of `museum.json` is 20 stories, so 19 are chosen |
| Second reader | no: no story touches a subject of the frames |

## Goal

The first story, “A walk through Mughal Lahore”, becomes a full walk. The next nineteen stories are chosen by count from what the museum really holds, so that every age and every land has its stories.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.18 and 2.19; `docs/engineering/01-concept.md`, section 11; `docs/engineering/02-journeys.md`, section 2.3.
- `docs/engineering/05-editorial-frames.md`, section 2: the subjects that are never in the list.
- “A text and its citations” of this folder's README.

## Inputs

- The slice's story: `content/en/story/a-walk-through-mughal-lahore.md`, four parts today. A part has `:: place`, `:: period` and `:: see`.
- `docs/work-orders/accounts.md`, and the table of records by age and land of P-09.
- **The decision of 26 December 2026:** the 19 are chosen by the rule of step 5, not by hand.
- Files that this order writes: the story with its `.cites.json`; `docs/work-orders/stories-for-the-founder.md`.

## Steps

1. Branch `wo/P-40-stories` from `main`.
2. Widen the walk to eight to ten parts, each a real place of Lahore with a record: add the picture wall (Vogel 1920, `in.ernet.dli.2015.104276`), the Badshahi Mosque Q330872, the tomb of Nur Jahan, the shrine of Mian Mir Q39061135, Gurdwara Dera Sahib Q39053987 and the Lahore Museum Q1640876, as far as they have records. The order is one that can be walked: write the distance between the stops. 900 to 1,400 words, one citation or more for each part.
3. Build 30 candidates from the data. Each has a title of plain words, one line, its kind (a walk, a road, a craft, a life, a river, a book), five to eight stops **by record id**, and its sources. Together they touch each of the fifteen ages at least once and each of the seven lands at least twice; no more than ten lie in Punjab. A candidate **lies in** the land that holds more than half of its stops, and **touches** every age and every land that a stop has. For example: from Mehrgarh's fields to the streets of Mohenjo-daro; the coins of kings with two scripts; the tombs of Makli; the canals of the Punjab; the wooden mosques of Baltistan; the road through the Bolan.
4. A stop counts as **full** when its record exists and has two sources or more in `src`. Write for each candidate: ages, lands, the land it lies in, stops, full stops.
5. **Choose nineteen by this rule,** with a small script whose text stands in the pull request. (a) What is still missing: each age that no chosen story touches counts 1; each land counts 2, less the chosen stories that touch it, never below 0. The walk through Lahore counts as chosen from the start. (b) Take the candidate that fills the most of what is missing. (c) If two fill the same, take the one with more full stops. (d) If they are still equal, take the first by the alphabet of the titles. (e) Skip a candidate that would make more than six of the twenty stories, the walk among them, lie in Punjab. (f) When nothing is missing, go on with (c), (d) and (e) until there are nineteen.
6. Write `docs/work-orders/stories-for-the-founder.md`: the nineteen, numbered 1 to 19 in the order in which the rule took them, each with its row of step 4, its stops and its sources; then the eleven that were not taken. The list is for the founder's information: name it in the pull request. Nobody waits for an answer. P-40a, P-40b and P-40c write the stories.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A subject of the frames, section 2, is never in the list, and no stop is a page under a frame: no 1947, no 1971, no Kashmir dispute, no Hinglaj, no Nankana Sahib, no Koh-i-Noor.
- A candidate without five stops that have a record is no candidate.
- The bright frame of section 2.19 belongs to story pages only.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- fewer than 30 candidates can be built, or the rule ends with an age or a land still missing: hand over what there is, with the ages and lands that are thin;

## Done when

| Command | Result |
|---|---|
| `grep -c '^:: place' content/en/story/a-walk-through-mughal-lahore.md` | 8 to 10 |
| `docs/work-orders/stories-for-the-founder.md` | 30 candidates, 19 of them numbered; every stop is an id in `data/` |
| the script of step 5, run twice | the same nineteen in the same order |
| the nineteen and the walk, counted by age and by land | each age 1 or more, each land 2 or more, at most 6 in Punjab |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the nineteen by title and line, for the founder's information.
