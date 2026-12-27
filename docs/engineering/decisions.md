# Naqsh: decisions

The decisions of the museum of Pakistan, each with what was decided, why, and how to reverse it. The shared engine's
decisions (E1 and following) are in `docs/decisions.md` of `amado2k5/museum-engine`. Phase B adds its own decisions
below these, with the next number.

All decisions below are of 26 December 2026.

## D1 · The idea: Naqsh

**Decided.** A ruled page with its commentary in the margin: the text in the middle, the voices around it, as
manuscripts and lithographs are set. The header says Places, Ages, People, Things, Tongues, and later Verse. The
move words are Open the note.

**Why.** Naqsh is the drawn and written mark. The pages of this land's manuscripts and lithographs are ruled, with
the commentary in the margin; the museum sets its voices in the margin in the same way, each in its own tongue.
Egypt's museum is entered through a timeline and a room, and Morocco's through its own; a third museum of the same
build would be one site in another colour.

**To reverse.** The idea cannot be changed without a new concept, journeys and architecture. Change `01-concept.md`
first.

## D2 · One page for each thing

**Decided.** The classes that stand at this museum's own addresses: `period` at `/age/<slug>/`;
`topic:language` at `/tongue/<slug>/`. Their class address answers with a permanent redirect. A province or territory
stays at `/area/<slug>/` (D13), and every other class keeps `/<class>/<slug>/`.

**Why.** Engine decision E16. Two pages for one age or one land would drift apart, and links from sister museums use
the class address.

**To reverse.** Remove the class from `standsFor` in `site/museum.ts` and from `site/design.json`; the engine then
writes the redirects the other way.

## D3 · Words and addresses that are this museum's own

**Decided.** Lists by name stand under `/names/`, the page that ties two records is `/between/`, and the field in
the header says "Type a name". The caption that says where a thing is kept: "Kept at <holder>, <city>". The field
says "Type a name"; the concept's first wording, "Find a place", is another museum's. A province stands at
`/area/<slug>/` (D13), and a language at `/tongue/<slug>/`. The header has five
words. "Verse" becomes the sixth word when the first import shows poems whose texts and translations are free to
use.

**Why.** The eight museums were compared pair by pair (`09-eight-designs-compared.md` in the engine). A word that
two museums share makes them one site.

**To reverse.** Change the word in `03-information-architecture.md` and in `site/design.json`, and add a row to the
redirect table for an address that was published.

## D4 · Typefaces

**Decided.** Reading: Merriweather. Interface: Merriweather. Arabic script: Noto Nastaliq Urdu, Lateef. The reading
face sets every name.

**Why.** Merriweather keeps its shape when small, as a lithographed page does, and sets the commentary as well. Urdu
is written in Nastaliq; Lateef was drawn for Sindhi. It sets Arabic, Persian and Sindhi, and Pashto and Balochi.
Gurmukhi and Devanagari have the Noto Sans faces. The choice rests on measured coverage
(`docs/engineering/notes/font-lab.md` in the engine), and no sister uses these faces in these roles.

**To reverse.** Change the face in `site/design.json`, run the lab's script for it, and let `check fonts` read the
built pages.

## D5 · Colour

**Decided.** Light ground `#E4DEC2`, dark ground `#1D1B18`; links `#981B33` and `#F0909F`. After the comparison the
paper ground was made a little darker (`#E4DEC2`) and the lamp black is a soft black (`#1D1B18`), away from
Indonesia, Iraq and Turkey. Four truck-painting colours for the frame of a story page were added and measured at 3
to 1.

**Why.** Each colour is measured on the surface it stands on and meets WCAG 2.2 AA; the table is in
`04-design-system.md`. The colours are those of materials of this land, named in the concept.

**To reverse.** Change the value in `site/design.json`; the contrast check and the comparison with the sisters must
pass again.

## D6 · Motion

**Decided.** The museum has one movement: a note unfolds under or beside its paragraph (180 ms). Nothing else moves,
and with reduced motion nothing moves.

**Why.** A movement here says how the museum is travelled. More movement would be decoration, and would cost
visitors on slow devices.

**To reverse.** Remove the movement from `site/design.json`; every page already works without it.

## D7 · The quiet page

**Decided.** The frame is one thin rule in `rule`; nothing is in colour, the links included (text of the page's
colour with a line under it). The middle holds only dated facts and counted figures. Every account stands in the
margin, each with equal room; on a phone they follow the middle, in the frame's order. No seal, no truck colours, no
picture as decoration. What the sources agree on comes first, then the accounts in the order of the frames.

**Why.** Painful history is not a place for the museum's ornament. The order with the agreed facts first is the
editorial method's (section 4).

**To reverse.** Not to be reversed without the founder.

## D8 · Names of armed parties

**Decided.** Kashmir is told as labelled perspectives (United Nations, academic, the official positions of China,
India and Pakistan, and Kashmiri), and every map carries the note that the final status has not been agreed. Armed
groups are "militants" or "an armed group"; "armed Baloch groups" are not named.

**Why.** islam.museum's hard block, and the naming test of the editorial method (section 6). The founder decided the
open names on 26 December 2026; `05-editorial-frames.md` records each one.

**To reverse.** A decision of the founder; then one line in `05-editorial-frames.md`.

## D9 · Plain words in titles

**Decided.** The page on Sindh is titled "Sindh in 711 and 712"; its tension card is "Sindh in 711 and 712: whose
story is told". Without scripts the notes stand at the foot of the page.

**Why.** The editorial method (section 5) leaves words that carry a judgment to those who use them, also in the
title of an age or of a page.

