# P-09a · Open sources for the framed pages

| | |
|---|---|
| Museum | Naqsh, the museum of Pakistan (`amado2k5/pakistan-museum`) |
| Needs | P-01 |
| May run beside | every other order of group A: it reads the harvest and the web, and changes no record. It shares `ingest/own-manifest.jsonl` and `schema/closed-sites.json` (“Files that several orders write”) |
| Model | Opus |
| Size | 36 pages with 55 needed accounts that are not in hand; at most 20 minutes a page, so 12 hours at the most. Counted from the tables of the orders by `proof.py sources` |
| Second reader | yes: a fresh Sonnet opens every fifth row |

## Goal

Every page under a frame gets its accounts from texts that anyone can open. Whoever writes such a page finds a list that says which text speaks for whom, where it stands and what it says; and what nobody could find is known before the writing begins.

## Read

- “Where an open source is looked for”, “A framed page” (steps 1, 3, 4 and 14), “Whose own account it is”, “A text and its citations”, “Papers of the United Nations” and “Work folders” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, sections 1, 2 and 3.
- The table “Needed and wished, and the document of each label” in P-30a to P-30d and in P-50a, P-50b, P-51, P-52, P-54a, P-54b, P-54c and P-55. Nothing else of these orders is needed.

## Inputs

- The harvest, by its manifests, and `MUSEUM_OWN_RAW` with `ingest/own-manifest.jsonl` of P-01.
- **The count today:** 56 pages, 30 in hand, 26 wait. `python3 -I docs/work-orders/proof.py sources` prints it, with the gaps of each page.
- **Files that this order writes:** `docs/work-orders/accounts-found.md` (new), `docs/work-orders/proof/P-09a-reader.md` (new), files in `MUSEUM_OWN_RAW`, lines in `ingest/own-manifest.jsonl`, rows in `schema/closed-sites.json` for a host that refuses us, one row in `docs/work-orders/QUESTIONS.md`.
- **Not to be touched:** `data/`, `content/`, `schema/perspectives.json`, the harvest, and the orders themselves. No page is written here.
- **Example of a row of the first table,** which P-54c has already and which is not copied:

  ```
  | `topic/the-sufi-shrines` | `Academic consensus` | needed | Rémy Delage, L’espace du pèlerinage comme « territoire circulatoire », Les Cahiers d’Outre-Mer 274 (2016) | https://journals.openedition.org/com/7863 | CC BY-NC-ND 4.0: read and cited, no copy | a scholar, in a journal of geography at Bordeaux | paragraph 17: the pilgrims of Punjab and the wandering faqirs come to Sehwan by two different roads | 2026-12-27 |
  ```

## Steps

1. Branch `wo/P-09a-open-sources` from `main`. Run `python3 -I docs/work-orders/proof.py sources` and keep its line “before”.
2. Write `docs/work-orders/accounts-found.md` with its title, one sentence on what it is, and two tables under the headings `## Found` and `## Searched for and not found`. The heads, letter by letter, because `proof.py` and twelve orders read them:

   ```
   | Page | Label | Needed or wished | Document | Address | Licence | Whose account, and why | What it says on the subject | Day |
   |---|---|---|---|---|---|---|---|---|

   | Page | Label | Needed or wished | Where it was looked for | Day |
   |---|---|---|---|---|
   ```

   - **Page:** the id between backticks, as step 3 prints it. **Label:** one label between backticks, letter by letter as in the order's table; two labels are two rows.
   - **Document:** author, title, year; for an article also its journal and number; for a text that another prints, both.
   - **Address:** the page that was opened, or `local_path` for a file of the harvest or of `own/`.
   - **Licence:** as the page itself prints it. Without a word on it: “no licence printed: read and cited, no copy”.
   - **Whose account, and why:** for an own account “yes” and the page that proves that author or publisher belongs to the community (“Whose own account it is”); for a state the office that speaks; for a scholar the place where they teach or published.
   - **What it says on the subject:** the page or paragraph, then one plain sentence in your own words, 40 words at the most. No quotation, and none of the words that section 2 of the frames leaves to those who use them.
   - **Day:** the day on which you opened it, as `2026-12-27`.
   - No cell holds an upright stroke: the tables would break.
