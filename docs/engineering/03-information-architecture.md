# Naqsh: the information architecture

26 December 2026

This document lists every page type, every address and the navigation of pakistan.islam.museum. It follows from
`01-concept.md` and `05-editorial-frames.md`, and it serves the paths of `02-journeys.md`. Sizes, colours and
typefaces are in `04-design-system.md`. A number that the data fills in is written `<n>`. It states no fact for a
page.

## 1. The tree of addresses

```
/                                     the first page
/place/                               Places: the lands, then the places
/area/<land>/                         a province or territory
/area/<land>/<age>/                   one age in one land, in full
/place/<slug>/                        a city, a town, a village, a site
/place/<slug>/#<age>                  one age at one place: where a seal leads
/age/                                 Ages: the seals in order, with their events
/age/<slug>/                          an age
/person/                              People: persons, peoples and communities
/person/<slug>/                       a person
/group/<slug>/                        a people, a community, an institution
/object/                              Things
/object/<slug>/                       an object
/tongue/                              Tongues: the languages of the land
/tongue/<slug>/                       a language
/verse/                               Verse: poets, poems and couplets; opens later (section 3.1)
/work/<slug>/                         a work; a poem or a couplet is set as verse
/state/<slug>/                        a state or dynasty
/event/<slug>/                        an event
/monument/<slug>/                     a monument or site
/route/<slug>/                        a road or crossing
/topic/<slug>/                        a subject that is not a language
/holder/<slug>/                       a museum, library, archive or collection
/source/<slug>/                       a source
/story/                               the stories
/story/<slug>/                        a story
/<class>/<slug>/<group>/              one group of connected records, in full
/<class>/<slug>/<group>/<n>/          its further pages
/names/                               the names from A to Z: the classes
/names/<class>/                       one class: its letters
/names/<class>/<letter>/              one letter; then /<n>/ for further pages
/names/<class>/kind/<kind>/           one kind; then /<n>/ for further pages
/search/                              the name field and its answers
/map/                                 the map
/between/                             how two records are tied
/about/                               About Naqsh
/about/volunteer/                     Volunteer
/about/donate/                        Donate
/about/method/                        how the pages are written
/about/sources/                       sources and licences
/about/licences/                      the licence of each kind of thing
/about/cite/                          how to cite
/about/data/                          open data
/about/api/                           the open API, and MCP for AI
/about/access/                        accessibility
/about/privacy/                       privacy
/about/colophon/                      who made the museum, and with what
/404.html                             a wrong address
/sitemap.xml  /robots.txt  /llms.txt  /data/index.json    written by the engine
```

A quiet page has no address of its own form. It stands at the address of its record.

### 1.1 One page for each thing

Three structures of this museum stand for a class or a part of one. Each record has one page. An age and a language
stand at an address of the museum's own, and their class address answers with a permanent redirect (301). A province
or territory stands at the address of its class (decision D13). A link inside the museum always uses the final address.

| Class | The museum's structure | Where the page is | What the class address does |
|---|---|---|---|
| `period` | an age | `/age/<slug>/` | `/period/<slug>/` redirects to it |
| `area` | a province or territory | `/area/<slug>/` | it is the page |
| `topic`, kind `language` | a language, or tongue | `/tongue/<slug>/` | `/topic/<slug>/` redirects to it |
| `topic`, other kinds | none | `/topic/<slug>/` | it is the page |
| `work` | none; a verse is a layout | `/work/<slug>/` | it is the page |
| the other classes | none | `/<class>/<slug>/` | it is the page |
| `media` | none | no page | no address |

- A province has two records: the `place` record of the administrative unit and the `area` record that groups the
  records of the land. They share one page. The `area` record owns the address, and the `place` record gives data
  only.
- A land and a city may have the same name. The city then keeps the plain slug, and the land's slug ends in
  `-territory`.
- A bare class address that is no page of its own redirects to the address that `classIndex` gives: `/period/` to
  `/age/`, `/area/` to `/place/`, and every other class to `/names/<class>/`.

### 1.2 The museum's label for each class

| Class word in the address | One | Several |
|---|---|---|
| `period` | age | ages |
| `area` | province or territory | provinces and territories |
| `place` | place | places |
| `person` | person | people |
| `group` | people, community or institution | peoples, communities and institutions |
| `state` | state or dynasty | states and dynasties |
| `event` | event | events |
| `monument` | monument or site | monuments and sites |
| `route` | road or crossing | roads and crossings |
| `object` | thing | things |
| `work` | work; for a poem, verse | works; verse |
| `topic` | subject; for a language, tongue | subjects; tongues |
| `holder` | museum or library | museums and libraries |
| `source` | source | sources |
| `story` | story | stories |

## 2. The page types

| No. | Page type | Address | Family |
|---|---|---|---|
| 1 | The first page | `/` | `home` |
| 2 | Places | `/place/` | `places` |
| 3 | Ages | `/age/` | `ages` |
| 4 | People | `/person/` | `people` |
| 5 | Things | `/object/` | `things` |
| 6 | Tongues | `/tongue/` | `tongues` |
| 7 | Verse | `/verse/` | `verse` |
| 8 | An age | `/age/<slug>/` | `age` |
| 9 | A province or territory | `/area/<land>/` | `land` |
| 10 | An age in a land | `/area/<land>/<age>/` | `land-age` |
| 11 | A place | `/place/<slug>/` | `place` |
| 12 | A language | `/tongue/<slug>/` | `tongue` |
| 13 | A verse | `/work/<slug>/` | `poem` |
| 14 | An object | `/object/<slug>/` | `object` |
| 15 | A record with its margin | `/<class>/<slug>/` | `record` |
| 16 | A holder | `/holder/<slug>/` | `holder` |
| 17 | A source | `/source/<slug>/` | `source` |
| 18 | The stories | `/story/` | `stories` |
| 19 | A story | `/story/<slug>/` | `story` |
| 20 | A quiet page | the address of its record | `quiet` |
| 21 | A group of connected records | `/<class>/<slug>/<group>/` | `group` |
| 22 | The names from A to Z | `/names/…` | `names` |
| 23 | The name field | `/search/` | `find` |
| 24 | The map | `/map/` | `map` |
| 25 | Between two names | `/between/` | `between` |
| 26 | The pages about the museum | `/about/…` | `about`, `volunteer`, `donate` |
| 27 | A wrong address | `/404.html` | `notfound` |

There are 27 page types. Types 7 and 13 wait: they open when the first import shows poems whose texts and translations
are free to use (section 3.1). Until then the museum has 25, and a poem uses type 15.

### 2.0 What every page has

Every page is a text with a margin. These blocks stand on each page, in this order. The subsections below name only
what stands between block 4 and block 8.

1. **The skip link,** "Go to the text".
2. **The header** (section 3.1).
3. **The head line:** where the page stands (section 3.4). The first page has none.
4. **The name:** the kind in small letters, the `h1`, the name line (section 4.1), and the dates.
5. **The text and its margin.** The page's own blocks.
6. **The notes,** when the page has marked words. Each has a number, its word, its text, its source and "Back to the
   word".
7. **The sources,** when the page has statements. Then "How to cite this page", with the fixed address.
8. **The last note:** one to three links onward. Each says in words what stands at the other end.
9. **The footer** (section 3.2).

