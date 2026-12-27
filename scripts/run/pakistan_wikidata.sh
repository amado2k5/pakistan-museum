#!/bin/zsh
# Pakistan's Wikidata backbone, then compact, must-not-miss, the wider pass, compact and must-not-miss again.
cd /Volumes/LaCie/pakistan-museum-raw; export MUSEUM_RAW=$PWD HARVEST_MANIFEST=wikidata
date -u; python3 -u scripts/wikidata.py pakistan && python3 -u scripts/wikidata_compact.py && python3 -u scripts/must_not_miss.py pakistan && \
python3 -u scripts/wikidata_extra.py pakistan && python3 -u scripts/wikidata_compact.py && python3 -u scripts/must_not_miss.py pakistan
date -u; echo chain-done
