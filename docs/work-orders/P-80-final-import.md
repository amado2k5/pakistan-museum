# P-80 · The final import

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-09; P-65; `HARVEST-STATUS.md` gives Pakistan as FINAL. Its last step, `check:launch`, needs the orders that fill the floors: P-02, P-06, P-10 to P-19e, P-20 to P-26, P-30a to P-30d, P-31, P-40 to P-40c, P-50a to P-55, P-61 to P-63 |
| May run beside | P-70 to P-72 wait for it when it starts first; else nothing |
| Model | Sonnet; Opus for the looks and the reader |
| Size | the difference between the count of that day and the counts in the pull requests of P-02 to P-08. On 26 December 2026 the state was GROWING, with 1,493 paths at 23:12 UTC |
| Second reader | yes: the report of removed records, and every new picture that waits or lost a flag |

## Goal

The museum holds what the ground work has gathered in the end, and nothing that a source has withdrawn.

## Read

- “Read the state first”, “Run an import” and “The look at a picture” of this folder's README.
- The orders P-02 to P-09: this order runs them again and changes none of their rules.

## Inputs

- `/Volumes/LaCie/country-museums/HARVEST-STATUS.md`; every manifest; the ledgers in `ingest/ledger/`; the settings files of P-02 to P-08.
- Sources that had no line on 26 December 2026: Pleiades, al-Thurayya, Natural Earth, Copernicus, ESA WorldCover, OpenStreetMap, Wikimedia Commons, Cleveland, Minneapolis, Wellcome, the Rijksmuseum, and the 191 books.
- **Example:** the pull requests of P-02 to P-08: the plan, the numbers and the reports stand there in the form that is wanted here.
- Record classes: all of them.

## Steps

1. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
2. Count the harvest, and put the table beside that of this folder's README: new sources, new paths, withdrawn paths.
3. For each source that is new, look into the order that names it (P-05 holders, P-06 sets, P-08 books) and switch it on in its settings file as that order says. A holder or a source that P-01 left out gets its row first, with the id of `contracts/objects.md`, section 5: `holder/penn-museum` with `source/penn-museum`, `holder/rijksmuseum` with `source/rijksmuseum`.
4. Plan the whole import. Read the list of records that would be removed. A record that has an account, a story stop or a framed page is not removed in silence: find why its source went, then repair or take the text out with it.
5. Import. Picture looks as in P-06, flags and gaps as in P-09, with `flags:lock`. Renew `docs/work-orders/pictures-to-delete.md`, `docs/work-orders/missing.md` and `docs/work-orders/accounts.md`.
6. The accounts that are new in `docs/work-orders/accounts.md`: list them by order. If there are more than 30, the session that leads this folder writes follow-up orders; else write them here.
7. The pages that wait for an own account (their rows in `docs/work-orders/QUESTIONS.md`), and those that say “The museum has found no published text of …”: look whether the source is there now. If it is, the page's order is opened again, with two fresh readers. **The typefaces** that have come: the signs go into the pages of P-31, and `name_languages` of `ingest/places.json` gets `sd` Deva, `ks` Deva, `sa` Deva and `grc` Grek. **A paper of the United Nations** that came by hand since: open the page that names it as missing (“Papers of the United Nations” of this folder's README; P-51 and P-52 first), read the paper to its outcome, write its finding with its number, and take the gap out of the closing part.
8. **The lines of the lands:** `node .engine/bin/museum.ts unit-lines`. For each land and age that has its first record now, write the line as P-65 says; for each that has lost its last one, take the line out; then `node .engine/bin/museum.ts unit-lines --fill`.
9. Second reader, checks, build, `addresses:lock`. An address that was public and is gone gets its row in `former` or `gone` of `schema/former.json`: `node .engine/tools/ingest/former.ts` writes those whose heir it finds.
10. **`check:launch` runs only when all the orders are merged that fill the floors:** the ages P-10 to P-19e, the lands P-20 to P-26, the communities P-30a to P-30d and P-53, the languages P-31, the stories P-40 to P-40c, the framed pages P-50a to P-55, the search P-61, the graph P-62, the first page P-63, and P-65. If one of them is open, run `node .engine/bin/museum.ts check:launch --list` instead, copy its points into the pull request, and compare: none may come from this import. P-71 then runs `check:launch` itself.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The report gives one number for all private lists.
- A picture that must go is named for the founder by file, and deleted by the founder.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than 2% of the records would be removed;
- a withdrawn source is the only one under a framed page;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/P-80-reader.md` | one row for each new picture that waited and each place, state, monument, object or work that was removed; removed persons and events are one number under the table, and no more, and last the answer; 0 open |
| `python3 -I docs/work-orders/proof.py base` | 0 faults |
| `python3 -I docs/work-orders/proof.py pictures` and `python3 -I docs/work-orders/proof.py accounts all` | 0 waiting without a row in `docs/work-orders/QUESTIONS.md`; no record twice |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `python3 -I docs/work-orders/proof.py lines` | 0 faults |
| `node .engine/bin/museum.ts check:launch`, when every order of step 10 is merged; else `check:launch --list` | passes; else the list stands in the pull request, and no point of it comes from this import |

## Hand back

“Hand back, in every order” of this folder's README. Also: the two tables of counts; records added, changed and removed by class.