**Order in the file.** The text comes before the margin. On a wide screen the style sheet puts the margin beside the
text. On a phone each margin block follows the text part that it belongs to.

**A marked word and its note.** The word is `<a href="#note-<n>">`, and the note is `<li id="note-<n>">`. The script
of the museum shows a copy of the note beside its word and takes it away when it closes. It fetches nothing, so it
fills nothing, and it has no states of its own. With scripts the list at the foot is not shown on a screen, because the
notes are closed until the visitor opens them. If the script does not arrive, the list stands there and the link goes to
the note at the foot. A note holds an explanation. It never holds a fact that the text needs in order to be true.

**Notes and sources look different.** A note is reached through a word with a dotted line under it. A source is
reached through a small raised number, which `cites` writes as "Source <n>".

**The head of the page.** `head` writes it. The title pattern is `<page> · Naqsh`, and `/` has the title "Naqsh"
alone. The description is `RecordView.description` for a record. For another page it is one line in the museum's
strings. A page without a card of its own gets the museum's own text card (`/share.jpg`).

**Preview cards.** A record may have a card with a picture (`RecordView.card`) only if it is under no frame and has
none of these flags: `contested`, `human-remains`, `prophet-depiction`, `no-depiction`, `image-withheld`. Every
other page gets the text card.

**Pictures.** `figure` draws every picture, and `thumb` every small one. They hold the rules: no prophet and no
Companion; human remains only behind the notice; a credit and a licence with each picture. No page shows a
photograph of the dead, the wounded or the detained. Miniatures and devotional posters that show a prophet or a
Companion keep their record and their text, and the notice stands in the place of the picture. This museum tells
human remains in words and publishes no picture of them until a reviewer has marked it.

**The Kashmir note.** Each page that touches Jammu and Kashmir carries the margin note "The final status of Jammu
and Kashmir has not been agreed". This holds for the two lands that Pakistan administers there, for every record in
them, and for every map. On a map the note also names the three parts in the frame's words: "the part of Jammu and
Kashmir that Pakistan administers: Azad Jammu and Kashmir, and Gilgit-Baltistan"; "the part that India administers";
"the part that China administers".

**Parts that a script fills.** There are three in the whole museum. Each has `data-fills`.

| `data-fills` | Page | An answer | An empty answer | The service away |
|---|---|---|---|---|
| `names` | `/search/` | section 2.23 | section 2.23 | section 2.23 |
| `map` | `/map/` | section 2.24 | section 2.24 | section 2.24 |
| `between` | `/between/` | section 2.25 | section 2.25 | section 2.25 |

### 2.1 The first page

- **Address:** `/`. **For:** what this land is, in one short text, and every way in.
- **Blocks, in order:**
  1. The `h1` "Naqsh" and a short text about the land, with marked words. It may have one picture.
  2. The field **Type a name** with the button **Look it up**.
  3. Margin: **The seals of the ages,** in order, each with its name. A link to `/age/`.
  4. Margin: **The provinces and territories,** as equals, in the fixed order: Gilgit-Baltistan, Azad Jammu and
     Kashmir, Khyber Pakhtunkhwa, Islamabad, Punjab, Balochistan, Sindh.
  5. Margin: links to the stories, the map and "Between two names".
- **Data:** `store.chapters`, `chapterYears`, `store.areas`, `figure`, `head`.
- **Fields:** the label, years and order of each age; the label and order of each land.
- **Without scripts:** complete. The field is a form that leads to `/search/`.
- **Scripted parts:** none.
- **Title:** "Naqsh". **Description:** the tagline in `museum.json`. **Card:** the text card.
- **The last note:** the first age; one land; one story. The choice is fixed in the museum's own data, not by the
  day.

### 2.2 Places

- **Address:** `/place/`. **For:** choosing a land, then a place.
- **Blocks, in order:**
  1. One short text on how the museum shows the land: as equals, from north to south.
  2. One block for each land, all of one size, in the fixed order: its name, its name in its own tongue, its
     languages, its row of seals, and "<n> places".
  3. The best known places of each land, as rows.
  4. **Monuments and sites** and **Roads and crossings,** the best known, each with a link to its names from A to Z.
  5. Margin: the Kashmir note; links to `/map/` and `/names/place/`.
- **Data:** `store.areas`, `areaView` for each land, `rowOf`, `azView` for the letters.
- **Fields:** `area`, `imp`, `names`, `within`, `kind`.
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "Places · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** the names of the places from A to Z; the map.

### 2.3 Ages

- **Address:** `/age/`. **For:** the ages in order, and what happened in each.
- **Blocks, in order:**
  1. One short text on what a seal is, with a note on the word.
  2. The ages in order of time. Each has its seal, its title, its years and "<n> records".
  3. Under each age, a few dated events and "All events of this age" when there are more.
  4. **States and dynasties,** the best known, with a link to `/names/state/`.
  5. Margin: a note that some ages overlap, and that a record states its own age.
- **Data:** `timelineView` with the class `event`, `chapterYears`, `store.inChapter`.
- **Fields:** `chapter`, `start`, `end`, `imp`.
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "Ages · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** the first age; the latest age.

### 2.4 People

- **Address:** `/person/`. **For:** persons, and the peoples and communities of the land.
- **Blocks, in order:**
  1. One short text, with links to the two parts below.
  2. **Peoples and communities,** from A to Z. No order of rank and no size. A community whose page has not been
     read by a second reader stands without a link, with "Its page is not written yet."
  3. **Persons,** the best known of each age, under the seal of the age.
  4. **Institutions,** as a link to the kinds of the class `group`.
  5. Margin: links to `/names/person/` and `/names/group/`.
- **Data:** `store.byClass`, `rowOf`, `timelineView` with the class `person`, `azView`.
- **Fields:** `kind`, `chapter`, `imp`, `names`, `ty`.
- **Without scripts:** complete. **Scripted parts:** none.
- **Pictures:** `thumb` only. It shows nothing for a person who is never shown.
- **Title:** "People · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** the names of the people from A to Z; one community.

### 2.5 Things

- **Address:** `/object/`. **For:** objects, where they come from and where they are kept.
- **Blocks, in order:**
  1. One short text on where the things of this land are kept.
  2. **Things of each age,** the best known, under the seal of the age.
  3. **Kinds of thing,** each with "<n> things".
  4. **Who keeps them:** the holders, in the country and abroad, each with "<n> things from this land".
  5. **Works** and **Subjects,** as links to their names from A to Z.
  6. Margin: "<n> things are held abroad", and "<n> have no keeper named by the sources".
- **Data:** `store.inChapter`, `rowOf`, `holdings` and `keepersLine` (`site/lib/holdings.ts`), `thumb`.
- **Fields:** `kind`, `chapter`, `held_by`, the place of the holder.
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "Things · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** the names of the things from A to Z; one holder.

### 2.6 Tongues

- **Address:** `/tongue/`. **For:** the languages of the land and the scripts that write them.
- **Blocks, in order:**
  1. One short text on many scripts on one page.
  2. The languages, from A to Z by their English names. Each has its own name in its own script.
  3. **The old scripts:** Kharoshthi, Brahmi, Sharada, Greek. Each leads to its subject page.
  4. **The signs of the Indus cities:** nobody reads them yet. They are shown only as part of an object.
  5. Margin: the lands where each language is spoken.
