# Naqsh: the concept

26 December 2026. This is the first design document of pakistan.islam.museum. It fixes the idea, the parts and the
rules. The charter of the eight museums is `docs/engineering/07-eight-designs.md` in `amado2k5/museum-engine`; this
museum must stay apart from the other seven and from Egypt and Morocco as that charter says.

The harvest for Pakistan has not started (`/Volumes/LaCie/country-museums/HARVEST-STATUS.md`). This concept is
written from general knowledge and the founder's decisions. It states no fact for a page. Section 11 names the
choices that wait for the material.

## 1. The idea

*Naqsh* means an imprint, a pattern, a mark that stays. This land has made such marks for more than four thousand
years. The cities of the Indus pressed square seals into clay. The printers of Sindh press carved blocks onto cloth,
layer over layer, to make Ajrak. And when printing came to Lahore, books were printed from the stone. Nastaliq was
hard to set in metal type, and most Urdu books were printed by lithography until computer typesetting. So a printed
page could look as a scholar wrote it: **the text in the middle, and the commentary around it.**

**This museum is that page.** Every page has a text and a margin. The text holds what the sources agree on. The margin
holds the notes, the name in each language of the land, the other voices, and the sources. A visitor reads the text
and opens a note where a word asks for one.

## 2. Who comes, and what the first minute gives them

| Visitor | First minute |
|---|---|
| Someone looking for their own city, town or village | Types its name, in any spelling or script. Its page opens with its names in its own languages and the seals of its ages. |
| A child | A short text with one picture. Three words in it are marked; each opens a note that answers "what is that?". |
| A student or a teacher | An age: the text, and in the margin the dates, the rulers and the sources by number. |
| A scholar | An object or a text with its identifiers, its holder, its licence and its edition in the margin. |
| A traveller | A place: what stands there, age by age, and what is near. |
| Families divided by 1947 and 1971, and communities at the edges of the national story | Their place and their own strand, with its label and its own sources, set with equal room. |

## 3. The parts

| Part | Address | What it is |
|---|---|---|
| The first page (home) | `/` | A short text about the land. Around it, in the margin: the seals of the ages, the provinces and territories, and the field "Type a name". |
| An age | `/age/<slug>/` | The text of one age. Its seal stands at the head. |
| A province or territory | `/place/<slug>/` | A land with its languages, its places, and the row of seals of its ages. |
| A place | `/place/<slug>/` | A city, a town, a village, a site. |
| A language | `/tongue/<slug>/` | One language of the land: where it is spoken, how it is written, its poets, its words for the things of this museum. |
| An object | `/object/<slug>/` | The thing, where it was made or found, and where it is kept. |
| A person, a state, a monument, an event, a work, a group | `/<class>/<slug>/` | Record pages, each with its margin. |
| Verse | `/work/<slug>/` | A poem or a couplet set as verse, in its own script, with a cited reading and translation. It opens only when free texts and translations are there. |

Header words: **Places**, **Ages**, **People**, **Things**, **Tongues**, and the search field. A sixth word,
**Verse**, joins them when the first import shows poems whose texts and translations are free to use. Until then the
header has five words. The footer has this museum's own words: "About Naqsh", "Sources and licences", "Open data".

## 4. Time: the seals

Each age has a small square mark, drawn from simple lines, not copied from any object. These are working entries for
the design. The binding list, with years and sources, is set in `schema/periods.json` by work order; no page states a
date from this table.

| Age | Working span |
|---|---|
| The first people | before about 7000 BCE |
| The first farmers | about 7000 to 2600 BCE |
| The Indus cities | about 2600 to 1900 BCE |
| After the cities | about 1900 to 520 BCE |
| Persian provinces, and Alexander | about 520 to 305 BCE |
| Mauryas, Indo-Greeks, Scythians and Parthians | about 305 BCE to 30 CE |
| The Kushans and Gandhara | about 30 to 375 |
| Huns, Shahis, and the kings of Sindh | about 375 to 711 |
| Arab Sindh and Multan | 711 to about 1025 |
| Ghaznavids and Ghurids | about 1000 to 1206 |
| The sultanates | 1206 to 1526 |
| The Mughals, and the rulers of Sindh | 1526 to about 1750 |
| Durranis, Sikhs and the khans of Kalat | about 1750 to 1849 |
| British rule | 1843 to 1947 |
| Pakistan | 1947 to today |

A record carries the seal of its age. A place carries a row of seals: the ages that left something there. A seal with
no record behind it is drawn empty, so a visitor sees at a glance what a place has and what it lacks.

## 5. The land

- The provinces and territories are shown as equals, always in one fixed order from north to south: Gilgit-Baltistan,
  Azad Jammu and Kashmir, Khyber Pakhtunkhwa, Islamabad, Punjab, Balochistan, Sindh. **No part of the country is drawn
  as its centre and no part as its edge.** Then come divisions, districts, towns and villages, read from the data.
