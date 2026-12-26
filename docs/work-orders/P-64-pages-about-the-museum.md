# P-64 · The pages about the museum

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-08; P-06; P-60 for the credits of the maps |
| May run beside | every other order of group B |
| Model | Opus; the reader Opus |
| Size | 9 texts in `content/en/pages/`, counted with `ls content/en/pages` |
| Second reader | yes: every claim against a count or a file, every credit against its licence |

## Goal

A visitor can see who made this museum, from what, under which licences, what it does not have, and how to report a fault. Every sentence is true on the day it is read.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.26 and 6; `docs/engineering/05-editorial-frames.md`, section 4, sentence 7; `docs/engineering/decisions.md`, D4 and D13.
- The engine's `contracts/library.md`, `contracts/maps.md` section 3.2 and `contracts/commons.md`: the credits.

## Inputs

- `content/en/pages/`: `about.md`, `method.md`, `sources.md`, `licences.md`, `cite.md`, `data.md`, `access.md`, `privacy.md`, `colophon.md`; `site/promises.json`; `schema/gaps.json`; `docs/work-orders/missing.md` of P-09.
- `data/source/`, `data/media/`, `schema/sources.json`, `site/fonts/`.
- No record class is changed. The page of corrections and the page of what is missing are parts of `about.md` and `data.md`.

## Steps

1. Branch `wo/P-64-pages-about-the-museum` from `main`.
2. **How it was made.** `method.md` keeps its first sentence: “AI agents built this museum under the direction of the founder of islam.museum.” It says how a text is written, who reads it a second time (an AI model with no part in the writing), and what a quiet page is.
3. **The sentence on armed groups** is that of section 4, number 7, of the frames, to the letter. Section 2.26 of the information architecture and `docs/engineering/02-journeys.md` have an older wording: the frames win, because the founder kept them.
4. **Sources and licences:** one line for each source with its terms as its page prints them; the credits of pictures, maps, typefaces and data sets, word for word; what is read and cited only, and why.
5. **What is missing:** from `docs/work-orders/missing.md` and the frames: the accounts that have no source, the thin lands, the languages without a text. Plain sentences, counted.
6. **Privacy:** what the site stores and sends, read from the built files and the headers, not from a wish.
7. **Data:** the files by class, their licence, and the parts that stand under another licence (ODbL, CC BY-SA).
8. Every number has a `data-claim`. The second reader checks each sentence against a file, a count or a licence page. Repair and build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No praise of the museum. No claim that a check does not hold.
- The page says that lists of people who are left out exist and are private. It gives no number by list and no name.
- How to report a fault: the address of islam.museum's own page for it; no address of a private person.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a licence asks for a credit that the page's form cannot carry;

## Done when

| Command | Result |
|---|---|
| the reader's table | every sentence with a claim: file, count or page; no open row |
| `npm run check:built` | every `data-claim` equals its count |
| sentence 7 of the frames in `content/en/pages/method.md` | the same words, by `grep -c`: 1 |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the claims that were wrong and what they say now.
