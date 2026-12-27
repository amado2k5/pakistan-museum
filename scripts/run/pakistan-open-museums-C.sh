#!/bin/bash
# Pakistan museums helper (26 Dec 2026), chain C: Smithsonian Open Access records from its open-data
# bucket (10 units, word sieve then the Pakistan test); no pictures (ids.si.edu is closed). Starts after chain A, so no more than
# two of our jobs run at once.
# Resume (everything saved is skipped): cd /Volumes/LaCie/pakistan-museum-raw && nohup taskpolicy -b scripts/run/pakistan-open-museums-C.sh > /dev/null 2>&1 &
cd /Volumes/LaCie/pakistan-museum-raw || exit 1; export MUSEUM_RAW=$PWD
L=logs/open-museums-chains.log
free() { while pgrep -f "python3.*scripts/$1" > /dev/null; do sleep 60; done; }   # one job on a host: any country's run of the same script ends first
python3 scripts/test_pakistan_match.py >> $L 2>&1 || { echo "C stopped: the matcher test fails $(date -u)" >> $L; exit 1; }
echo "C start $(date -u)" >> $L
while pgrep -f "pakistan-open-museums-A.sh" > /dev/null; do sleep 60; done
free smithsonian.py
HARVEST_MANIFEST=smithsonian python3 -u scripts/smithsonian.py pakistan >> logs/smithsonian.log 2>&1
echo "C done $(date -u)" >> $L