- **Data:** `store.byClass` for `topic`, by the kinds `language` and `script`; `rowOf`; `name`.
- **Fields:** `kind`, `names` with `lang`, `rel` to places and groups.
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "Tongues · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** one language; Verse, once it is open.

### 2.7 Verse

- **Address:** `/verse/`. **For:** the poems and couplets, and their poets.
- **It exists** only when the first import shows poems whose texts and translations are free to use. Until then the
  address leads nowhere, and no page links to it.
- **Blocks, in order:**
  1. One couplet, set as verse in its own script, with its reading and its translation. It is fixed in the museum's
     data.
  2. **By language:** the works that are set as verse, under each language.
  3. **By poet:** the poets, from A to Z.
  4. Margin: a note on how a verse is set, and on who made a translation.
- **Data:** `store.byClass` for `work`, by the kinds `poem` and `song`; `rowOf`; `name`.
- **Fields:** `kind`, `author_of`, the language, the text, its reading, its translation and their sources.
- **Without scripts:** complete. **Scripted parts:** none.
- **An empty language** is not listed.
- **Title:** "Verse · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** one poem; Tongues.

### 2.8 An age

- **Address:** `/age/<slug>/`. **For:** the text of one age.
- **Blocks, in order:**
  1. The seal at the head, the title of the concept, and the years.
  2. The text, with marked words and source numbers. It may have one lead picture.
  3. **The lands in this age:** each land in the fixed order, with "<n> records" or "nothing recorded yet".
  4. **States, People, Places, Monuments, Things, Events, Works** of this age: the best known, then a link to all.
  5. **Stories of this age,** when there are any.
  6. Margin: the dates and the rulers; notes; tension cards that belong to the age.
- **Data:** `chapterView` with its `record`, `groups`, `areas`, `earlier` and `later`; `figure`; `cites`; `hijri`;
  `tensionView`.
- **Fields:** the `period` record: `label`, years, account, sources; the seal's drawing by slug.
- **Without scripts:** the notes stand at the foot. All else is the same. **Scripted parts:** none.
- **Title:** "<age> · Naqsh". **Description:** the first line of the record. **Card:** a picture is allowed under
  the rule of section 2.0.
- **The last note:** the age before; the age after; one place that has this seal.

### 2.9 A province or territory

- **Address:** `/area/<land>/`. **For:** a land with its languages, its places and its ages.
- **Blocks, in order:**
  1. The name, and "In its own tongue", open.
  2. The text.
  3. **The row of seals.** A seal leads to the part of this page for that age. An empty seal is not a link and says
     "nothing recorded yet".
  4. **The languages of the land.**
  5. **Its divisions and districts,** then its best known towns and villages.
  6. One part for each age with records (`id="<age>"`): the best known records, then "All <n> records of this age
     here", which leads to `/area/<land>/<age>/`.
  7. Margin: dates, facts, the peoples who live there, "On the map".
- **Data:** `areaView` (`record`, `groups`, `chapters`, `units`), `recordView` of the `place` record, `crossingView`
  for each age, `connections`.
- **Fields:** `names`, `geo`, `area`, `within`; `units` of the land in `schema/areas.json`.
- **Without scripts:** complete. **Scripted parts:** none.
- **Azad Jammu and Kashmir, and Gilgit-Baltistan:** the text uses the frame's words, "the part of Jammu and Kashmir
  that Pakistan administers". The margin holds the Kashmir note and a link to the quiet page on Jammu and Kashmir,
  when that page exists.
- **Title:** "<land> · Naqsh". **Description:** from the record. **Card:** a picture is allowed under section 2.0.
- **The last note:** the next land in the fixed order (`after`), and from the last land the first; one place of the
  land.

### 2.10 An age in a land

- **Address:** `/area/<land>/<age>/`. **For:** everything that one land has from one age.
- **It exists** only when the land has records from this age.
- **Blocks, in order:** the seal and the title "<age> in <land>"; one line with "<n> records"; the records by class,
  each class with its rows and a link to its further pages; margin: links to the text of the age and of the land.
- **Data:** `crossingView` and `listView`.
- **Fields:** `area`, `chapter`, `imp`, `kind`, `names`.
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "<age> in <land> · Naqsh". **Description:** a line made from the two names. **Card:** the text card.
- **The last note:** the same land in its next age with records; the same age in the next land with records.

### 2.11 A place

This is the page that most visitors look for.

- **Address:** `/place/<slug>/`. **For:** one city, town, village or site, age by age.
- **Blocks, in order:**
  1. The kind, the name, and "In its own tongue", open.
  2. The text. For a place without an account: one line with its kind, its district and its land.
  3. **The row of seals.** Each age has its seal, its name, and "<n> records" or "nothing recorded yet".
  4. One part for each age that left something here (`id="<age>"`): its monuments, its people, its events.
  5. **Things from here,** also those held abroad. Each row says where the thing is kept.
  6. **Near here:** places and monuments, with the distance in kilometres.
  7. Margin: the older names with their sources; the position; facts; books that print the name; identifiers.
- **Data:** `recordView` with `near` (`nearOf`), `connections`, `figure`, `credit`, `thumb`, `cites`, `hijri`.
- **The row of seals** is counted from the records that are tied to this place itself. `RecordView.through` counts
  the whole land, so the row does not use it.
- **Fields:** `names` (`t`, `lang`, `type`, `tr`, `s`), `geo`, `geop`, `within`, `area`, `kind`, `facts`, `ext`,
  `src`; the `chapter` of each connected record.
- **Without scripts:** complete. **Scripted parts:** none.
- **A place with nothing but a name** keeps every block. All its seals are empty, and "Near here" and its district
  lead on. The text says "This museum has the name and the position of <place>, and no text yet."
- **Title:** "<place>, <district> · Naqsh" where names repeat (`fullTitle`), else "<place> · Naqsh".
  **Description:** `RecordView.description`. **Card:** a picture is allowed under section 2.0.
- **The last note:** the nearest place with an account; the district; the age with the most records here.

### 2.12 A language

- **Address:** `/tongue/<slug>/`. **For:** one language of the land.
- **Blocks, in order:** the name in English and in its own script; the text; **Where it is spoken** (lands and
  places); **How it is written** (each script that a source names, with the subject page of the script); **Its
  poets**; **Its verse**; **Its words for the things of this museum:** a list of names in this language, each with
  the record it names; margin: notes, facts, identifiers.
- **Data:** `recordView` of the `topic` record of the kind `language`; `connections`; `name`; `listView` for the
  words.
- **Fields:** `names`, `rel`, `facts`; and `names[].lang` of all records, for the list of words.
- **Without scripts:** complete. **Scripted parts:** none.
- **An empty list** is left out, with one line at its place: "This museum has no <poets, verse, words> in <language>
  yet."
- **Title:** "<language> · Naqsh". **Description:** from the record. **Card:** a picture is allowed under section
  2.0.
- **The last note:** one poem in the language; the next language from A to Z.

### 2.13 A verse

- **Address:** `/work/<slug>/`, for a work of the kind `poem` or `song` with a text. A work without one uses page
  type 15.
- **For:** a poem or a couplet, read slowly.
- **Blocks, in order:**
  1. The title and the poet.
  2. **The verse,** in its own script, each half-line on its own. It is text, never a picture.
  3. **The reading** in Latin letters, then **the translation,** each with the name of who made it and its source.
  4. The text about the poem.
  5. Margin: notes on marked words of the verse; the edition; the language; the age.
