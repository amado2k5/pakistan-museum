# Naqsh: the design system

26 December 2026. This document fixes how the museum of Pakistan looks and moves: colour, type, shape, motion, and
each screen. It follows `01-concept.md` (the idea) and `03-information-architecture.md` (the pages). The numbers
are also in `site/design.json`, which the build and the checks read; where this document and that file differ, the
file is wrong and is corrected. The engine's charter (`docs/engineering/07-eight-designs.md` in `museum-engine`)
says what the eight museums share and what each must own.

A ruled page with its commentary in the margin: the text in the middle, the voices around it, as manuscripts and
lithographs are set.

## 1. Colour

- Lithograph paper and lamp black (light theme); lamp black with paper-coloured ink (dark theme).
- Madder crimson (`link`) is the colour of the rules and of the links. Indigo (`accent`) is the second colour:
  seals, the focus ring and the mark of the open note.
- The four colours of truck painting (`truck…`) appear in one place: the frame of a story page. They never set
  text.

Both themes are complete. The theme follows the visitor's system setting, and a control in the footer changes it; the
choice is kept on the visitor's device and sent nowhere.

| Token | Light | Dark |
|---|---|---|
| `ground` | `#EEE7D0` | `#161514` |
| `ground2` | `#E2D9BE` | `#23211E` |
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

### 1.1 Contrast

Every colour is measured on the surface it stands on. Text needs 4.5 to 1 and a control or a mark needs 3 to 1
(WCAG 2.2, level AA). The engine's contrast check reads the surfaces from `site/design.json` and fails for a colour
in a style sheet that no surface lists.

| Theme | Surface | Colour | Value | On | Ratio | Needs |
|---|---|---|---|---|---|---|
| light | ground | ink | `#151413` | `#EEE7D0` | 14.87 | 4.5 |
| light | ground | ink2 | `#4B4740` | `#EEE7D0` | 7.46 | 4.5 |
| light | ground | link | `#981B33` | `#EEE7D0` | 6.68 | 4.5 |
| light | ground | visited | `#6A2A5A` | `#EEE7D0` | 8.12 | 4.5 |
| light | ground | rule | `#7D7662` | `#EEE7D0` | 3.66 | 3 |
| light | ground | focus | `#2C3B8F` | `#EEE7D0` | 7.97 | 3 |
| light | ground | truckRed | `#C2261C` | `#EEE7D0` | 4.73 | 3 |
| light | ground | truckGreen | `#1E7A3C` | `#EEE7D0` | 4.35 | 3 |
| light | ground | truckBlue | `#1D56B3` | `#EEE7D0` | 5.59 | 3 |
| light | ground | truckOrange | `#B85A00` | `#EEE7D0` | 3.77 | 3 |
| light | ground | accent | `#2C3B8F` | `#EEE7D0` | 7.97 | 3 |
| light | ground2 | ink | `#151413` | `#E2D9BE` | 13.06 | 4.5 |
| light | ground2 | ink2 | `#4B4740` | `#E2D9BE` | 6.55 | 4.5 |
| light | ground2 | link | `#981B33` | `#E2D9BE` | 5.87 | 4.5 |
| light | ground2 | visited | `#6A2A5A` | `#E2D9BE` | 7.12 | 4.5 |
| light | ground2 | focus | `#2C3B8F` | `#E2D9BE` | 7.00 | 3 |
| light | accent | onAccent | `#FFFFFF` | `#2C3B8F` | 9.86 | 4.5 |
| dark | ground | ink | `#EDE6D0` | `#161514` | 14.62 | 4.5 |
| dark | ground | ink2 | `#B9B29D` | `#161514` | 8.61 | 4.5 |
| dark | ground | link | `#F0909F` | `#161514` | 7.99 | 4.5 |
| dark | ground | visited | `#D8A6CC` | `#161514` | 8.90 | 4.5 |
| dark | ground | rule | `#7F7866` | `#161514` | 4.15 | 3 |
| dark | ground | focus | `#A3B2FF` | `#161514` | 9.01 | 3 |
| dark | ground | truckRed | `#FF7A6B` | `#161514` | 7.16 | 3 |
| dark | ground | truckGreen | `#5FD08A` | `#161514` | 9.45 | 3 |
| dark | ground | truckBlue | `#7FB0FF` | `#161514` | 8.30 | 3 |
| dark | ground | truckOrange | `#FFC247` | `#161514` | 11.34 | 3 |
| dark | ground | accent | `#A3B2FF` | `#161514` | 9.01 | 3 |
| dark | ground2 | ink | `#EDE6D0` | `#23211E` | 12.87 | 4.5 |
| dark | ground2 | ink2 | `#B9B29D` | `#23211E` | 7.58 | 4.5 |
| dark | ground2 | link | `#F0909F` | `#23211E` | 7.03 | 4.5 |
| dark | ground2 | visited | `#D8A6CC` | `#23211E` | 7.83 | 4.5 |
| dark | ground2 | focus | `#A3B2FF` | `#23211E` | 7.93 | 3 |
| dark | accent | onAccent | `#161514` | `#A3B2FF` | 9.01 | 4.5 |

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
| Urdu, and verse | Noto Nastaliq Urdu, line height 2.2 |
| Sindhi, Pashto, Balochi | Lateef |
| Punjabi in Shahmukhi | Noto Nastaliq Urdu |
| Punjabi in Gurmukhi | Noto Sans Gurmukhi |
| Kashmiri | Noto Nastaliq Urdu if `check fonts` passes it; otherwise Lateef |
| Kharoshthi | Noto Sans Kharoshthi |
| Brahmi | Noto Sans Brahmi |
| Sharada | Noto Sans Sharada |
| Greek | Merriweather if `check fonts` passes it; otherwise Noto Serif |
| Names of South Asia in Latin letters | Merriweather |

