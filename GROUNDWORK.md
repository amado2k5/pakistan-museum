# pakistan.islam.museum: the ground work, folder by folder

Gathered on 26 and 27 December 2026 by Claude Code (Opus 5.6). Every downloaded file has one line in `manifests/harvest_manifest-<harvester>.jsonl` with its source, address, licence, checksum, size and time. `manifests/harvest_manifest.classified.jsonl` holds all lines together, each with a class of licence. `START-HERE.md` says what is still running.

**Scope (founder, 26 December 2026).** Today's Pakistan in every era, from the first farmers and the Indus cities to today. Contested history (1947, 1971, Kashmir, Balochistan) is told with labelled perspectives.

| Folder | What it holds | Made by | Licence | How to use it |
|---|---|---|---|---|
| `index/wikidata/compact.jsonl.gz` | 116,507 items, one line each: names (32,199 in Urdu, 4,196 in Sindhi, 1,589 in Pashto), statements, dates, coordinates | `scripts/run/pakistan_wikidata.sh` | CC0 | The backbone for facts, never for prose. It still holds items the lists leave out |
| `wikidata/` | The full Wikidata files behind it | `scripts/wikidata.py`, `wikidata_extra.py` | CC0 | Read the compact file instead |
| `index/must-not-miss/` | States, rulers, people, places, buildings, events and works | `scripts/must_not_miss.py pakistan` | CC0 | Every row gets a record or a written reason. The order follows fame on Wikipedia: weigh the eras yourself. Rows with `linked_by` are leads |
| `index/gazetteer/` | 36,977 places | `scripts/gazetteer.py pakistan`, `gazetteer_join.py` | CC0 (Wikidata), ODbL (OpenStreetMap) | Credit the OpenStreetMap contributors |
| `places/admin-divisions/`, `places/hdx/` | Outlines of provinces, districts and tehsils; settlements, railways, cultural places | `scripts/files.py`, `hdx.py` | One licence for each file, in the manifest | Each outline of Kashmir is one source's drawing: show its source and date |
| `places/pleiades`, `awmc`, `al-thurayya`, `natural-earth`, `periods/periodo` | Ancient, early Islamic and modern map layers; definitions of periods | copied from the Syria folder, checksums kept | CC BY, ODbL, CC BY, public domain, CC0 | Ancient places, routes, eras |
| `places/names/` | The factfile on Pakistan's place names of the British committee on geographical names | `scripts/files.py` | Open Government Licence | Spelling of names |
| `land/` | HydroATLAS rivers and basins; Copernicus heights and ESA land cover (downloading) | `scripts/hdx.py`, `tools/dem_margin.py`, `scripts/big_files.py` | CC BY 4.0; Copernicus licence | Relief and the Indus. Credit DLR and Airbus for the heights |
| `datasets/zenodo/` | 22 records: inscriptions of Taxila and Lahore, Kushan coins, early histories of Sindh, Palula, Pashto | `scripts/zenodo.py pakistan` | CC0 or CC BY, for each record | Cite the record |
| `datasets/huggingface/`, `mendeley/`, `hdx/` | Balti speech, a Brahui corpus, Pashto speech and text, a survey of languages | `scripts/huggingface.py`, `mendeley.py`, `hdx.py` | One licence for each | Name the speakers' project |
| `texts/manuscripts/qasimiyya/` | Three manuscripts of Sindh | `scripts/files.py` | Read and cite only | See the decisions, point 11 |
| `articles/` | 26 open articles; 15 more are links only (`_link_only.json`) | `scripts/article_pdfs.py`, `articles.py` | CC BY or CC BY-SA, read on each page | Cite |
| `modern/` | The Act of 1947, the treaty of 1960, East Pakistan 1971, population, floods of 2022 | `scripts/files.py`, `hdx.py` | Law of 1947: Open Government Licence. The copies of the treaty and the report on 1971: read and cite only. The rest: one licence for each file | Give source and date with each figure |
| `texts/wikisource/` | 60 files: the constitutions of 1962 and 1973, the Durand and Simla agreements, laws of 1979 and 1984, 20 resolutions | `scripts/wikisource.py pakistan` | CC BY-SA 4.0 for the copy; the text as its page says | Check each text against its source before a quotation |
| `modern/treaties/pa-x/`, `modern/law/constitute/` | Peace agreements; the constitution as of 2018 | `scripts/files.py pakistan-docs` | Read and cite only | The agreements name parties of the wars: screen what you take |
| `met-open-access/`, `cleveland-open-access/`, `museums/` | Objects. Pictures were saved for the Met (400) and Cleveland (58) only | the museum scripts, `scripts/run/pakistan-open-museums-*.sh` | CC0 mostly; one licence for each line | Read `sources-raw/open-museums-pakistan.md` first: "Mughal" and "Kashmir" alone do not prove a place in Pakistan |
| `maps/kashmir/` | One map of the disputed area, 2003 | `scripts/files.py` | US government | One view, with its date |
| `scripts-and-languages/` | A typeface for Arabic script and Unicode charts | copied from the Syria folder | OFL; Unicode terms | There is no Nastaliq or Kharosthi face yet |
| `scripts/countries/pakistan-*` | The lists: 189 books, 164 Commons sets, articles, data | written by hand | — | Add to a list, then run its script again |
| `sources-raw/` | Decisions, research, leads | the ground work | — | Read `decisions.md` first |

Not taken, with the reasons: `sources-raw/decisions.md` and `sources-raw/open-museums-pakistan.md`.