- **Data:** `recordView`, `name`, `cites`, `connections`.
- **Fields:** the text by half-lines, its `lang`, the reading, the translation, the edition, the licence of each.
- **Rights:** a text or a translation that the museum may not copy is not shown. The page then says "The text of
  this poem is not free to copy. It is printed in <edition>."
- **Without scripts:** complete. The notes stand at the foot. **Scripted parts:** none.
- **Title:** "<poem>, <poet> · Naqsh". **Description:** from the record. **Card:** the text card.
- **The last note:** another poem of the poet; the language; the poet.

### 2.14 An object

- **Address:** `/object/<slug>/`. **For:** a thing, where it was made or found, and where it is kept.
- **Blocks, in order:**
  1. The kind, the name, the date, and the line "Kept at <holder>, <city>" with the holder's number (`kept`).
  2. The lead picture with its credit and licence (`figure`), or the notice that stands in its place.
  3. The text.
  4. **Where it comes from:** the place where it was made or found, with a link.
  5. **Where it is kept:** the holder, and **the provenance as the holder states it,** with the source.
  6. Further pictures, then the connected records.
  7. Margin: material, size, identifiers, licence, tension cards.
- **Data:** `recordView` (`kept`, `pictures`, `facts`, `groups`, `ids`, `credits`), `figure`, `credit`, `withheld`.
- **Fields:** `held_by`, `found_at`, `made_in`, `facts`, `img`, `flags`, `ext`, `src`.
- **A picture that cannot be shown:** `figure` and `withheld` give the notice and the way to the holder.
- **An inscription:** its signs are text with a cited reading. For the signs of the Indus cities the page gives no
  reading and says that nobody reads them yet.
- **Without scripts:** complete. A model is a link to its file. **Scripted parts:** none.
- **Title:** "<object> · Naqsh", or `fullTitle` where names repeat. **Description:** `RecordView.description`.
  **Card:** a picture is allowed under section 2.0.
- **The last note:** the place it comes from; another thing of the same age; what else the holder keeps from this
  land.

### 2.15 A record with its margin

- **Address:** `/<class>/<slug>/`. **For:** the record pages that have no layout of their own.
- **Blocks, in order:** the lead picture, if there is one; the text; what differs by class (the table below); the
  connected records in groups, each with "All <n>" when there are more; margin: "In its own tongue", closed; dates;
  facts; notes; tension cards; identifiers; the link to a home museum.

| Class | What stands after the text | What differs in the margin |
|---|---|---|
| `person` | works, places, events | born, died, offices held; no picture of a person never shown |
| `state` | rulers in order, capitals, monuments | the years, the state before and after |
| `event` | the places, the people who took part | the date with the Hijri year; one tension card where dates differ |
| `monument` | who built it, what is near | the position, the kind of building, its age |
| `route` | the stops in order (`stops`) | the lands that it crosses |
| `group` | its places, its people, its language | the name it uses for itself comes first |
| `work` | the author, the copies and where they are kept | the language, the edition |
| `topic` | examples, places, works | the wider subject |

- **Data:** `recordView`, `connections`, `nearOf` for a monument, `figure`, `cites`, `hijri`, `honorific`, `homeOf`.
- **Fields:** `names`, `start`, `end`, `facts`, `rel`, `inb`, `stops`, `geo`, `flags`, `own`, `ext`, `src`.
- **The other classes:** `period` uses page type 8; `area` 9; `place` 11; `object` 14; `holder` 16; `source` 17;
  `story` 19; a `topic` that is a language 12; a verse 13.
- **A record below the floor** has no page. Its address redirects to its row in the names from A to Z.
- **A subject with a home elsewhere** is short: its name, its years and one paragraph on this land. The margin says
  "The full text is at the museum of <name>", and only when that museum is live.
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "<record> · Naqsh", or `fullTitle` where names repeat. **Description:** `RecordView.description`.
  **Card:** a picture is allowed under section 2.0.
- **The last note:** `earlier` and `later` of the record, or its neighbours in the list (`way`); the place that it
  belongs to.

### 2.16 A holder, and what it holds from this land

- **Address:** `/holder/<slug>/`; the full list at `/holder/<slug>/<group>/`. **For:** a museum, a library, an
  archive or a collection, in the country or abroad.
- **Blocks, in order:**
  1. The name, the city and the country.
  2. The text: what this holder is, and how the things came to it, as the holder states it.
  3. **What it holds from this land:** "<n> things", the best known as rows with the holder's own numbers, then "All
     <n> things".
  4. **By age:** the seals, each with "<n> things".
  5. **By find-spot:** the places that the things come from.
  6. Margin: the holder's website, its terms for data and pictures, what was asked back and what was returned, with
     sources.
- **Data:** `recordView`, `connections` (the group of `held_by`), `holdings`, `listView` with `from` set to the
  holder.
- **Fields:** `held_by`, `located_in`, `facts` (`website`), `chapter` and `found_at` of each thing.
- **Words:** excavated, divided in 1947, exported, seized, returned. A word that judges a transfer stands only under
  the label of who uses it.
- **When it holds nothing in this museum's records:** "This museum has no thing from this holder yet."
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "<holder>: what it holds from this land · Naqsh". **Description:** the city and "<n> things". **Card:**
  the text card.
- **The last note:** one thing that it keeps; the place that most of its things come from.

### 2.17 A source

- **Address:** `/source/<slug>/`. **For:** what a source is, what its terms are, and what rests on it.
- **Blocks, in order:** the title in its own language and in English; author, year, edition; its licence and terms;
  **What rests on it:** the records that cite it, best known first, then the full list; margin: identifiers, the way
  to the original, the date of the reading.
- **Data:** `recordView` (`facts`, `ids`, `credits`), `connections`, `listView`.
- **Fields:** `facts` (author, year, volumes), `lic`, `page`, `ext`, `flags`.
- **A title in Arabic letters without an English title** stands in its own script, with "This source has no English
  title yet."
- **Never:** a source whose title or address names a listed organisation. Such a record does not exist.
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "<source> · Naqsh". **Description:** author, year and kind. **Card:** the text card.
- **The last note:** Sources and licences; one record that rests on it.

### 2.18 The stories

- **Address:** `/story/`. **For:** choosing a story.
- **Blocks, in order:** one line; the stories in order of their first age, each with its title, its line and the
  seals of its ages.
- **Data:** `store.stories`, `store.byClass` for `story`, `rowOf`. **Fields:** `title`, `line`, the `period` of each
  part.
- **When there is none yet:** "This museum has no story yet."
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "Stories · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** Ages; Places.

### 2.19 A story

- **Address:** `/story/<slug>/`. **For:** one subject told in parts, across ages or places.
- **Its form:** the bright colours of truck painting stand in one place, the outer frame of this page. They are
  drawn lines, never a photograph of a truck and never behind text.
- **Blocks, in order:** the title and its line; the list of the parts; the opening; each part with its seal, its
  place, its text, its picture and the records it names; who wrote it and on which day; margin: notes to each part.
- **A matter told in more than one way** (`views`) shows each account under its label, all open, with the sentence
  on their order.