These are the faces proposed for each script. The thin slice proves each one in a browser, with a real name from the
records, and the check `fonts` then holds it for every built page. A script that Unicode does not hold is shown as a
picture of the object, with its reading as text. Search finds a name with and without its marks; the folds for this
museum are in `schema/search.json`.

## 3. Shape and space

- The text block stands in a double rule: 1 px, a 3 px gap, 1 px, in crimson.
- Controls have square corners and the same double rule.
- A seal is a square of 56 px with the sign of its age.
- Verse is set as verse: each half-line on its own line, centred on the gap between the halves.
- No text is rotated.

- Corners: controls 0 px, panels 0 px, figures 0 px.
- Space is counted in steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Texture: a double rule around the text block: 1 px, a 3 px gap, 1 px. Textures are drawn in CSS or SVG by the
  build. No texture is a photograph, and none lies behind text.
- Layout: text and margin. Text column 38 rem at most. Margin: commentary on both sides from 1280 px up, on one
  side from 768 px, under its paragraph on phones.

### 3.1 Addresses and words that are this museum's own

- The museum's own structures: `/age/<slug>/`, `/tongue/<slug>/`.
- A class whose page stands at an own address: `period` at `/age/<slug>/`; `area` at `/place/<slug>/`; `topic:language` at `/tongue/<slug>/`. The class address redirects to it (engine decision E16).
- Lists by name stand under `/names/`, and the page that ties two records is `/between/`.
- The header: Places, Ages, People, Things, Tongues, Verse. The field in it says "Type a name". The move words: Open the note.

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
| Large screen (1920) | As the laptop, the text block 38 rem, each margin 20 rem, base size 19 px. |
| TV and projector (2560, 3840) | Base size 27 px and 38 px. Notes are open; "Open the note" is not needed. |

- Checked sizes: 320 × 568, 360 × 740, 390 × 844, 430 × 932, 740 × 360, 844 × 390, 768 × 1024, 1024 × 768,
  1280 × 720, 1366 × 768, 1440 × 900, 1920 × 1080, 2560 × 1440, 3840 × 2160.
- From 2560 px up the base size grows, because such a screen is read from across a room. Nothing depends on a
  pointer: every control can be reached and used with the keys of a keyboard or a remote, in the order of the page.
- A phone on its side has little height. No bar stays fixed that takes more than 48 px of it.

## 6. Controls and states

- The focus ring is 3 px in the `focus` colour, 2 px away from the control, on every control and link. It is never
  removed.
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

`/share.jpg`, a JPEG of 1200 by 630 px: Paper ground, a double crimson rule, the name in Merriweather, and one
square indigo seal. A record with a picture that may be shown uses that picture, cut by the engine. A record under a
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