- **Kashmir** is told as labelled perspectives: Pakistani, Indian, Kashmiri, academic, and the United Nations
  (founder's decision). The frame in `05-editorial-frames.md` adds the official position of China, which administers a
  part of the land. Maps and names follow that frame, and a note in the margin of every page that touches it says so.
- Neighbouring lands appear where an age reaches over today's border: Kabul and Kandahar, Delhi and Agra, Kashmir
  across the Line of Control, eastern Punjab, Gujarat, the coast of Oman. A subject whose home is a sister museum gets
  the link there.
- **Objects held abroad come home in the margin.** An object stands on the page of its place and its age, and the
  margin says "Kept at <holder>, <city>", with the provenance the holder states.

## 6. Many scripts on one page: in its own tongue

A name is set once in the text, in Latin letters. Its margin note, "In its own tongue", gives it in each language
that uses it, each in its own script: Urdu in Nastaliq, Persian and Arabic, Sindhi in its Arabic letters, Pashto,
Balochi, Punjabi in Shahmukhi and in Gurmukhi, Kashmiri, and the old scripts where a source writes the name in them:
Kharoshthi, Brahmi, Sharada, Greek. The signs of the Indus cities are not read by anyone yet, and the museum says
so; it shows them only as part of an object. Every string is text, marked with its language and direction, and
isolated.

## 7. Shape, colour, type and motion

- **Shape.** Ruled frames inside frames, as the pages of manuscripts and lithographs are ruled. The text stands in the
  inner frame. On a wide screen the margin runs beside it; on a phone a note opens under its word. Seals are square.
  Verse is set as verse, each half-line on its own. No rotated text. Controls have square corners with a double rule.
- **Colour.** Lithograph paper and lamp black. Madder crimson for the rules and the links. Indigo as the second
  colour, as on Ajrak. The bright colours of truck painting appear in one place only: the frame of a story page.
- **Type.** One clear reading face that holds the letters of South Asian names in Latin letters (ṛ, ṇ, ś, ṣ, ṭ, ḍ, ā).
  Nastaliq for Urdu, and for Persian and Punjabi (Shahmukhi) where a text is given in Nastaliq, with enough line
  height that it is never cut. A second Arabic-script face for Arabic, Persian and Sindhi, and for Pashto and Balochi,
  which need letters that Nastaliq faces often lack. The measured choice is in `04-design-system.md`.
- **Motion.** One movement: a note opens beside or under its word. It stops for a visitor who asks for reduced motion.

## 8. The signature interactions, exactly

1. **Open the note.** A marked word is a link to its note. Without scripts the notes stand at the foot of the page,
   numbered, each with a link back to its word. With scripts a note opens in the margin beside its word and closes
   again. A note never holds a fact that the text needs in order to be true.
2. **The row of seals.** On a place, each seal is a link to that age at that place. An empty seal is not a link and
   says "nothing recorded yet".
3. **In its own tongue.** A `<details>` block with the name in each language. The search field has three states:
   results, no result, and search not loaded (a link to the list of places A to Z). They are designed; the thin slice
   tests them.

## 9. The quiet page

Pages on 1947, 1971, Kashmir and Balochistan are quiet pages. The frame is a single thin rule and nothing is in
colour. **The text in the middle holds only dated facts and counted figures, each with its source. Every labelled
perspective stands in the margin, each with equal room, in the order the frame states.** No perspective is in the
middle. Where a listed organisation took part in an event, the page says "an armed group" or "militants" and never
gives a name. The frames are in `05-editorial-frames.md`.

## 10. What this museum never does

No truck painting as wallpaper. No picture of weapons, parades or tests as decoration. No photograph of the dead, the
wounded or the detained, the trains and camps of 1947 included: they are told in words, numbers, memorials and
published names. No picture of a prophet or a Companion: miniatures and devotional posters that show them keep their
record and their text, and the picture is never shown.

## 11. Choices that wait for the material

- Which languages get a page at the start, and which scripts each needs: decided from the gazetteer and the texts.
- The exact ages and their names: fixed from the sources of the first import.
- Whether districts get their own row of seals: decided from the counts.
- Which lines the map can draw, the Line of Control among them, each with its source: decided from the first import.
- Whether **Verse** opens as the sixth header word: decided when the first import shows which poems and translations
  are free to use.
- The faces for Gurmukhi and Devanagari, if the design system names none: chosen by the first work order.
- The slice below has no harvested picture. The harvest requests for it are sent to the ground-work session.

## 12. The thin slice

Lahore under the Mughals: the city, the state, one ruler, one monument and one work, written from islam.museum's own
records where they exist and from single cited pages, without harvested pictures. One text with its margin notes,
the seals of Lahore, names in Urdu, Persian and Arabic, search, the map, the graph, the publisher in plan-only mode
and the Worker in the local runtime.
