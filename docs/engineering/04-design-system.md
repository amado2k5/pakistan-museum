# Naqsh: the design system

26 December 2026. This document fixes how the museum of Pakistan looks and moves: colour, type, shape, motion, and
each screen. It follows `01-concept.md` (the idea) and `03-information-architecture.md` (the pages). The numbers
are also in `site/design.json`, which the build and the checks read; where this document and that file differ, the
file is wrong and is corrected. The engine's charter (`docs/engineering/07-eight-designs.md` in `museum-engine`)
says what the eight museums share and what each must own.

A ruled page with its commentary in the margin: the text in the middle, the voices around it, as manuscripts and
lithographs are set.

## 1. Colour

- Lithograph paper and lamp black (light theme); lamp black with paper-coloured ink (dark theme). The margin of
  the dark theme is lamp black with a cast of madder (`ground2`).
- Madder crimson (`link`) is the colour of the rules and of the links. Indigo (`accent`) is the second colour:
  seals, the focus ring and the mark of the open note.
- The four colours of truck painting (`truck…`) appear in one place: the frame of a story page. They never set
  text.

Both themes are complete. The theme follows the visitor's system setting, and a control in the footer changes it; the
choice is kept on the visitor's device and sent nowhere.

| Token | Light | Dark |
|---|---|---|
| `ground` | `#E4DEC2` | `#1D1B18` |
| `ground2` | `#D9D3B8` | `#2A1E20` |
| `ink` | `#151413` | `#EDE6D0` |
| `ink2` | `#4B4740` | `#B9B29D` |
| `rule` | `#7D7662` | `#7F7866` |
| `link` | `#981B33` | `#F0909F` |
| `visited` | `#6A2A5A` | `#D8A6CC` |
| `accent` | `#2C3B8F` | `#A3B2FF` |
| `onAccent` | `#FFFFFF` | `#161514` |
| `focus` | `#2C3B8F` | `#A3B2FF` |
| `truckRed` | `#C2261C` | `#FF7A6B` |
| `truckGreen` | `#1E7A3C` | `#5FD08A` |
| `truckBlue` | `#1D56B3` | `#7FB0FF` |
| `truckOrange` | `#B85A00` | `#FFC247` |
| `focus_on_accent` | `#E4DEC2` | `#1D1B18` |

### 1.1 Contrast

Every colour is measured on the surface it stands on. Text needs 4.5 to 1 and a control or a mark needs 3 to 1
(WCAG 2.2, level AA). The engine's contrast check reads the surfaces from `site/design.json` and fails for a colour
in a style sheet that no surface lists.

| Theme | Surface | Colour | Value | On | Ratio | Needs |
|---|---|---|---|---|---|---|
| light | ground | ink | `#151413` | `#E4DEC2` | 13.60 | 4.5 |
| light | ground | ink2 | `#4B4740` | `#E4DEC2` | 6.83 | 4.5 |
| light | ground | link | `#981B33` | `#E4DEC2` | 6.11 | 4.5 |
| light | ground | visited | `#6A2A5A` | `#E4DEC2` | 7.42 | 4.5 |
| light | ground | rule | `#7D7662` | `#E4DEC2` | 3.35 | 3 |
| light | ground | focus | `#2C3B8F` | `#E4DEC2` | 7.29 | 3 |
| light | ground | truckRed | `#C2261C` | `#E4DEC2` | 4.33 | 3 |
| light | ground | truckGreen | `#1E7A3C` | `#E4DEC2` | 3.98 | 3 |
| light | ground | truckBlue | `#1D56B3` | `#E4DEC2` | 5.12 | 3 |
| light | ground | truckOrange | `#B85A00` | `#E4DEC2` | 3.45 | 3 |
| light | ground | accent | `#2C3B8F` | `#E4DEC2` | 7.29 | 3 |
| light | ground2 | ink | `#151413` | `#D9D3B8` | 12.23 | 4.5 |
| light | ground2 | ink2 | `#4B4740` | `#D9D3B8` | 6.14 | 4.5 |
| light | ground2 | link | `#981B33` | `#D9D3B8` | 5.50 | 4.5 |
| light | ground2 | visited | `#6A2A5A` | `#D9D3B8` | 6.67 | 4.5 |
| light | ground2 | focus | `#2C3B8F` | `#D9D3B8` | 6.56 | 3 |
| light | accent | onAccent | `#FFFFFF` | `#2C3B8F` | 9.86 | 4.5 |
| light | accent | focus | `#E4DEC2` | `#2C3B8F` | 7.29 | 3 |
| dark | ground | ink | `#EDE6D0` | `#1D1B18` | 13.77 | 4.5 |
| dark | ground | ink2 | `#B9B29D` | `#1D1B18` | 8.11 | 4.5 |
| dark | ground | link | `#F0909F` | `#1D1B18` | 7.52 | 4.5 |
| dark | ground | visited | `#D8A6CC` | `#1D1B18` | 8.38 | 4.5 |
| dark | ground | rule | `#7F7866` | `#1D1B18` | 3.91 | 3 |
| dark | ground | focus | `#A3B2FF` | `#1D1B18` | 8.48 | 3 |
| dark | ground | truckRed | `#FF7A6B` | `#1D1B18` | 6.75 | 3 |
| dark | ground | truckGreen | `#5FD08A` | `#1D1B18` | 8.90 | 3 |
| dark | ground | truckBlue | `#7FB0FF` | `#1D1B18` | 7.82 | 3 |
| dark | ground | truckOrange | `#FFC247` | `#1D1B18` | 10.69 | 3 |
| dark | ground | accent | `#A3B2FF` | `#1D1B18` | 8.48 | 3 |
| dark | ground2 | ink | `#EDE6D0` | `#2A1E20` | 12.90 | 4.5 |
| dark | ground2 | ink2 | `#B9B29D` | `#2A1E20` | 7.60 | 4.5 |
| dark | ground2 | link | `#F0909F` | `#2A1E20` | 7.05 | 4.5 |
| dark | ground2 | visited | `#D8A6CC` | `#2A1E20` | 7.85 | 4.5 |
| dark | ground2 | focus | `#A3B2FF` | `#2A1E20` | 7.95 | 3 |
| dark | accent | onAccent | `#161514` | `#A3B2FF` | 9.01 | 4.5 |
| dark | accent | focus | `#1D1B18` | `#A3B2FF` | 8.48 | 3 |

