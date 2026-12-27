# P-08 · The library: books, articles, inscriptions

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-01; E-10; E-11 |
| May run beside | P-02 to P-07; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026: `zenodo` 48 paths, `huggingface` and `mendeley` 6, 26 articles with a link only, 3 files of `archive-org` to read and cite. 191 books are chosen and queued (`sources-raw/ia-candidates.tsv`, one line each) |
| Second reader | no |

## Goal

Every book, article and inscription that a page cites has its own page: title, author, year, licence, title page, and what rests on it. A visitor can go to the printed page.

## Read

- The engine's `contracts/library.md` and `contracts/inscriptions.md`: settings in their sections 8.
- `docs/engineering/03-information-architecture.md`, sections 2.13 and 2.17.
- `/Volumes/LaCie/pakistan-museum-raw/sources-raw/research-A.md` and `research-B.md`: what each book gives, and its licence as it was read.

## Inputs

- Manifest sources: `zenodo` (29 `cc0`, 19 `cc-by`), `huggingface` 3, `mendeley` 3 (`cc-by`), the 13 hosts of articles (26, `unknown`), `archive-org` 3 (`read-only`), `gov.uk`, `legislation.gov.uk` (`ogl`), `icj.org`, `ielrc.org`, `internationalwaterlaw.org` (`read-only`).
- Record classes: `source`, `work`. Example of a source with a book, `data/source/schema-00.jsonl`: `source/nicholson-kashf-al-mahjub-1911`. The slice has no example of `work`: see the engine's `fixture/data/work/test-00.jsonl`.
- Not to be touched: the six sources of the slice.
- **Files that this order writes:** `ingest/library.json`; `ingest/article-titles.jsonl`; `ingest/inscriptions.json`; `ingest/order.json`; `docs/work-orders/books-by-order.md`; `docs/work-orders/free-verse.md`; `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json`, `site/addresses.lock` and the records and reports that the import changes.

## Steps

1. Read the state. Count the lines of `archive-org`.
2. Write `ingest/library.json`: `v` 1; `off` []; `datasets`: the `source_id` prefixes of the Zenodo items that are articles; `works`: {}. Write `ingest/article-titles.jsonl` with one row for each of the 26 articles: title, authors, journal, year, address, licence, each read on the article's own page.
3. Write `ingest/inscriptions.json` with the defaults, and `off` for every collection of another country. Pakistan's inscriptions come as articles and books: Konow 1929 `in.ernet.dli.2015.32007`, Majumdar 1924 `in.gov.ignca.3066`, Hultzsch 1925, the Taxila papers of Zenodo 2485119, 1530350 and 1615836, Rapson 1780603, Cope 16210042, Fleet 3508478, the seal of Shah Kas 20678176.
4. Add the steps `library` and `inscriptions` after the routes. Plan, import.
5. For each book that a content order names, look that its title page and its page index are there. What is missing goes into one request to `ground-work`: the item, and the pages that are cited.
6. Write `docs/work-orders/books-by-order.md`: a part `## P-…` for each order from P-10 to P-55 with the sources of the harvest that serve it, by `source/…` id, from the section headings of `research-A.md` and `research-B.md`. The content orders read this list first.
7. Write `docs/work-orders/free-verse.md`: each poem or song whose text **and** English translation the harvest holds under a free licence, in a table: poem, language, poet, source of the text, source of the translation, pages. The pairs are in `research-A.md`, “Text and translation pairs”. P-32 works from it.
8. Import again, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A source whose title or address the hard block catches has no record and is not cited.
- Read and cite only, no copy of text or picture: Marshall's Mohenjo-daro volumes and Stein's Gedrosia, all of 1931: no plate and no page is copied before 2029 (decided on 26 December 2026); the manuscripts of the Qasimiyya Library, whose mark is the uploader's; every licence with NC or ND; an Arabic, Persian or Urdu book of 1931 or later.
- A transcription by a third party is a citation only. “CC BY-IGO” without a version is a link only.
- The text of the Qur'an is never typed. The text of the Guru Granth Sahib and of the Risalo is taken only from a source whose licence covers the text itself.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a book has no title page in the harvest and another edition would fit;
- two editions of one text give different words for a passage that a page wants.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py made source ingest/library` | one record for each distinct work of the inputs: the plan's number and this one are the same |
| `grep -c '^## P-' docs/work-orders/books-by-order.md` | 41: one part for each order from P-10 to P-55; a part without a source names the request |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/free-verse.md` | 0 open: each row has a poem, a language, two sources, and last their pages; or the file says in words that there is none |
| `node .engine/bin/museum.ts private:check --on <today>`, before the checks and once more after `main` is merged in | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |

## Hand back

“Hand back, in every order” of this folder's README. Also: sources by licence class; the request to `ground-work`; the number of rows of the verse list by language.