- **Data:** `store.stories` (`intro`, `parts`, `views`, `see`), `prose`, `sourceRows`, `figure`.
- **Fields:** `title`, `kind`, `line`, and for each part `period`, `place`, `picture`, `text`, `views`, `see`.
- **A story under a frame of the kinds A, B or C** has the quiet form instead: no bright frame.
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "<story> · Naqsh". **Description:** the line of the story. **Card:** a picture is allowed under section
  2.0.
- **The last note:** the next story in order of time; one place from the story.

### 2.20 A quiet page

- **Address:** the address of its record, for example `/event/<slug>/` or `/topic/<slug>/`.
- **For:** a subject under a frame of `05-editorial-frames.md`.
- **Which pages:** a subject whose record carries the kind A, B or C is quiet: `data-tone="quiet"`, a single thin
  rule, nothing in colour, no seal, no movement. A subject whose record carries the kind D, E, F or G has the same
  blocks in the same order, with the museum's usual frame.
- **It exists only after a second reader has read it** (its line in `content/reviews/pages.json`). The reader is an AI model
  with no part in writing the page, and the page says so. Until then its name stands elsewhere without a link.
- **Blocks, in order:**
  1. The title and one plain line: what, where, when.
  2. **What the sources agree on.** Dated facts and counted figures, each with its source and who counted it. Its
     last paragraph says how the event is remembered.
  3. The sentence "The order of these accounts is fixed and says nothing about their weight."
  4. **The accounts,** in the order of the frame. Each has its label, its text, and its sources directly under it.
     Every account is open and has equal space.
  5. **The tension cards** of the subject. Each reading has a label and a source.
  6. **The words that people use:** each word, and who uses it.
  7. **The way out:** one line to a calmer page. It stands in the place of The last note.
- **The margin.** On a wide screen the core is the text, and the accounts stand in the margin on both sides, in the
  frame's order: down the left side, then down the right side. The sentence stands above them. In the file the order
  is that of the list. On a phone the accounts follow the core.
- **Community pages** (kind D): the accounts begin with the community's own, as the frame says.
- **Status of land** (kind B): the core gives the status as the frame words it. No map draws the Line of Control or
  any other border line (decision E30 of the engine). Every map carries the Kashmir note. The page on Jammu and
  Kashmir tells all three parts, the part that China administers included, and its official positions are those of
  China, India and Pakistan, in that order.
- **The war of 1971** (kind A): the Bengali accounts come after the official positions, the Hindu Bengali account
  among them, and then the Bihari account. Each has its own label and equal space.
- **The title of the page on Sindh** is "Sindh in 711 and 712". Its tension card is "Sindh in 711 and 712: whose story
  is told".
- **Names:** an armed group has no name, no flag and no slogan. The words are "an armed group", "militants", "armed
  Baloch groups" and "the authorities in Kabul", as the frame gives them.
- **Pictures:** a map, a document, a memorial, a building, a published list of names. Nothing else.
- **Data:** `recordView`, `sourceRows` for each account, `tensionView`, `cites`, `hijri`, `name`.
- **Fields:** the core text; for each account its label from `schema/perspectives.json`, its text and its sources;
  the words with their users; the address of the way out; the review file.
- **Without scripts:** the same page. **Scripted parts:** none.
- **Title:** "<subject> · Naqsh", in the museum's own words. **Description:** the plain line. **Card:** always the
  text card.

### 2.21 A group of connected records

- **Address:** `/<class>/<slug>/<group>/`, then `/<n>/`. The group word is the one that `connections` gives.
- **For:** the full list, when a record page shows only the first records of a group.
- **Blocks, in order:** the title "<group> · <record>"; "<n> records"; the rows; the numbered pages.
- **Data:** `connections` (`url`, `list`, `cert`), `listView` with `from`, `thumb`.
- **Fields:** those of a row: `label`, `names`, `kind`, `when`, `where`, `doubt`.
- **A doubt of the source** stands in the row: "in the source: possibly".
- **Without scripts:** complete. **Scripted parts:** none.
- **Title:** "<group>, <record> · Naqsh", and from the second page "page <n>". **Description:** a line made from the
  two names. **Card:** the text card.
- **The last note:** the record; the next group of the record.

### 2.22 The names from A to Z

- **Address:** `/names/`, `/names/<class>/`, `/names/<class>/<letter>/`, `/names/<class>/kind/<kind>/`.
- **For:** finding every record without a script.
- **Blocks, in order:** the title; the letters, each with "<n>"; on `/names/<class>/` the best known and the kinds;
  on a letter the rows and the numbered pages; margin: the other classes.
- **A row** gives the name, its name in its own script, the kind, the years, and what tells it apart: the district
  of a place, the holder and number of a thing.
- **A record below the floor** has a row without a link.
- **Data:** `azView` with `base` `/names/<class>/`, `listView`, `rowOf`. `classIndex` of `site/museum.ts` names
  these addresses for every class that has records, except `period` (`/age/`), `area` (`/place/`) and `story`
  (`/story/`).
- **Fields:** `sort`, `label`, `names`, `kind`, `imp`, `within`.
- **Without scripts:** complete; this page is what the scripted parts fall back on. **Scripted parts:** none.
- **An empty class:** "This museum has no <class> yet."
- **Title:** "<class> from A to Z · Naqsh"; for a letter "<class>: <letter> · Naqsh". **Description:** a line in the
  strings. **Card:** the text card.
- **The last note:** the next letter; the landing page of the class.

### 2.23 The name field

- **Address:** `/search/`. The address is the engine's. The page itself says **Type a name**.
- **For:** finding a record by a name in any spelling or script, or a text by its words.
- **Blocks, in order:** the field and the button **Look it up**; the answers (`data-fills="names"`, `role="status"`
  for the line that counts them); **The names from A to Z,** as links to each class.
- **A row of an answer:** the name, its own script, the kind, the years, the district or the holder. The typed
  letters are not coloured only: they are also underlined.
- **Data:** the names index of the engine (`search-keys.js`, `search-text.js`); `rowOf` for the form of a row.
- **Fields:** `label`, `names`, `kind`, `within`, `imp`.
- **The states of `names`:**

| State | The exact words |
|---|---|
| An answer | "<n> names for “<typed>”" and, for one, "1 name for “<typed>”" |
| Similar only | "No name is written “<typed>”. These names are written in a similar way." |
| An empty answer | "No name “<typed>” in this museum yet. Try another spelling or another script." |
| The service away | "The names did not load. The names from A to Z below hold every record." |

- The empty answer and the service away each show the link "Places from A to Z" first, then the other classes.
- **Before a visitor types** the part is empty and takes no space.
- **Without scripts:** the page says "The answers need a script, and it is off in this browser. The names from A to
  Z below hold every record."
- **Spellings that count as one.** This list is the content of `schema/search.json`:
  - Arabic letters with and without vowel marks; the forms of hamza and alif; ta marbuta and ha; alif maqsura and ya;
  - the Urdu and Persian forms of kaf and ya beside the Arabic ones, and the Urdu forms of ha;
  - the extra letters of Sindhi, Pashto and Balochi beside the plain letters that other writers use for them;
  - Latin letters with and without dots and macrons (ṛ, ṇ, ś, ṣ, ṭ, ḍ, ā), and the common English spellings of one
    sound, such as "q" and "k", "w" and "v", "ee" and "i", "oo" and "u".

  The list grows from the names in the data. The thin slice proves it with a list of questions, each with the record
  that must answer it.
- **Title:** "Type a name · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** Places; the map.