## 2. Type

| Role | Face | Use |
|---|---|---|
| Reading | Merriweather | All running text, and every name of a person, a place or a thing, wherever it stands |
| Interface | Merriweather | The same face: the museum's own words, labels and figures, one step smaller |
| Arabic script | Noto Nastaliq Urdu; Lateef | As the table of scripts says |

All faces are under the SIL Open Font License. The measured coverage is in the engine's
`docs/engineering/notes/font-lab.md`. Font files are files of this repository, split by Unicode range and cut to the
characters that the records use. No page fetches a font from another host.

| Step | Size at 17 px base | Use |
|---|---|---|
| -1 | 14 px | notes, captions, the colophon or foot |
| 0 | 17 px | running text |
| 1 | 20.5 px | lead sentence, headings inside a block |
| 2 | 24.5 px | heading of a block |
| 3 | 29.5 px | heading of a page on a phone |
| 4 | 35.5 px | heading of a page |
| 5 | 42.5 px | the name of the museum on the home page |

- Scale 1.2. Line height 1.65 for running text, 1.2 for headings. Measure 60 characters at most.
- Interface text is 14 px at the least. Headings have weight 700; running text 400.
- Sizes are set in `rem`, so a visitor's own text size is kept. Text can be enlarged to 200 % without loss, and the
  page reflows at 320 px width without sideways scrolling.
- Figures in tables and counts have equal width (`font-variant-numeric: tabular-nums`).
- Nastaliq is set 1.25 times the size of the Latin text beside it, with line height 2.2, and its block never has
  `overflow: hidden`, so that no stroke is cut.
- A string in another script is one element with `lang` and `dir`. Inside a line of another direction it is
  isolated (`<bdi>` or `dir` on its own element). Arabic text in parentheses inside a Latin line is wrapped in the
  isolates U+2066 and U+2069 by the engine, so that the parentheses do not turn.
- The first screen preloads two font files at most: the reading face in weight 400 and its italic, each for the
  basic Latin range. Every other range loads when a page uses it, with `font-display: swap` and a fallback of
  matched width so that lines do not jump.

### 2.1 Scripts

| Script or language | Face |
|---|---|
| Urdu | Noto Nastaliq Urdu, line height 2.2 |
| Persian, and Punjabi in Shahmukhi, where a text is given in Nastaliq | Noto Nastaliq Urdu, line height 2.2 |
| Arabic, Persian, Sindhi, Pashto and Balochi | Lateef |
| Punjabi in Gurmukhi | Noto Sans Gurmukhi |
| Devanagari, where a source gives a name or a text in it | Noto Sans Devanagari |
| Kashmiri | Noto Nastaliq Urdu if `check fonts` passes it; otherwise Lateef |
| Kharoshthi | Noto Sans Kharoshthi |
| Brahmi | Noto Sans Brahmi |
| Sharada | Noto Sans Sharada |
| Greek | Merriweather if `check fonts` passes it; otherwise Noto Serif |
| Names of South Asia in Latin letters | Merriweather |

