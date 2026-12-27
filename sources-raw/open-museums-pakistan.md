# Open museums for Pakistan: what was asked, matched and saved

Written 26 December 2026, 17:10 (New York), while the chains were starting. The manifests (`manifests/harvest_manifest-<source>.jsonl`)
and `logs/` hold the later numbers. "Trial" means a run of the real script against the real source into a temporary folder.

## Per source

| Source | Asked | Matched | Saved in this folder at the time of writing | Licence | State |
|---|---|---|---|---|---|
| The Met | 31 searches (783 ids); Egypt's CC0 copy of MetObjects.csv read offline (504,013 rows, 400 public-domain rows pass); union 809 ids | about 400 expected; trial read 26 objects: 8 kept, 11 not public domain, 7 not Pakistan | first 24 files (records and pictures) | CC0 | chain A, running |
| Walters | the CC0 dump, copied from Iraq's folder: 22,193 records, 327 pass the word sieve | about 265 | first 57 records | CC0 | chain B, running; no pictures (host refuses after about 20 files) |
| Penn | Iraq's copy of the CC BY 4.0 CSV; the website is never asked | in the first 40% of the file: 308 kept, 185 made elsewhere, 9 no tie | 0 | CC BY 4.0, data only | chain B, next |
| Art Institute of Chicago | 33 places of origin, "India" among them for its Lahore titles: 431 records | trial: 58 | 0 | CC0 (public-domain works) | chain B; no pictures (picture host answers 403) |
| Cleveland | 27 terms: 266 records | trial: 85 kept (58 with an open picture), 181 withdrawn | 0 | CC0 | chain B |
| Mia | 27 terms: 104 records | trial: 48, 37 of them public domain | 0 | records CC0 as mia.py states (its GitHub page was not found today, so not re-read); pictures only where rights_type is Public Domain | chain B; both picture hosts did not answer today, so records only for now |
| Wellcome | 25 terms: 237 openly licensed images | trial: 121 records | 0 | catalogue data CC0; each picture its own | chain B; records only, see below |
| Rijksmuseum | 27 terms in title and description | not tried: Indonesia's run holds the host | 0 | records CC0 | chain B, last; no pictures (iiif.micr.io closed) |
| Smithsonian | 10 units of the open-data bucket | trial, Freer and Sackler only: 1 of 4,719 | 0 | CC0 | chain C, after chain A; no pictures (ids.si.edu closed) |
| Princeton | nothing | | 0 | not stated | held |

Link only, never asked: V&A, British Museum, Penn's website, Harvard, Yale, Wellcome's website.

## The match

`scripts/countries/pakistan-match.json`; test `scripts/test_pakistan_match.py` (101 matcher cases, 16 screen cases, all pass).
Every chain runs the test first and stops if it fails. Withdrawn records stand with their reason in `withdrawn-not-pakistan.jsonl`
beside each source.

- **place**: a Pakistani place, whatever country the label names ("India, Lahore" counts).
- **culture, region**: Gandhara, Sindh, Baluchistan, Pashtun, Harappan, Mughal, Punjab, Kashmir, British India, North-West India:
  kept when no foreign place is named. "India" beside Gandhara, Sindh or Baluchistan is read as the old label; beside the others it withdraws.
- **depicts, title-culture**: the title only.
- "Pakistan" beside a named Afghan site (Hadda, Bamiyan) is withdrawn.

To read before use:
- **About 253 Walters records say only "Mughal"** and name no place, in the fields or the description. The brief keeps them; most are probably Indian. They have tier `culture` and the term `Mughal` alone.
- "Kashmir" alone (shawls at Chicago and Cleveland) is region tier; many were probably made in Srinagar.
- Chicago gives Gandhara as the place without a country, so an Afghan piece cannot be told apart.

## Screens

In the trials (Met 8, Chicago 58, Cleveland 85, Mia 48, Wellcome 121, Freer and Sackler 1 record kept):

- Hard block: 0 records dropped.
- Pictures withheld for violence or refugees: 2 (Wellcome, prints of the executions at Peshawar).
- Prophets or Companions: 1 (Freer and Sackler), a false hit on Sultan Ibrahim Lodi, since corrected.
- Human-remains flag: 5 (3 Cleveland, 2 Wellcome). Photographs of remains withheld: 0.
- The Walters run started before that correction, so a few of its `image_withheld` marks may be false. It saves no pictures.
- About 60 Wellcome records are photographs of the Karachi plague of 1897, several of patients. No screen covers patients.

Records are saved as the holder gives them, so provenance and ownership sentences are unchanged.

## What waits for a decision

1. **Wellcome's pictures.** The API host has no robots.txt. The website names ClaudeBot. The picture host's own robots.txt allows every agent at one request in 30 seconds, and Syria fetched pictures there. Here `wellcome_images` is false in `pakistan-museums.json`; set it to true and run `wellcome.py pakistan` again to add them.
2. **Princeton.** The API is public and documented, but the documentation states no terms, and artmuseum.princeton.edu refused our script (403). To start: set `princeton_queries` in `pakistan-museums.json`.
3. **Mia's pictures**: run `mia.py pakistan` again when its picture hosts answer.

## Resume

Everything saved is skipped. From `/Volumes/LaCie/pakistan-museum-raw`:

    nohup taskpolicy -b scripts/run/pakistan-open-museums-A.sh > /dev/null 2>&1 &    # Met, then image check
    nohup taskpolicy -b scripts/run/pakistan-open-museums-B.sh > /dev/null 2>&1 &    # Walters, Penn, Chicago, Cleveland, Mia, Wellcome, Rijksmuseum
    nohup taskpolicy -b scripts/run/pakistan-open-museums-C.sh > /dev/null 2>&1 &    # Smithsonian, waits for A

Progress: `logs/open-museums-chains.log`. Each step waits while any country runs the same script. Indonesia's chain B does not
look for ours, so for a short time both may ask Mia, Wellcome or Cleveland, each at its own polite rate.
