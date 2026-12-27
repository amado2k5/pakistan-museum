# P-32 · Verse

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-08; P-31 |
| May run beside | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; the reader Sonnet, another agent |
| Size | the number of rows of `docs/work-orders/free-verse.md`, which P-08 makes. Four pairs of books are known today, in `research-A.md`, “Text and translation pairs”; estimated: 25 to 60 poems and songs |
| Second reader | yes: every poem against both printed pages, letter by letter |

## Goal

A visitor reads a verse of Balochi, Pashto, Punjabi, Sindhi or Persian in its own letters, half-line by half-line, with its reading and a translation whose maker is named. The header word “Verse” appears.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.7, 2.13 and 3.1; `docs/engineering/01-concept.md`, sections 6 and 11.
- “Records by hand” and “A text and its citations” of this folder's README.

## Inputs

- `docs/work-orders/free-verse.md`: each poem with both sources and pages.
- The pairs: **Balochi**, Dames 1907, texts `in.ernet.dli.2015.70178`, English `popularpoetryofb01dameuoft`; **Pashto**, Raverty, texts 1860 `india.history.resource.70970`, English 1862 `selectionsfrompo00raverich`, and Biddulph 1890 `afghanpoetryofse00khwu`; **Punjabi**, Temple, `in.ernet.dli.2015.54803`, `in.ernet.dli.2015.459269`, `dli.csl.7750`, in Latin letters with English; **Sindhi**, Trumpp's Risalo of 1866, `the-diwan-of-abd-ul-latif-shah-known-by-the-name-of-shaha-jo-risalo`, with Gidvani 1922, `shahabdullatif00gidv`; **Persian**, Masʿud Saʿd Salman in Browne, Zenodo 1690350 and 2043609 (held, `cc0`). A source that is named by its number at archive.org was queued and not in the harvest on 26 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example** of a row of the list: `{"id":"work/<slug>","kind":"poem","label":"<first words in English>","names":[{"t":"<first line in its script>","lang":"bal","s":0}],"rel":[["written_by","person/<poet>",{"s":0}]],"src":[{"id":"source/<book of the text>","loc":"p. 12"},{"id":"source/<book of the translation>","loc":"p. 9"}]}`.
- Record class: `work`, kinds `poem` and `song`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/work/test-00.jsonl`.
- **Files that this order writes:** `ingest/selected/verse.json` and its step; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `content/en/work/<slug>.md`; the template and the data of `/verse/`; `site/museum.ts` for the header word; for a source that has no record yet, its row in `schema/sources.json`, with `data/source/`, `ingest/stamps.json` and `ingest/state.json` by `museum ingest base` (“A new source” of this folder's README).

## Steps

1. Branch `wo/P-32-verse` from `main`. If `docs/work-orders/free-verse.md` has fewer than ten rows, or only one language, stop: Verse stays closed, no page links to it, and the pull request says so.
2. Choose the poems: every poet with a record first; at least three from each language that has rows; short pieces of 2 to 16 lines. No poem that calls to war or insults a people or a faith.
3. **Each poem carries `tie`,** with its source in `x.s.tie`: “The poem is in Balochi, a language of this land.”, or a `start` with its year. An edge to its poet alone does not bind it: without `tie` or an age it gets no page, and no check says so.
4. Set each poem from the scan: the verse in its own script, half-line by half-line; the reading in Latin letters; the translation, with its maker, the book and the page. Where the text is printed in Latin letters alone, as in Temple, the poem stands in Latin letters, and the page says that the museum does not write it back into Shahmukhi or Gurmukhi.
5. The text beside it, 80 to 200 words with two sources: who made it, when it was written down and by whom, what a word means.
6. Fix one couplet for the head of `/verse/` in the museum's data: one with a known poet and a printed page for both texts.
7. Add “Verse” as the sixth header word, and the last note of `/tongue/` to Verse, as section 2.6 says. Look at the header at 390 pixels: nothing is cut.
8. The second reader compares every line with both scans, one row for each poem in `docs/work-orders/proof/P-32-reader.md`: poem, page of the text, page of the translation, and last the answer. Repair, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The museum translates no verse itself. A translation has a maker who died before 1956 or gave a free licence.
- Iqbal's Secrets of the Self has a free English translation, `secretsofselfasr00iqbauoft`; an early Persian print was not found: it may be cited, and is not set as verse.
- Urdu has no free pair: the page of Urdu keeps its sentence “This museum has no verse in Urdu yet.”
- Verses of the Guru Granth Sahib and of the Risalo stand with the respect of a text that is sung in worship: no fragment as ornament.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the two books do not match verse for verse: the poem waits for a reader of the language;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py made work ingest/selected-verse kind=poem,song` | 10 or more, in at least two languages; else the page stays closed |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-32-reader.md 10` | one row for each poem, 0 open |
| `python3 -I docs/work-orders/proof.py built verse`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| `ls dist/verse/index.html` and `grep -c 'href="/verse/"' dist/index.html` | the file and 1 or more; or neither the file nor a link |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: poems by language and poet; the pairs that did not match.