These faces are chosen from measured coverage of their character maps; joining and shaping are tested in the thin
slice's browser check. That check uses a real name from the records for each script, and the check `fonts` then
holds the face for every built page. A script that Unicode does not hold is shown as a picture of the object, with
its reading as text. Search finds a name with and without its marks; the folds for this museum are in
`schema/search.json`.

### 2.2 Large screens

Running text (step 0) grows with the width of the screen, and every other size grows with it. The numbers are
`type.steps` in `site/design.json`.

| Step | Up to 1599 px | From 1600 px | From 1920 px | From 2560 px | From 3840 px |
|---|---|---|---|---|---|
| -1 | 14 px | 15 px | 16 px | 21.5 px | 31 px |
| 0 | 17 px | 18 px | 19 px | 26 px | 37 px |
| 1 | 20.5 px | 21.5 px | 23 px | 31 px | 44.5 px |
| 2 | 24.5 px | 26 px | 27.5 px | 37.5 px | 53.5 px |
| 3 | 29.5 px | 31 px | 33 px | 45 px | 64 px |
| 4 | 35.5 px | 37.5 px | 39.5 px | 54 px | 76.5 px |
| 5 | 42.5 px | 45 px | 47.5 px | 64.5 px | 92 px |
| interface, at the least | 14 px | 15 px | 15.5 px | 21.5 px | 30.5 px |

- A projector that shows 1280 × 720 gets the same layout as a laptop, with the body size one step up: 18 px, the
  size from 1600 px. The style sheet knows it by a page area of exactly 1280 by 720 px, so a window of exactly that
  size gets it too.
- The columns are set in `rem` and grow with the text, so a line keeps its number of letters.

## 3. Shape and space

- The text block stands in a double rule: 1 px, a 3 px gap, 1 px, in crimson. No other of the eight museums has a
  double rule.
- The notes are closed until the visitor opens them, at every width, so that a teacher can reveal them one by one.
- Controls have square corners and the same double rule.
- A seal is a square of 56 px with the sign of its age.
- Verse is set as verse: each half-line on its own line, centred on the gap between the halves.
- No text is rotated.

### The sign of each age

The signs stand in `site/data/seals.json`: lines of 1.25 units on a square of 24, on the tile of the accent colour. Each is a drawing of the museum,
copied from no object, and differs from the others in outline alone. The third column says what a sign recalls; no source was opened for it here, and the
order of the age checks it with the sources of its text.

| Age | What it shows | What it recalls |
|---|---|---|
| `the-first-people` | a struck stone, a drop with three facets | the stone tools of the first age; no tool of a collection is copied |
| `the-first-farmers` | an ear of barley: a stem and three pairs of grains | the barley that the farmers of Mehrgarh grew |
| `the-indus-cities` | six blocks between two streets one way and one the other | the street plan of cities such as Mohenjo-daro; no sign and no animal of a seal of theirs |
| `after-the-cities` | a plain jar with two bands | the pottery of the villages of that age; no vessel is copied |
| `persian-provinces-and-alexander` | a column on two steps with a plain capital | the columns of Persian and Greek building; no column found in this land is claimed |
| `mauryas-indo-greeks-scythians-and-parthians` | a standing rock with three strokes that are no letters | the rocks with the edicts of Ashoka, as at Shahbaz Garhi and Mansehra |
| `the-kushans-and-gandhara` | a stupa: a square base, a half circle, a mast and its parasol | the stupas of Gandhara, as a building |
| `huns-shahis-and-the-kings-of-sindh` | a tower in five steps on a terrace | the stepped towers of the temples of the Shahi age |
| `arab-sindh-and-multan` | the plan of a square court with two rows of pillars and its entrance | the plan of a congregational mosque with a court, as excavated at Banbhore |
| `ghaznavids-and-ghurids` | an eight-pointed star of two squares | a star of brick and tile ornament |
| `the-sultanates` | a dome on an eight-sided drum with sloping walls | the eight-sided tombs of Multan |
| `the-mughals-and-the-rulers-of-sindh` | the plan of a garden in four parts | the gardens of the Mughal age (drawn with the thin slice) |
| `durranis-sikhs-and-the-khans-of-kalat` | a gate between two round towers | the gates of the forts of that age; no fort is copied |
| `british-rule` | a railway bridge: a deck, three piers and one row of triangles | the girder bridges of the railways, as over the Indus at Attock |
| `pakistan` | seven equal squares in a square | the seven lands: none in the middle and none larger |