### 2.24 The map

- **Address:** `/map/`, and `/map/#<class>/<slug>` for one record. **For:** where the places and monuments are.
- **Blocks, in order:**
  1. One line, and the Kashmir note, before the drawing.
  2. A link "Go past the map to the list".
  3. Choices as plain links: by age, by land, by kind (`#age=<slug>`, `#land=<slug>`, `#kind=<kind>`).
  4. The map (`data-fills="map"`), in a frame of fixed height.
  5. **The list behind the map:** the lands in their fixed order, each with its best known places and a link to all.
- **Data:** `store.byClass` for `place` and `monument` with `geo`; `areaView`; `rowOf`.
- **The moving map** is the engine's part of order E-15: `site/kit/atlas.ts` prints its element, and
  `site/scripts/atlas.js` fills it, with the colours of `site/map-styles.json` (`04-design-system.md`, section 12).
  The still map and the lists stand first, and the page is complete with them. The script lays the moving map over the
  still one only when the tiles, the index and the points are there. Nothing is asked of another host.
- **Its files.** The index is `/map/index.json`: `{ "frame", "tiles": { "light", "dark" }, "first", "files": [{
  "file", "box", "group" }], "groups", "notes", "credits" }`. A point is `[lat, lon, id, name, group, step 1 to 3,
  rank 0 to 99, name in its own script or null, its language or null]`. The order of the map says how the points are
  cut into files. No file is above 100 KB. The files hold only records with a sure position, and none that `no_points`
  of `ingest/maps.json` names.
- **Its address** is `#<zoom>/<lat>/<lon>`. A function of the museum reads its own form, `#<class>/<slug>`. The row of
  the record in the list behind the map has that id, so the link holds without scripts. A record without a row there
  links to `/map/`. Nothing of the address reaches a server.
- **Lines and credit.** The picture of the land holds no border. Overlays are off at first, each with its source and
  date. The museum's sentence on borders and the full credit stand under the map and are always visible.
- **Fields:** `geo`, `geop`, `flags` (`rough-position`, `doubtful-position`), `area`, `chapter`.
- **How it is drawn:** the whole country fits the first view. No land is a centre: every land has the same line and
  the same ground. No map draws the Line of Control or any other border line (decision E30 of the engine). On the
  still map a rough position has an open mark. The moving map holds only sure positions. A doubtful one is on neither,
  and the list names it.
- **The states of `map`:**

| State | The exact words |
|---|---|
| An answer | "<n> places and monuments are drawn here." |
| An empty answer | "No place in this choice has a known position. The list below names them." |
| The service away | "The map did not load. The list below holds the same places." |

- **Without scripts:** the still map stands in the frame of the map. The page says "The map needs a script. The list
  below holds the same places."
- **Title:** "Map · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** Places; the names of the places from A to Z.

### 2.25 Between two names

- **Address:** `/between/`, and `/between/?from=<class>/<slug>&to=<class>/<slug>`. **For:** how two records are
  tied.
- **Blocks, in order:** one line that says what a tie is; two fields, "First name" and "Second name", and the button
  **Show the ties**; the answer (`data-fills="between"`); a few pairs that the museum has chosen, with their ties
  written out in the page; margin: "This page reaches <n> of the <m> records of the museum."
- **An answer** is a list, read from top to bottom: a record, the tie in words, the next record. Each record is a
  link. It has no pictures.
- **Data:** the graph service's question for the shortest paths, which has at most six steps; the names index for
  the two fields; `derived/graph-plan.json` for the two figures.
- **Fields:** `id`, `label`, `kind`, and the words of each predicate.
- **The states of `between`:**

| State | The exact words |
|---|---|
| An answer | "<first> and <second> are tied in <n> steps." |
| An empty answer | "These two are not tied in this museum's records." |
| The service away | "The connections service is resting. Everything on this page is complete without it." |

- The empty answer adds "Each has its own page:" and the two links.
- **What is sent:** the two chosen records go to the museum's graph service. The page says so under the fields.
- **Without scripts:** the two fields are absent. The page says "Asking for two names needs a script. Below are ties
  that are written out, and every record page lists its own."
- **Title:** "Between two names · Naqsh". **Description:** a line in the strings. **Card:** the text card.
- **The last note:** People; Ages.

### 2.26 The pages about the museum

All have the page family `about` (Volunteer and Donate have their own, so that the browser check looks at each), the text card, the title "<page> · Naqsh", a description from the strings, no
scripted part, and the same form without scripts. Their figures are in section 6.

| Page | Address | Its blocks, in order |
|---|---|---|
| About Naqsh | `/about/` | the emblem; what naqsh means; the text and the margin; the address for letters; the ways to help; what the museum holds; its pages |
| Volunteer | `/about/volunteer/` | what a visitor can send; every note needs its source; what the museum lacks today |
| Donate | `/about/donate/` | who receives the money; what a gift does not buy; the payment; the seven ways to give |
| How the pages are written | `/about/method/` | who built it, records, sources, labels, order, second reader, names, corrections |
| Sources and licences | `/about/sources/` | the collections of data, each with its licence; the kinds of source |
| Licences | `/about/licences/` | texts, data, pictures, typefaces, each with its licence |
| How to cite | `/about/cite/` | the form of a citation; a page, a note, a thing; an example from Lahore |
| Open data | `/about/data/` | the files, their terms and credits; the repository |
| Open API | `/about/api/` | the records as JSON, the MCP server for AI, the questions to the graph, the terms. The engine writes the words (`site/kit/api-page.ts`), so this page has no file in `content/en/pages/`; each part keeps the id of its heading, because the footer leads to `#mcp` |
| Accessibility | `/about/access/` | what works; what is known not to work; how to report a fault |
| Privacy | `/about/privacy/` | no cookies, no account; what the host adds; what `/between/` sends; letters; the links to the shop and the ways to give |
| Colophon | `/about/colophon/` | who made the museum, its typefaces, its engine, the source of its idea |

- **Data:** `store.byClass` for `source`, `dataTermsLine`, `textLicence`, `licenceName`, `holdings`, `family`,
  `repositoryUrl`, `/data/index.json`.
- **Fields:** `kind`, `lic` and `page` of each source.
- **The address for letters** is `pakistan@islam.museum`: for questions, comments, concerns, outreach and
  volunteering. On About, Volunteer and Donate it stands in the outer margin, beside the text, and the list of the
  pages stands in the inner margin. Privacy, "How the pages are written" and Accessibility name it too.
- **The volunteer page** reads what is missing from the records: the records of each province or territory in the fixed
  order, the pages with no name in their own script, the tongues with no page, and the pictures. A part goes when its
  gap is closed. The note on Jammu and Kashmir stands in its margin, because the list names its lands.
- **The donate page** has the seven ways that islam.museum lists at `https://islam.museum/en/support/`, from
  `site/templates/give.ts`. It says that the money serves the whole family.
- **The method page** is the page on how this museum was made. It begins: "AI agents built this museum under the
  direction of the founder of islam.museum." It also says that the second reader of a page is an AI model. The
  colophon repeats the first sentence.
- **The method page** holds the public sentence about names of armed groups, word for word as
  `05-editorial-frames.md`, section 4, number 7, has it: "This museum names an armed group of the modern period only
  if it became a government, an army or a legal party, or signed a published agreement with a state, and no official
  list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom." No
  page has another sentence about it.
