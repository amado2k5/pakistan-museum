# P-64 · The pages about the museum

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-08; P-06; P-60 for the credits of the maps |
| May run beside | every other order of group B; no other order writes `content/en/pages/` |
| Model | Opus; the reader Sonnet, another agent |
| Size | 9 texts in `content/en/pages/`, counted with `ls content/en/pages` |
| Second reader | yes: every claim against a count or a file, every credit against its licence |

## Goal

A visitor can see who made this museum, from what, under which licences, what it does not have, and how to report a fault. Every sentence is true on the day it is read.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.26 and 6; `docs/engineering/05-editorial-frames.md`, section 4, sentence 7; `docs/engineering/decisions.md`, D4 and D13.
- The engine's `contracts/library.md`, `contracts/maps.md` section 3.2 and `contracts/commons.md`: the credits.

## Inputs

- `content/en/pages/`: `about.md`, `method.md`, `sources.md`, `licences.md`, `cite.md`, `data.md`, `access.md`, `privacy.md`, `colophon.md`; `site/promises.json`; `schema/gaps.json`; `docs/work-orders/missing.md` of P-09.
- **Example:** the nine texts of the slice, which are true for the slice; a number with its claim as `site/templates/parts.ts` (`claim`) prints it.
- `data/source/`, `data/media/`, `schema/sources.json`, `site/fonts/`.
- No record class is changed. The page of corrections and the page of what is missing are parts of `about.md` and `data.md`.

## Steps

1. Branch `wo/P-64-pages-about-the-museum` from `main`.
2. **How it was made.** `method.md` keeps its first sentence: “AI agents built this museum under the direction of the founder of islam.museum.” It says how a text is written, who reads it a second time (an AI model with no part in the writing), and what a quiet page is.
3. **The sentence on armed groups** is that of section 4, number 7, of the frames, to the letter. No other wording of it stands anywhere on the site.
4. **Sources and licences:** one line for each source with its terms as its page prints them; the credits of pictures, maps, typefaces and data sets, word for word; what is read and cited only, and why.
5. **What is missing:** from `docs/work-orders/missing.md` and the frames: the accounts that have no source, the thin lands, the languages without a text. Plain sentences, counted.
6. **Privacy:** what the site stores and sends, read from the built files and the headers, not from a wish.
7. **Data:** the files by class, their licence, and the parts that stand under another licence (ODbL, CC BY-SA).
8. Every number has a `data-claim`. The second reader checks each sentence against a file, a count or a licence page, one row each in `docs/work-orders/proof/P-64-reader.md`: page, sentence, the file, count or page, and last the answer. Repair and build.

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
| `for p in about about/method about/sources about/licences about/cite about/data about/access about/privacy about/colophon; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: every address and file that `site/promises.json` names is there |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-64-reader.md 1` | every sentence that claims something, 0 open |
| `npm run check:built` | every `data-claim` equals its count |
| `tr -s ' \n' '  ' < content/en/pages/method.md` piped to `grep -c 'This museum names an armed group of the modern period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom.'` | 1 |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the claims that were wrong and what they say now.
