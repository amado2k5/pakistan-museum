#!/bin/zsh
# Hugging Face and Mendeley datasets of Pakistan, after the small sources. Resume: run it again.
cd /Volumes/LaCie/pakistan-museum-raw || exit 1; export MUSEUM_RAW=$PWD
while pgrep -f "pakistan_small_source[s]" >/dev/null; do sleep 20; done
HARVEST_MANIFEST=huggingface python3 -u scripts/huggingface.py pakistan >> logs/huggingface.log 2>&1
HARVEST_MANIFEST=mendeley python3 -u scripts/mendeley.py pakistan >> logs/mendeley.log 2>&1