- **The method page** also states the sentence about the order of the accounts, the closed list of labels, and what
  a caution flag does.
- **The last note:** the next page of this table, and from the last one the first page of the museum.

### 2.27 A wrong address

- **Address:** `404.html`, served for every address that leads nowhere. **For:** a way on.
- **Blocks, in order:** the title "There is no page at this address"; "The address may be mistyped, or the record
  may have been joined with another."; the field **Type a name**; the header words as a list; the names from A
  to Z.
- **Data:** `head` with `index: false`. **Fields:** none.
- **Without scripts:** complete. **Scripted parts:** none. It does not guess what the visitor wanted.
- **Title:** "There is no page at this address · Naqsh". **Description:** a line in the strings. **Card:** the text
  card.
- **The last note:** the first page.

## 3. Navigation

### 3.1 The header

| Order | Word | Address | What its page gathers |
|---|---|---|---|
| 1 | the emblem and Naqsh (the name), one link | `/` | the first page |
| 2 | Places | `/place/` | `area`, `place`, `monument`, `route` |
| 3 | Ages | `/age/` | `period`, `state`, `event` |
| 4 | People | `/person/` | `person`, `group` |
| 5 | Things | `/object/` | `object`, `holder`, `work`, `topic` |
| 6 | Tongues | `/tongue/` | `topic` of the kinds `language` and `script` |
| 7 | Verse, when it opens | `/verse/` | `work` of the kinds `poem` and `song` |
| 8 | Type a name (field), Look it up (button) | `/search/` | every record |
| 9 | Volunteer, Shop, Donate (the ways to help) | `/about/volunteer/`, `https://shop.islam.museum/`, `/about/donate/` | |

- **The ways to help** stand after the words, at the other end of their line; on a phone they stand under a thin rule.
  The Shop is no page of this museum: the link goes to the shop that all the museums of islam.museum share.
- **When Verse opens.** The header has five words until the first import shows poems whose texts and translations are
  free to use: Places, Ages, People, Things, Tongues. Then Verse becomes the sixth. While it is closed, poems stand
  under Things.
- The word of the current part has `aria-current` and a double line under it.
- **On a phone upright:** the first line has the name and the link "Type a name", which leads to `/search/`. The
  header words stand on the next lines as plain links. There is no menu to open.
- **On a phone on its side:** one line, with "Type a name" as a link. A second line follows if the words need it.
- The header is not fixed to the screen on any device.
- The field is a plain form. It shows no suggestions while the visitor types, so it needs no script.

### 3.2 The footer

| Order | Words | Address |
|---|---|---|
| 1 | About Naqsh | `/about/` |
| 2 | Sources and licences | `/about/sources/` |
| 3 | Open data | `/about/data/` |
| 4 | Open API | `/about/api/`, put in by the engine |
| 5 | MCP for AI | `/about/api/#mcp`, put in by the engine |
| 6 | Volunteer | `/about/volunteer/` |
| 7 | Shop | `https://shop.islam.museum/` |
| 8 | Donate | `/about/donate/` |

The emblem stands above the words. Under the words: the theme switch; the place for a language switch (section 3.6); and the links to islam.museum and
to the sister museums that are live, read with `family()`.

### 3.3 The move words

| Words | Where | What they do |
|---|---|---|
| Open the note | the label of a marked word; the line of a closed note in the margin | opens the note at its word |
| Close the note | in an open note | closes it and returns to the word |
| Back to the word | in the notes at the foot | goes back to the marked word |
| In its own tongue | under the name, or in the margin | a `<details>` with the name in each language |
| the seal and the name of an age | rows of seals, head line | goes to that age at that place, or to the age |
| nothing recorded yet | an empty seal | nothing: it is not a link |
| The last note | the end of every page | one to three links onward |

"Open the note" is the museum's only move word in `design.json`. The others are labels of its structures.

### 3.4 Where the visitor is: the head line

A ruled page carries a line above its frame that says what the page belongs to. This museum has the same: **the head
line**. It stands above the name on every page except the first.

- **Its parts:** the land, the district, the place, then the seal and the name of the age. Only the parts that the
  data gives. Example: "Punjab · Lahore · [seal] The Mughals, and the rulers of Sindh".
- Each part is a link. The page itself is not repeated in it.
- A landing page or a page about the museum has its header word or "About Naqsh" there.
- **Data:** `RecordView.within`, `area`, `chapter`. It is a `<nav>` with the label "Where this page stands".
- On a quiet page the seal is absent, and the name of the age stands in words.

### 3.5 The skip link and the theme switch

- **The skip link** says "Go to the text" and leads to `#main`. It is the first stop of the keyboard and is seen when
  it has the focus.
- **The theme switch** is a button in the footer with three choices: "As the device", "Paper", "Lamp black". It
  works with the engine's `theme.js`, which reads the choice before the first paint. It is stored on the device
  alone. Without scripts it is absent, and the page follows the device.

### 3.6 The language switch, later

The museum is in English only at this time. A place is kept in the footer, after the theme switch. No empty control
is shown. The languages of the records are not a language switch: a name in Sindhi is part of the page.

### 3.7 Links to the sister museums

They stand in two places only: in the footer, and in the margin of a shared subject whose home is a sister. `homeOf`
gives the address, and it gives none for a sister that is not live. Then the line is absent.

## 4. Names and titles

### 4.1 The name line

1. **The `h1`:** the name once, in Latin letters, with its diacritics. A community's page has the name that the
   community uses for itself.
2. **"In its own tongue":** one row for each language: the name, the language, its reading in Latin letters, who
   uses it where the source says so, and its source.
3. **The order of the rows:** first the languages of the land, from A to Z by their English names; then other living
   languages, from A to Z; then the old scripts. The order says nothing about rank.
4. **Older and other forms** (`old`, `variant`, `official`, `romanised`) stand in the margin under "Also written",
   each with its kind and its source.

- It is open on places and lands, and closed on other records.
- `RecordView.forms` gives one form for each language, and `RecordView.names` gives all.
- `name` marks each string with its language and direction, and isolates it.
- A source that gives a name in one script only gets the engine's line about a romanised name.

### 4.2 Faces

- **The reading face, Merriweather, sets every name** in Latin letters, also in the header, the lists and the field.
- **Noto Nastaliq Urdu** sets Urdu and, where a text is given in Nastaliq, Persian and Punjabi (Shahmukhi).
  **Lateef** sets Arabic, Persian and Sindhi, and also Pashto and Balochi.
- Kharoshthi, Brahmi, Sharada, Tibetan and Greek each use the face that `04-design-system.md` names. It names Noto
  Sans Gurmukhi and Noto Sans Devanagari for the other two.
- A Nastaliq line has its own line height, so it is never cut. No name is ever shortened with dots.

### 4.3 Dates

- **BCE and CE** in the common calendar. "CE" is left out where no reader can be in doubt. A date that is a
  convention has "c.".
- **From 622 CE on,** the Hijri year stands beside the date, with "computed" where the museum computed it (`hijri`).
- **A regnal year or a year of another era** stands in the words of the source, with the common year beside it.
- **An age that has not ended** says "to the present". No page says how long ago something was in a way that changes
  with the day of the build. Deep time is written as `chapterYears` gives it.
- No page takes a year from the working table of the concept. The years come from `schema/periods.json`.

### 4.4 Slugs