- Corners: controls 0 px, panels 0 px, figures 0 px.
- Space is counted in steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Texture: a double rule around the text block: 1 px, a 3 px gap, 1 px. Textures are drawn in CSS or SVG by the
  build. No texture is a photograph, and none lies behind text.
- Layout: text and margin. Text column 38 rem at most. Margin: commentary on both sides from 1280 px up, on one
  side from 768 px, under its paragraph on phones; the notes are closed at every width until the visitor opens them.

### 3.1 Addresses and words that are this museum's own

- The museum's own structures: `/age/<slug>/`, `/tongue/<slug>/`.
- A class whose page stands at an own address: `period` at `/age/<slug>/`; `topic:language` at `/tongue/<slug>/`. The class address redirects to it (engine decision E16). A province or territory stays at the address of its class, `/area/<slug>/` (decision D13).
- Lists by name stand under `/names/`, and the page that ties two records is `/between/`.
- The header: Places, Ages, People, Things, Tongues. "Verse" joins them when the first import shows poems whose
  texts and translations are free to use. The field in it says "Type a name". The move words: Open the note.
- The caption that says where a thing is kept: "Kept at <holder>, <city>". It never has "From here." before it.
- The footer has this museum's own words: "About Naqsh", "Sources and licences", "Open data". After them, and after
  the words of the header, stand the ways to help: Volunteer, Shop, Donate.
- The page on how this museum was made has the title "How the pages are written" and stands at `/about/method/`.
- No map draws a border line (decision E30 of the engine). Every map carries its note.

### 3.2 The emblem

**What it shows.** A page on an indigo tile: a tall block of text, two short notes in its margin, and one square seal in
madder red. It is the idea of the museum in one drawing.

**Who drew it.** ChatGPT, in two rounds; the lead of the build chose the drawing (decision D16).

- One drawing, `site/static/emblem.svg`, on a tile of its own, so that it serves both themes. No tool and no style
  changes it.
- It stands before the name in the header (36 px at the base size), above the words of the footer (44 px), large above
  the name of About, Volunteer and Donate (112 px), in the browser tab, as the touch icon and on the preview card. The
  name stands beside it as text, so its `alt` is empty.
- On a phone on its side the large one is 5 rem and stands beside the name, so that it adds no height.
- It is no seal: a seal is the sign of an age. In the header and the footer it stands on quiet pages too, and never in
  the text of such a page.
- `tools/static.mjs` makes `favicon.svg`, `apple-touch-icon.png` and `share.jpg` from it.

## 4. Motion

| Move | Time | Curve | What moves |
|---|---|---|---|
| openNote | 180 ms | `ease-out` | a note unfolds under or beside its paragraph |

- These are the only movements of the museum. Nothing moves by itself: no carousel, no parallax, no film that starts
  alone.
- With `prefers-reduced-motion: reduce`, every movement is replaced by an immediate change.
- A movement never carries meaning alone: the page that it leads to has its own address and its own heading.

## 5. Each screen

| Screen | What changes |
|---|---|
| Phone, upright (320 to 430 wide) | One column. A note opens under its paragraph, inside a single rule, when its word is chosen. Without scripts the notes stand at the foot of the page, and each marked word is a link to its note. |
| Phone, on its side (740 × 360, 844 × 390) | The text on the left (62 %), the open note on the right. |
| Tablet (768 to 1024) | The margin stands on one side (the outer side in the reading direction). |
| Laptop (1280 to 1440) | Margins on both sides: "In its own tongue" on the inner side, commentary on the outer side. |
| Projector (1280 × 720) | The same layout as the laptop, with the body size one step up: 18 px. |
| Wide screen (1600) | As the laptop, base size 18 px. |
| Large screen (1920) | As the laptop, the text block 38 rem, each margin 20 rem, base size 19 px. |
| TV and projector (2560, 3840) | Base size 26 px and 37 px. The notes are closed here too; "Open the note" is the first stop of the remote after the heading. |

- This design is drawn for these sizes, and the thin slice tests it at them: 320 × 568, 360 × 740, 390 × 844,
  430 × 932, 740 × 360, 844 × 390, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1600 × 900,
  1920 × 1080, 2560 × 1440, 3840 × 2160.
- From 1600 px up the base size grows by the steps of section 2.2, because a large screen is read from further away.
- Nothing depends on a pointer: every control can be reached and used with the keys of a keyboard or a remote,
  in the order of the page.
- A phone on its side has little height. No bar stays fixed that takes more than 48 px of it.

## 6. Controls and states

