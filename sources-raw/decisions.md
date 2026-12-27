# Pakistan: decisions of the ground work (26 December 2026)

Made by Claude Code under the rules of `country-museums/SOURCE-RULES.md` and the founder's earlier decisions. The founder can change any of them.

1. **"Mughal" is not a place.** A museum record that says only "Mughal", with no place (about 253 at the Walters), stays in the harvest as a record. It is not filed under Pakistan until a source names a place in today's Pakistan. The same holds for shawls and paintings that say only "Kashmir", and for "Gandhara" without a country: say "Gandhara" and leave the country open.
2. **V&A: link only.** Its API host has no rules, but its collections site names ClaudeBot, and its terms are non-commercial.
3. **Works under NC or ND: read and cite, never copied out or shown.**
4. **HDX: through its published API only.** Its `robots.txt` answered with a check for robots on this day. If the API or a file does so, the download stops.
5. **Wellcome: records, no pictures.** Its website names ClaudeBot. Photographs of patients (the Karachi plague of 1897) are not shown in any case.
6. **Princeton's API: held,** because its documentation states no terms.
7. **People tied to a listed organisation** are left out of the checklists by `private/hard-block-ids.json`. The raw Wikidata files still hold their items; the importer must leave them out.
8. **The empires centred elsewhere** (Mughal, Delhi, Ghurid) were not pulled in whole. They stand in the state list; their people and places are here when Wikidata ties them to today's Pakistan.
9. **Outlines of Kashmir** are each one source's drawing, shown with the source and its date.
10. **Marshall's Mohenjo-daro volumes (1931)** may be used as public domain in the United States from 1 January 2027. In countries that count 70 years from the author's death the term runs to the end of 2028: do not put scans of whole plates on the site before that without asking.
11. **The Qasimiyya manuscripts of Sindh** (`texts/manuscripts/qasimiyya/`): read and cite only. The public domain mark is the uploader's own claim. The page with notes in its margins waits for the library's word or another scan.

Added on 27 December 2026:

12. **The safety reading is done.** All 57 rows with a hit in the opening of their article were read. They are victims, opponents, officials, politicians and events with neutral titles, so all stay. The account of such a row names no listed organisation: it says "an armed group" and gives the source.
13. **Minneapolis: 37 pictures are missing.** The picture server had no address on 26 and 27 December. The records are here.
14. **Three books were added from the leads:** Dames 1907 (vol. I), Raverty 1862, Nicholson's *Kashf al-Mahjub* 1911. The *Chachnamah* of 1900 and Raverty's *Tabakat-i-Nasiri* (vol. 1) were already on the list.
15. **One record is held back from Git:** the Rijksmuseum's photograph RP-F-2001-7-1122E-23, a portrait of two men. The name of their clan stops the safety check, although it is harmless. Only the founder adds an exception to that check. The record is on the drive.

## Events that the first lists missed (27 December 2026)

- **Found:** the script knew only some kinds of event. The Achaemenid conquest of the Indus Valley, the conquests of Multan and Brahmanabad, the coups, the referendums, the floods and the earthquakes were left out, although most entries had been downloaded. `scripts/event_gaps.py` shows what a list leaves out.
- **Repaired:** more kinds in `must_not_miss.py`, and Pakistan's own in `event_types` of `countries/pakistan.json`. 4 topics that were named but never downloaded as entries were fetched.
- **Left out by hand (`drop`):** a worldwide protest of 2012, the Treaty of Allahabad, a flood in Bihar, and wars in Rajasthan, the Hill States and western India. East Pakistan stays, as history up to 1971.
- **Safety check:** the screen of names was widened. Four more texts were flagged and read: three attacks with neutral titles stay, the worldwide protest is one of the entries left out.

## Laws and agreements (added on 27 December 2026)

- **From where:** the PA-X database (University of Edinburgh), the Constitute Project, and Wikisource in English.
- **Rights:** the first two are read and cited only. Wikisource's copy is CC BY-SA 4.0; the text itself follows its own page.
- **The Durand Line and Kashmir** are contested: give each side's view with its source, and mark a border as one source's line.
- **The laws of 1979 and 1984** are shown as texts of their time, with the views for and against, each labelled. The museum gives no verdict.
- **Agreements name the parties of the wars.** Some parties are organisations that the museum never names. The files stay on the drive; screen every sentence that is taken from them.