- A slug is made once from the English name: small letters, no diacritics, hyphens for spaces, letters a to z and
  figures only.
- When two records of a class would share a slug, the second gets the word that tells it apart: for a place its
  district, for a person the usual surname or office, for an object the holder's number.
- A slug never changes. If a record is joined with another, its old address redirects (`aliases`).
- The slug of a framed subject uses the museum's own words, never a word that the frame leaves to others.

## 5. Each screen

| Screen | Page | What changes |
|---|---|---|
| Phone upright, 360 to 430 | first page | one column: text, field, seals, lands |
| | record | a note opens under its paragraph; each margin block follows its text |
| | place | names, text, then the seals as rows with their names |
| Phone on its side, 740 × 360 | first page | text on the left, seals on the right |
| | record | text on the left, the open note on the right |
| | place | text on the left, the seals on the right |
| Phone on its side, 844 × 390 | all three | as at 740 × 360, with a longer line of text |
| Tablet, from 768 | first page | text and one margin |
| | record | text and one margin; a note opens beside its word |
| | place | text, and the seals in the margin |
| Laptop, from 1280 | first page | a margin on both sides: seals on one, lands on the other |
| | record | "In its own tongue" and the facts on the inner side; notes on the outer side |
| | place | names and facts on the inner side; seals and notes on the outer side |
| Large TV, 1920 × 1080 | first page | the laptop form, in larger letters |
| | record | the same; a line keeps its number of letters |
| | place | the same; the seals are larger |
| Projector, 1280 × 720 | first page | the laptop form, with the running text one step larger |
| | record | the laptop form; links keep their underline |
| | place | the laptop form; each seal has its name in words |

- The notes are closed until the visitor opens them, at every width, 2560 px and wider included.
- The sizes of the letters are in `04-design-system.md`. The header takes one or two lines on a phone on its side.
- The width of the text never passes the measure of `design.json`.
- Every control is at least 44 × 44 px on a touch screen.
- Nothing scrolls sideways at any size. A wide table becomes a list of rows on a phone.
- No part is fixed over the text at any size.
- The quiet page follows the same table. Its accounts always keep equal width.

## 6. Figures the museum states about itself

No number is typed. Each stands in an element with `data-claim="<name>"`, and the build reads it from the data. A
figure that would be zero is written as words: "nothing recorded yet".

| Figure | Where | Read from |
|---|---|---|
| "<n> records" of the museum | `/about/` | `store.byClass`, without `media` |
| "<n> records" of an age | `/age/`, `/age/<slug>/` | `store.inChapter`, `ChapterView.total` |
| "<n> records" of an age in a land | `/area/<land>/`, page type 10 | `store.inCrossing`, `CrossingView.total` |
| "<n> places" of a land | `/place/` | `store.inArea`, by class |
| "<n> records" on a seal of a place | `/place/<slug>/` | the records tied to the place, by `chapter` |
| "<n> things" | `/object/` | `holdings(store).objects` |
| "<n> things are held abroad" | `/object/` | `held_by`, and the country of each holder |
| "<n> have no keeper named" | `/object/` | `holdings(store).objects` less `.named` |
| "<n> things" of a holder | `/holder/<slug>/` | `holdings(store).keepers` |
| "<n>" beside a letter or a kind | `/names/…` | `AzView.letters`, `store.byClass` |
| "<n>" of a group | record pages, page type 21 | `Group.list`, `Group.rest` |
| "<n> collections of data" | `/about/sources/` | `store.byClass` for `source`, by kind |
| "<n> of the <m> records" in the graph | `/between/`, `/about/method/` | `derived/graph-plan.json` |
| the size and records of each file | `/about/data/` | `/data/index.json` |

A holder whose country no source states is not counted as abroad. The page says how many such holders there are.

## 7. What waits for the material

| Open choice of the concept | Page types that it changes |
|---|---|
| Which languages get a page at the start, and which scripts each needs | 6, 12, and the names on all record pages |
| The exact ages and their names | 3, 8, 10, and every row of seals |
| Whether districts get their own row of seals | 11, for a place that is a district |
| Whether Verse opens as the sixth header word | 7, 13, and the header |
| The faces for Gurmukhi and Devanagari, if none is named | 12, and the names on all record pages |
| The thin slice has no harvested picture | 1, 8, 11, 14, 15: each must be complete without a picture |

Until the third choice is made, a district page shows no row of seals and lists its towns and villages.

## 8. Choices made in this document

**Choices that the concept did not make**

1. The field says "Type a name", with the button "Look it up". The concept's own label is used by two sisters, and
   the brief's later rules ask for another.
2. The lists stand under `/names/`, and the graph page is `/between/`, "Between two names".
3. The landing pages use the address of their main class. Verse has `/verse/`, because `/work/` holds more than
   verse.
4. The way on at the end of each page is "The last note". It keeps to the idea of a commentary and adds no new
   movement.
5. The trail is "the head line", the line above the frame of a ruled page.
6. A seal of a place leads to a part of the same page. Only a land has a further page for each age, because its
   lists are long.
7. A province's `place` and `area` records share one page, and a land with a city's name has a slug ending in
   `-territory`.
8. States and events stand under Ages; monuments and roads under Places; holders, works and subjects under Things.
9. "In its own tongue" is open on places and lands and closed elsewhere. Its languages stand from A to Z.
10. A frame of the kinds A, B or C makes a page quiet. The kinds D, E, F and G keep the order of blocks and the
    usual frame.
11. How an event is remembered stands at the end of the agreed core, so that the fixed order of a quiet page holds.
12. The stories are reached from the first page and from the ages, because the header words are fixed.
13. The header field gives no suggestions, so only three parts of the museum are filled by a script.
14. The themes are called "Paper" and "Lamp black", after the concept's colours.
15. "Sources and licences" in the footer leads to `/about/sources/`. `/about/licences/` stays a page, because the
    graph service links to it.

**Where the inputs differ, and the side taken**

1. The method puts community accounts in alphabetical order; the frames sometimes give another order. The frames are
   followed, as the brief's later rules say.
2. The concept sets the accounts in the margin; the brief fixes one order of blocks. Both hold: the order is that of
   the file, and the margin is only where a wide screen shows them.
3. The registry's words for a link to a home museum are barred by the brief. The museum says "The full text is at
   the museum of <name>".
4. The concept's last age runs to the day of reading. The page says "to the present", as `chapterYears` does.
5. `04-design-system.md` puts the notes under their paragraphs when there are no scripts; the concept puts them at
   the foot of the page, numbered. The concept is followed.
6. `design.json` gives a margin from 768 px; `04-design-system.md` gives one also on a phone on its side. The second
   is followed, because that document says that it corrects the file.

**Known gaps of the engine**

1. Redirects from a class address to the museum's own address (`standsFor`) are being added. This museum also needs
   one for a single kind of a class, `topic` of the kind `language`.
2. `tensionView`, `schema/perspectives.json` and the check `reviewed` come in a later set.
3. A year that falls in two ages goes to the shorter one, so a record states its age itself.
4. `cardOf` still gives a `contested` record a card with a picture. It is being repaired.
5. The kit has no form for a marked word and its note. The museum needs one, with the notes of a page as data beside
   its text.
6. `RecordView.through` counts the land and not the place, so the museum counts the row of seals itself.
7. The kit has no field for a verse by half-lines with its reading and translation.
