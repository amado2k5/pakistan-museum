# pakistan.islam.museum: start here

This is the ground work for the museum of Pakistan: the sources, the lists and the notes a builder needs. The museum itself is built from the work orders in `docs/work-orders/` of `amado2k5/pakistan-museum`.

**Where things live.** The working folder is `/Volumes/LaCie/pakistan-museum-raw`. Git holds the scripts, the source lists, the check lists, the manifests and these notes. Books, pictures, data and large indexes stay on the drive. Set `MUSEUM_RAW=/Volumes/LaCie/pakistan-museum-raw` before you run a script.

## Read in this order

1. `sources-raw/decisions.md`: what was decided while gathering, the traps, and what may not be shown.
2. `GROUNDWORK.md`: every folder with its source, script, licence and use.
3. `sources-raw/open-museums-pakistan.md`: how museum objects were matched to Pakistan, and what to read before use.
4. `sources-raw/research-A.md` and `research-B.md`: the search for sources, subject by subject.
5. `groundwork-summary.json`: the counts on the disk. Run `python3 scripts/groundwork_summary.py` for fresh ones.
6. `sources-raw/gemini-leads-2026-12-27.md`: leads to check. They are never a source.

## State on 27 December 2026, about 05:00 UTC

**Ready**

- Wikidata: 116,511 items in `index/wikidata/compact.jsonl.gz`.
- Check lists in `index/must-not-miss/`: 79 states and dynasties (28 with rulers, 4,812 ruler rows), 1,475 people, 1,000 places, 348 buildings and sites, 350 events (repaired on 27 December: whole kinds of event were missing; see the end of `sources-raw/decisions.md`), 92 works. 55 rows were left out by the hard block.
- Places: 36,977 in `index/gazetteer/`; 33,411 have coordinates. Only 559 have a name in Arabic script there: take Urdu names from the Wikidata file.
- Objects: 400 pictures of the Met and 58 of Cleveland, checked. Records of the Walters, Penn, Chicago, Minneapolis, the Rijksmuseum, Wellcome and the Smithsonian.
- Open data: 22 Zenodo records, recordings and word lists of Balti, Brahui and Pashto, 26 open articles.
- Land: heights (323 squares) and land cover (40 squares).
- Modern: the Independence Act of 1947, the Indus Waters Treaty of 1960, the International Commission of Jurists on East Pakistan, population, the floods of 2022, the constitutions of 1962 and 1973, the Durand Line and Simla agreements, the Hudood laws of 1979, the ordinance of 1984 on the Ahmadis, 20 resolutions of the Security Council, and the peace agreements of the PA-X database.

**Not ready**

- Books: 189 are on the list. None has arrived.
- Pictures from Wikimedia Commons: 164 sets are on the list. None has arrived.
- Minneapolis: 37 pictures. Its picture server did not answer on 26 and 27 December.
- Text recognition (OCR): not started. It needs the books.
- Other United Nations papers: on the list the founder saves by hand.

## Jobs

Each job can be started again: it skips what its manifest already holds. The queues of all countries lie on the Mac's own disk, in `~/.cache/ground-work-lanes/`, each with a log.

| Job | Queue | Its place |
|---|---|---|
| Books, then their index | `lane.sh books` | after Indonesia |
| Commons pictures, then the picture check | `lane2.sh commons-b` | running |
| Minneapolis pictures | not queued | `HARVEST_MANIFEST=mia python3 -u scripts/mia.py pakistan`, when `iiif.dx.artsmia.org` answers |

One download at a time from archive.org, two Commons jobs and two OCR workers at most on the whole Mac.

## When the jobs have ended

1. Look at the pictures: no dead or wounded, no patients, no human remains.
2. Queue the Urdu, Persian and Sindhi books for OCR.
3. Run `scripts/manifest_index.py pakistan`, `scripts/classify_manifest.py` and `scripts/groundwork_summary.py`.
4. If the check lists were built again, repeat the safety reading before anything becomes public.