- The focus ring is 3 px in the `focus` colour, 2 px away from the control, on every control and link. It is never
  removed. On a block of the `accent` colour it takes `focus_on_accent`. It has 3 to 1 on every ground (section 1.1).
- A control is at least 44 by 44 px. A link in running text is exempt, as WCAG allows.
- A part that a script fills has three designed states: an answer, an empty answer, and the service away. The words
  of each are in `03-information-architecture.md`. In the third state the page gives a plain link that does the
  same work without the service.
- Every page is complete without scripts. A script may add a movement or a filter; it never adds content.
- No state is shown by colour alone: the current place has words ("you are here") or `aria-current`, and a mark.

## 7. A slow connection

- The text of a page is in its HTML. Style sheets, fonts and pictures come after it and never hold it back.
- Every picture has its width and height in the HTML, loads lazily below the first screen, and has a text
  alternative. A page is useful before any picture has arrived.
- The budgets for style sheets and scripts are in `museum.json`, and the built check holds them.
- The browser check loads pages over a slow connection (150 ms for each request, pictures half a second late) and
  fails when the page jumps while it arrives.

## 8. The quiet page

A page about painful history carries `data-tone="quiet"`. On it:

- The frame is one thin rule in `rule`; nothing is in colour, the links included (text of the page's colour with a
  line under it).
- The middle holds only dated facts and counted figures. Every account stands in the margin, each with equal room;
  on a phone they follow the middle, in the frame's order.
- No seal, no truck colours, no picture as decoration.

- It never has a preview card with a picture. It uses the museum's text card.

## 9. The preview card

`/share.jpg`, a JPEG of 1200 by 630 px: Paper ground, a double crimson rule, the name in Merriweather, and the
emblem. A record with a picture that may be shown uses that picture, cut by the engine. A record under a
frame, or with a caution flag, uses `/share.jpg`.

## 10. What this design does not use

- Nothing that Egypt's or Morocco's museum uses as its voice: their faces, their grounds, their header words, their
  motion.
- No ruin at sunset, no war picture as decoration, no pattern taken from a people as wallpaper.
- No picture of a prophet or a Companion, in any tradition's art. Human remains stand behind a notice with a blurred
  preview.

## 11. What the thin slice proves

- Each face of section 2 with real names, in both themes, at 320 px and at 3840 px.
- Each movement of section 4, with and without reduced motion.
- The contrast table against the rendered page, not only against the tokens.

## 12. The land map

A manuscript page: the paper is flat, the system of the rivers is thin and blue, and the farmland is a faint green.

The file `site/map-styles.json` holds these colours for both themes. The engine draws the land with them
(order E-09, `tools/maps/build-basemap.py`), and the moving map takes the colour of its places from it
(`03-information-architecture.md`, section 2.24). The file is final, by decision E30 of the engine; no order changes it.

| What it is | Name in the file | Light | Dark |
|---|---|---|---|
| The ground of the page | `background` | `#E4DEC2` | `#1D1B18` |
| Bare land, in shadow | `land.shadow` | `#CFC6A2` | `#141210` |
| Bare land, flat | `land.flat` | `#E0D9BC` | `#25221D` |
| Bare land, in the light | `land.light` | `#F1ECD8` | `#3D382F` |
| Farmland, in shadow | `cultivated.shadow` | `#BFCDA6` | `#1C2E20` |
| Farmland, flat | `cultivated.flat` | `#CAD6B2` | `#253A29` |
| Farmland, in the light | `cultivated.light` | `#D6DFC1` | `#304833` |
| Scrub | `scrub` | `#D3D4B0` | `#2A2D21` |
| Built land | `built` | `#D9B99A` | `#49351F` |
| Wetland | `wetland` | `#A9C9BE` | `#1E3D37` |
| Shallow water | `water_shallow` | `#8FB0D4` | `#244A78` |
| Deep water | `water_deep` | `#B5C9DD` | `#1A3150` |
| Rivers | `river_line` | `#6C95C6` | `#33609A` |
| Canals | `canal_line` | `#8FB0D4` | `#244A78` |
| The coast | `coast_line` | `#4B4740` | `#B9B29D` |
| A place on the map | `point` | `#981B33` | `#F0909F` |
| Strength of scrub, a share of 1 | `scrub_strength` | 0.35 | 0.35 |
| Strength of built land, a share of 1 | `built_strength` | 0.8 | 0.8 |
| Strength of the coast, a share of 1 | `coast_strength` | 0.6 | 0.4 |
| Strength of the relief on farmland, a share of 1 | `relief_on_cultivated` | 0.3 | 0.3 |

- A place has at least 3 to 1 against every layer of the land, the shadows included.
- The picture of the land holds no border and no name.
