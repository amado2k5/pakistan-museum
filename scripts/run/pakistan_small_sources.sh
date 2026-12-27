#!/bin/zsh
# Pakistan's small sources, one after another: HDX (already running), single files, open articles. Resume: run it again.
cd /Volumes/LaCie/pakistan-museum-raw || exit 1; export MUSEUM_RAW=$PWD
while pgrep -f "[h]dx.py pakistan" >/dev/null; do sleep 20; done
HARVEST_MANIFEST=files python3 -u scripts/files.py pakistan >> logs/files.log 2>&1
HARVEST_MANIFEST=articles python3 -u scripts/article_pdfs.py pakistan >> logs/articles.log 2>&1
echo "small sources done $(date -u)" >> logs/files.log