3. **Search, page by page,** in this order of the table and for the accounts of its third column. A clock stands beside you: 20 minutes a page, and then the next one, also when nothing was found. The way and its rules are “Where an open source is looked for”; the last column says where to look besides.

   | Page | Order | Needed, and not in hand | Look also at |
   |---|---|---|---|
   | `group/people-of-gilgit-baltistan` | P-30a | `the people of Gilgit-Baltistan's own account` | newspapers and writers' circles of Gilgit and Skardu, the site of the Legislative Assembly, the magazines of the languages of the region |
   | `group/hazaras` | P-30a | `The Hazara community's own account` | Hazara associations of Quetta and abroad, their newspapers, books by Hazara authors |
   | `group/sheedis` | P-30b | `The Sheedi community's own account` | Sheedi associations of Karachi, Badin and Hyderabad; studies that print what Sheedis say by name |
   | `group/muhajirs` | P-30c | `The Muhajir community's own account`, `Academic consensus` | own: the interviews of the two archives, memoirs, Urdu newspapers of Karachi; for scholars: open journals and theses on Karachi and on migration from India |
   | `group/bengalis-of-pakistan` | P-30c | `The Bengali community's own account` | associations of Bengalis of Karachi; reports on citizenship that print their words by name; Bengali newspapers |
   | `group/parsis-of-pakistan` | P-30d | `Academic consensus` | journals of Zoroastrian and of South Asian studies, theses on Karachi's builders and schools |
   | `group/ismailis-of-pakistan` | P-30d | `Academic consensus` | journals and theses on Hunza, Gojal, Chitral and Karachi; Ethnoscripts 16 (2014), which is open |
   | `event/partition-1947` | P-50a | `The Sindhi community's own account`, `The Muhajir community's own account`, `The Hindu community's own account` | the interviews of the two archives, each read or heard at its own page; open collections of memoirs in Sindhi, Urdu, Hindi and English |
   | `event/the-crossing-of-the-punjab-in-1947` | P-50a | `The Hindu community's own account` | the interviews of the two archives, by the town that was left |
   | `event/the-trial-of-zulfikar-ali-bhutto` | P-50b | `Finding of the Supreme Court of Pakistan`, `Academic consensus` | law journals and theses on the trial and on the opinion of 2024. The court's own site refuses us: the founder is asked for the two texts, and nobody looks for a way round |
   | `event/karachi-1985-to-2016` | P-50b | `Official position of Pakistan`, `The Muhajir community's own account`, `The Sindhi community's own account`, `The Pashtun community's own account` | papers of the National Assembly, of the Senate and of the government of Sindh; studies that print the words of people of Karachi by name; newspapers in Urdu, Sindhi and Pashto. A party or a member who speaks for an armed wing is no source |
   | `event/sindh-in-1983-and-1986` | P-50b | `Academic consensus`, `Official position of Pakistan`, `The Sindhi community's own account` | open journals and theses on Sindh; the government's statements of August and September 1983; Sindhi authors, and the Sindhi Adabi Board |
   | `topic/the-laws-on-blasphemy` | P-50b | `The Christian community's own account`, `The Hindu community's own account` | the bishops' conference and the church councils; the Hindu councils; the debates of the parliament |
   | `topic/the-line-of-control` | P-51 | `Official position of India` | the Ministry of External Affairs and its embassies, the debates of the Lok Sabha |
   | `topic/the-princely-states-1947-to-1949` | P-51 | `Official position of Pakistan`, `The Baloch community's own account` | the debates of the Constituent Assembly for 1948 and 1949, the government's yearbooks; memoirs and statements of the family of Kalat |
   | `topic/the-durand-line` | P-51 | `Academic consensus` | journals of Afghan and Central Asian studies, theses, the open chapters of university presses |
   | `event/the-army-public-school-peshawar` | P-52 | `Finding of the judicial commission on the Army Public School` and a second account | the commission's report in a print that anyone can open; the debates of the parliament of December 2014 and January 2015 |
   | `topic/attacks-on-schools-shrines-and-markets-since-2001` | P-52 | `The Christian community's own account`, `The Hazara community's own account`, `The Twelver Shi'i community's own account` | councils, congregations and families of each community, by name |
   | `topic/balochistan-since-1948` | P-52 | `The Baloch community's own account` | families by name in studies, in the papers of the parliament and in the newspapers of Quetta. Nobody who speaks for an armed group is a source |
   | `monument/hinglaj-mata` | P-54a | `Academic consensus` | journals of the study of religion and of South Asia, theses on Hindu pilgrimage in Sindh and Balochistan |
   | `monument/katas-raj` | P-54a | `As Hindu tradition tells it` | temple trusts and Hindu councils of Pakistan and India; the Mahabharata's passages only when a Hindu text ties them to this place |
   | `monument/shrine-of-baha-ud-din-zakariya` | P-54a | `As Sufi tradition tells it` | books of the Suhrawardi order out of copyright; the keepers of the shrine; the department of endowments of Punjab |
   | `monument/shrine-of-lal-shahbaz-qalandar` | P-54a | `As Sufi tradition tells it` | the keepers of the shrine; collections of the saint's verse out of copyright; the department of endowments of Sindh |
   | `monument/shrine-of-baba-farid` | P-54a | `Academic debate`, `As Sufi tradition tells it` | open journals on the Punjab and its shrines; books of the Chishti order out of copyright, the Jawahir-i Faridi and the Siyar al-Awliya among them |
   | `event/sindh-in-711-and-712` | P-54b | `Academic debate`, `The Sindhi community's own account`, `Official position of Pakistan` | open journals on the Chachnama; the Sindhi Adabi Board; the textbook boards of Sindh and Punjab, by year and page |
   | `person/mahmud-of-ghazni` | P-54b | `The Hindu community's own account` | Hindu authors of the nineteenth and early twentieth centuries out of copyright, on Somnath |
   | `person/aurangzeb` | P-54b | `As Sunni tradition tells it`, `The Hindu community's own account` | Elliot and Dowson, volume VII, at the Internet Archive; Hindu and Maratha authors out of copyright |
   | `person/ranjit-singh` | P-54b | `As Sunni tradition tells it` | the Persian chronicles of Lahore in a print or a translation out of copyright |
   | `topic/shii-and-sunni-in-pakistan` | P-54c | `As Sunni tradition tells it` | the councils of the Sunni schools; founding books at the Internet Archive |
   | `topic/deobandi-barelvi-and-ahl-i-hadith` | P-54c | `As Sunni tradition tells it`, `Academic consensus` | the schools' own sites and presses; founding books out of copyright; open journals on Islam in South Asia |
   | `topic/the-sufi-shrines` | P-54c | `As Sunni tradition tells it` | books on visits to tombs by authors of the Sunni schools, out of copyright |
   | `topic/the-question-on-the-ahmadis` | P-54c | `As Sunni tradition tells it` | the debates of the National Assembly of 1974; statements of the councils of the Sunni schools, without one that calls for harm |
   | `event/the-division-of-the-finds-of-mohenjo-daro-in-1947` | P-55 | `Official position of Pakistan`, `Official position of India` | the National Museum at New Delhi and the Archaeological Survey of India; the debates of both parliaments; the Department of Archaeology and Museums of Pakistan |
   | `object/the-koh-i-noor` | P-55 | `Official position of Pakistan` | the debates of the National Assembly and the Senate, the papers of the British parliament that print the letter of 1976 |
   | `topic/human-remains-from-the-indus-cemeteries` | P-55 | `Official position of Pakistan` | the reports of the Department of Archaeology and Museums, Pakistan Archaeology |
   | `topic/relics-of-the-buddha` | P-55 | `Official position of Pakistan` | the Department of Archaeology and Museums, the Taxila Museum, the statements on loans of relics to other lands |

   **Begin with the leads:** `/Volumes/country-build/work/design/leads/pakistan-chatgpt.md`, `/Volumes/country-build/work/design/leads/pakistan-algeria-gemini.md`. ChatGPT and Gemini named them on 27 December 2026; nobody has opened them. A lead is no source: titles, authors and addresses can be wrong. Each one passes the same test as every other text.

   **Then the rows that already count as in hand,** in every framed order of this folder, files of the harvest included: open each one, and write into `## Found` with page or paragraph what it says on the subject. A document that does not speak of its subject, that nobody can read, or that speaks for somebody else counts as missing from then on, and is looked for like the others. An official position never rests on a text that is silent on the matter. One study alone is no consensus.