**To reverse.** Not to be reversed; a title may change to another plain wording.

## D10 · Pictures of human remains

**Decided.** A picture of human remains stands behind a notice with a blurred preview, as the engine provides, and
is never a preview card.

**Why.** The founder's rule for all museums.

**To reverse.** Not to be reversed without the founder.

## D11 · What the review of 26 December 2026 changed

**Decided.** The notes are closed at every width until the visitor opens them, so that a teacher can reveal them.
"Verse" waits for free texts. The double line is this museum's alone: Iraq, Syria and Algeria gave theirs up.

**Why.** Two readers with no stake read the eight designs, and the lead ruled on each finding. The changes that
touch what two museums shared are in `09-eight-designs-compared.md` in the engine.

**To reverse.** Each point is reversed like the decision it belongs to. A change that parted two museums needs the
comparison to pass again.

## D12 · Grounds that are this museum's own

**Decided.** The paper ground is `#E4DEC2` with `#D9D3B8` as its second ground; the lamp black is `#1D1B18` with a
second ground that has a cast of madder, `#2A1E20`. They were `#E9E1C2`, `#E2D9BE`, `#121110` and `#23211E`: the
paper stood near Sudan's straw, and the black near the dark ground of Egypt's museum.

**Why.** The check of the designs against each other (`fingerprint`) now measures grounds and second grounds of the
eight museums and of Egypt and Morocco with one measure (CIEDE2000), and no two of the same role may stand nearer
than 3.5. The values that stood nearer were moved, each inside its own material. Every colour on them still meets
AA.

**To reverse.** Change `ground2` in `site/design.json`, run the contrast check, and run the fingerprint check in the
engine against the other seven.

## D13 · Lands stay at `/area/<slug>/`

**Decided.** A province or a land of this museum stands at `/area/<slug>/`, the address of its class, and not at
`/place/<slug>/` beside the towns. The other documents say the same since 26 December 2026.

**Why.** The family of museums shares one address scheme: the address of a record begins with the word of its
class in every museum, so that a link to a shared subject holds everywhere. The engine keeps this rule
(`site/lib/address.ts`): an address of the museum's own that begins with the word of another class is refused.

**To reverse.** The rule is the engine's, so the change is asked of the engine first, for all museums together.
Every address that was published then needs a row in the redirect table.

## D14 · No web manifest in engine `v0.1.0`

**Decided.** The museum has no web manifest. Its head carries the favicon, the touch icon and the share picture,
and nothing that makes the site installable.

**Why.** The head of every page is the engine's (`site/kit/head.ts`), and at `v0.1.0` it has no place for a link to
a manifest; the check `head` lets no other link stand there. The museum does not patch the engine.

**To reverse.** When the engine's head takes a manifest, add the file to `site/static/`, with the names and the
colours read from `site/design.json`, and add its address to `site/addresses.lock`.

## D15 · The label of a community names the community

**Decided.** The label is "The Kashmiri community's own account", and so for every community, in the place of
"Kashmiri's own account" (27 December 2026).

## D16 · The emblem, and the pages Volunteer and Donate

**Decided.** On 27 December 2026 the founder asked for an emblem of the museum's own everywhere, for the address
`pakistan@islam.museum` on the page about the museum, for a Volunteer page and a Donate page of the museum's own,
and for links to Volunteer, Shop and Donate on every page. The header shows the three links after its five words, under a thin rule on a phone.
`site/design.json` is unchanged: the five words of the header are still the parts of the museum. The older sign, a
block of text with marks in its margin, is gone from `site/data/seals.json`.

**The drawing.** ChatGPT drew the emblem, as the founder asked. It answered in text, the lines of an SVG file, and that
text was written into the file as it came. The lead of the build, an AI agent, sent remarks back after the first
round and chose the drawing after the second. Round one had a sheet with
a cut corner and a short block of text; round two has the whole page with a tall block of text and a larger seal, and
it is the drawing in use. It has nothing of the emblem of islam.museum.

**Why.** A visitor must be able to recognise the museum, to write to it and to help it from any page. The gaps on the
Volunteer page are read from the records, so the page stays true while the museum is being filled. The ways to give
belong to islam.museum, and the page says that the money serves the whole family.

**To reverse.** Take `HELP`, `emblem` and `EMAIL` out of `site/templates/shell.ts`, the two pages out of `ABOUT` in
`site/templates/tools.ts` and out of `content/en/pages/`, and `site/static/emblem.svg` out of the site; draw the older
icons again from the commit before this one. Both addresses then need a row in the redirect table, because they were
published.

## D17 · The base lists (order P-01)

The fifteen ages with their years stand in `schema/periods.json`, the fifteen holders in `schema/holders.json`, and the
sources in `schema/sources.json`; the step `base` of the import makes their records. Each year has the note of the
source that gives it. The cut into ages is the museum's own.

- The limits before 711 print with “c.”: they are conventions of archaeology and of coins. 1001 to 1026 and 1843 to 1849
  lie in two ages; a year alone goes to the shorter one.
- The museum has one id for one source: `source/cleveland-museum-of-art` is now `source/cleveland`
  (`schema/former.json` leads the old address to the new one).
- `schema/caution.json` leaves nobody out by a word: its three patterns match nothing.
- A community without a page ends its row with “Its page is not written yet.” (`rowItem`, `site/templates/parts.ts`).
- Lahore Fort alone has the first rank among monuments (`schema/first-rank.json`); it has no picture yet, and
  `schema/picture-links.json` says why.

**To reverse.** The lists are data: change the row and run the import again. A published address keeps its row in
`schema/former.json`.