4. **A text counts as found** when all four are true. Otherwise go on searching, and name it in the second table with what it lacks.
   - You opened it and stand at the place that speaks on the subject of the page. One sentence on it is too little: an account has 100 words or more.
   - Its holder is the holder of the label: a scholar for the academic account; the state itself or its own news agency, with a day, for an official position; a member or a body of the community for an own account. A text of theirs that a scholar prints word for word counts, and the row names both; what a historian or a newspaper reports of them does not.
   - Anyone can open it, without a login and without paying, and its host lets our programs in.
   - Neither its title nor its address names an organisation of the hard block, and its author did not speak for an armed group.

   Two texts for one account are two rows; more than three are not written down. An academic account never rests on a book in copyright alone: such a book stands after an open text. A wished account gets a row when you meet its text on the way; nobody searches for one.
5. **When the 20 minutes are over and an account is not found,** write its row into the second table: the places by name, in the order in which you went, the words that you searched for and in which languages, and what came nearest. An account that was found has no row there.
6. **Keep what may be kept,** as “Where an open source is looked for” says: a file in `MUSEUM_OWN_RAW` and its line in the manifest, in the shape of the lines of P-01. The name of the file is the slug of the page, a hyphen, and a short word for the text.
7. **The second reader,** a fresh Sonnet that has not seen the search, gets `accounts-found.md` alone and opens the rows 1, 6, 11 and so on of the first table: `python3 -I docs/work-orders/proof.py sources fifth` prints them. For each it writes one row into `docs/work-orders/proof/P-09a-reader.md`: number, page, label, address, what the text says at that place in the reader's own words, and last “right” or what is wrong. It asks four things: does the address open; are author, title, year and licence as printed there; is the text the voice of its holder; does it say what the row says. **One wrong row:** repair it, and the reader opens the four rows after it too. **Three wrong rows or more:** the writer goes through the whole table again, and another fresh reader reads every fifth row, from row 2 on.
8. Run `python3 -I docs/work-orders/proof.py sources` again and write its lines “before” and “after” under the title of `accounts-found.md`. Ask `ground-work` once for what is missing (“Ask the ground work”): one row in `docs/work-orders/QUESTIONS.md` that points to the second table and names no page, because `proof.py` takes a page that is named there as one that waits, and only the order of the page may say that.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nobody writes a sentence of a page here, and nobody decides that a page waits: the order of the page does, after its own look.
- A blocked organisation is never written down, not as an author, not as a place where you looked, and not to say that it is blocked: “a source that the hard block stops” is enough, without its address.
- No statement of the authorities in Kabul since August 2021 is taken as a source.
- A living private person who is no author, no speaker of a body and no speaker who gave their name to an archive or a writer is not named.
- No book is asked for or bought, nobody writes to an author, and no account is made at any site.
- The same text may serve several pages: each page has its own row, with the place that speaks on its own subject.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a text seems right and its author or publisher spoke for an armed group, or you cannot tell;
- two bodies of one community each say that they alone speak for it: write both rows, and ask;
- a state's statement stands only on a host that is closed to us: write the link into the second table, and ask `ground-work` for a print.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py sources` | “no fault”: every needed account that is not in hand by the tables of the orders (55 on 36 pages today) has a row in one of the two tables, and every row has all its cells, a known page, a label of its order, an open host and a day. It prints pages, in hand and waiting, before and after |
| `python3 -I docs/work-orders/proof.py sources fifth` | “no fault”: the reader's table has a row for each fifth row, and each ends with its answer |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check` | both pass; `ingest/reports/private-lists.json` is committed |

## Hand back

“Hand back, in every order” of this folder's README. Also: the lines before and after; the accounts found and not found, by label; the hosts that refused us.
