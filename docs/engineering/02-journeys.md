# Naqsh: how visitors move

26 December 2026

This document says how each kind of visitor moves through pakistan.islam.museum. It follows from `01-concept.md`
(the idea, the parts, the words) and `05-editorial-frames.md` (the labels, the order of the accounts, the describing
words). The page types and addresses that it names are defined in `03-information-architecture.md`. It states no
fact for a page: `<…>` marks what the data fills in.

**The words used here.** Every page has a **text** and a **margin**. A marked word in the text leads to its
**note**. The move is **Open the note**. Each age has a **seal**, and a place has a **row of seals**. "**In its own
tongue**" holds a name in each language. "**The last note**" ends every page with a way on. The header words are
**Places**, **Ages**, **People**, **Things** and **Tongues**, and the field **Type a name** with the button **Look it
up**. **Verse** becomes the sixth word when the first import shows poems whose texts and translations are free to use.

## 1. Where visitors arrive

### 1.1 The first page, `/`

The first screen gives:

1. The header: the name Naqsh, the header words, and the field "Type a name".
2. A short text about the land. Some words in it are marked, and each leads to its note.
3. In the margin, the start of the seals of the ages. The provinces and territories follow, from north to south.

A visitor can read, open a note, choose an age, choose a land, or type a name. On a phone the margin follows the
text.

### 1.2 A record page, from a search engine

Most visitors arrive here and have never seen the first page. The first screen must answer "what is this, where and
when" without it:

1. The header, and under it the head line. It says where the page stands: the land, the place, and the seal of the
   age with its name. Each part is a link.
2. The kind of record, the name in Latin letters, and the dates.
3. For a place, "In its own tongue" is open. For other records it is closed and one press opens it.
4. The first lines of the text. The first marked word shows what a marked word looks like.

The visitor does not need to know the word *naqsh*, the seals or the margin. A seal always stands beside the name of
its age. A marked word is an ordinary link.

### 1.3 A link that someone shared

- The preview in the chat shows the title, one line about the page and a card. A record under a frame, or with a
  caution flag, has the museum's own text card and no picture.
- A link to a note (`#note-<n>`) opens the page at that note. With scripts the note stands open beside its word.
  Without scripts the page opens at the note in the list at the foot, with the link "Back to the word".
- A link to an age at a place (`/place/<slug>/#<age>`) opens the page at that part of the text.
- A link to a name that was looked up (`/search/#q=<name>`) shows the answer for that name. Without scripts it shows
  the names from A to Z.
- If the address leads nowhere, the visitor gets the page for a wrong address, with the field and the header words.

## 2. Eight journeys

### 2.1 A child of about ten

**Who.** A child who wants to know what a thing is. **Arrives at** the first page, `/`.

1. `/`: reads the short text and presses a marked word. **Open the note** answers "what is that?" in one or two
   short sentences.
2. `/`: presses the word again. The note closes, and the child is still at the same line.
3. `/`: presses **Things** in the header.
4. `/object/`: chooses an object by its picture or its name.
5. `/object/<slug>/`: reads the short text, opens a note, and presses the seal in the head line.
6. `/age/<slug>/`: reads what this age was, and chooses a place under "Places of this age".
7. `/place/<slug>/`: reads, and follows **The last note** to one more thing.

**Leaves with** a few words understood, and one thing, one age and one place that belong together.

**What could stop them, and what prevents it.** Long text: the first paragraph is short and needs no note to be
true. Hard words: they are marked. A painful page by chance: no first page, landing page or story leads a child to a
quiet page without its plain title. Pictures that are missing: the text and the notes are complete without them.

### 2.2 A school student with homework

**Who.** A student who must write about one age and give sources. **Arrives at** `/age/<slug>/` from a search
engine.

1. `/age/<slug>/`: reads the text. The margin holds the dates, the rulers and the sources by number.
2. `/age/<slug>/`: presses the number of a source and goes to its line under "The sources". The browser's Back
   returns to the sentence.
3. `/age/<slug>/`: chooses a ruler under "People of this age".
4. `/person/<slug>/`: reads when the person ruled, with the Hijri year beside the common year.
5. `/person/<slug>/`: chooses a monument from the connected records.
6. `/monument/<slug>/`: copies the line under "How to cite this page".
7. `/age/`: opens **Ages** to see what came before and after.

**Leaves with** dated facts, each with a source, and lines that can stand in a list of sources.

**What could stop them, and what prevents it.** Two dates that differ: the text gives what the sources agree on, and
a tension card gives each reading. A word that takes a side: it stands under the label of those who use it. A page
that a teacher will not accept: every statement has a source by number, and `/about/method/` says how the pages are
written.

### 2.3 A teacher with a class and a projector

**Who.** A teacher who shows one subject to a class. **Arrives at** a shared link to `/age/<slug>/` or
`/story/<slug>/`.

1. `/age/<slug>/`: chooses the theme "Paper" with the theme switch in the footer, because a projector is weak in
   dark colours.
2. `/age/<slug>/`: reads the text with the class. The notes stand closed in the margin, at every width of screen,
   until the teacher opens one.
3. `/age/<slug>/`: asks the class about a marked word, then presses **Open the note** to show the answer.
4. `/age/<slug>/`: chooses a story under "Stories of this age".
5. `/story/<slug>/`: goes from part to part with the list of parts at its head.
6. `/story/<slug>/`: opens the page of a thing that the story names.
7. `/object/<slug>/`: gives the class the address of the page, which is short enough to copy from the wall.

**Leaves with** one text, its notes and one story, which pupils can open on their own devices.

**What could stop them, and what prevents it.** No network in class: a page that has loaded needs nothing more to be
read, and its notes are already in it. A weak projector: see section 3.4. A painful subject before children: the
title and the first line say plainly what the page is about, and it has no photograph of the dead, the wounded or
the detained.

### 2.4 A scholar

**Who.** A researcher who needs an identifier, a holder, an edition or a licence. **Arrives at** `/object/<slug>/`
from a search engine, or types a museum number.

1. `/object/<slug>/`: reads the margin: the holder, the number that the holder gave, the find-spot, the licence.
2. `/object/<slug>/`: reads the provenance as the holder states it, with its source.
3. `/object/<slug>/`: chooses the holder.
4. `/holder/<slug>/`: opens "What it holds from this land".
5. `/holder/<slug>/<group>/`: goes through the list, with the holder's numbers in each row.
6. `/source/<slug>/`: opens one source, and reads its edition, its terms and which records use it.
7. `/about/data/`: follows **Open data** in the footer and takes the file of the class.

**Leaves with** identifiers, a citation with a fixed address, and the records as data.

**What could stop them, and what prevents it.** A claim without proof: each has the number of its source. A reading
that is disputed: a tension card names each reading and its source. The signs of the Indus cities: the museum says
that nobody reads them yet and proposes no reading in its own voice. A name in one spelling only: the field takes
any spelling or script that the record holds.

### 2.5 A traveller

**Who.** A person who is going to Lahore, or is there now with a phone. **Arrives at** `/place/lahore/` from a
search engine.

1. `/place/lahore/`: sees the name, and "In its own tongue" already open. The name can be compared with a street
   sign.
2. `/place/lahore/`: reads the row of seals. Each seal with records is a link; an empty one says "nothing recorded
   yet".
3. `/place/lahore/#<age>`: presses the seal of the Mughals and reads what this age left in the city.
4. `/monument/<slug>/`: opens a monument and reads its text before going in.
5. `/monument/<slug>/`: chooses the next one under "Near here", which gives the distance in kilometres.
6. `/map/`: opens **On the map**, or reads the same places as a list if the map does not load.
7. `/place/lahore/`: returns through the head line.

**Leaves with** what stands there, age by age, and what is near.

**What could stop them, and what prevents it.** A weak connection: the text comes first and the page is complete
without its pictures. A position that is not exact: the page says so, and such a point takes no part in "Near here".
Opening hours: the museum does not give them; a holder's or a monument's own website is linked where a source gives
it.

### 2.6 A person whose family left the country

**Who.** A person whose family left a town or village in 1947 or 1971, or later. **Arrives at** the first page, or
at a shared link to a place.

1. `/`: writes the name of the place in the field **Type a name**, as the family says it, and presses **Look it
   up**.
2. `/search/#q=<name>`: chooses the right one. Each row names the district and the province, because many places
   share a name.
3. `/place/<slug>/`: reads the older names, each with its language, its script and its source.
4. `/place/<slug>/`: reads the row of seals and presses the one for the years in which the family lived there.
5. `/place/<slug>/#<age>`: chooses a community of the place, or the page about 1947.
6. `/event/<slug>/`: reads the quiet page, where each account stands under its own label (section 4).
7. `/place/<slug>/`: follows the way out of the quiet page, back to the place.

**Leaves with** the place under the name that the family used, and their people's account with equal space.

**What could stop them, and what prevents it.** A spelling that no map uses: similar spellings are offered. A place
that lies across the border: the museum shows it where an age reaches over the border, and says so. A place with few
records: the page exists all the same, says what is not recorded, and leads to its district. A word that hurts: the
museum's own voice does not use it.

### 2.7 A member of a community

**Who.** A member of one of the communities of the land who looks for their own people, for example the Kalash.
**Arrives at** **People** in the header.

1. `/person/`: chooses "Peoples and communities", which lists them from A to Z with no rank.
2. `/group/<slug>/`: sees the name that the community uses for itself, as the title.
3. `/group/<slug>/`: reads the agreed facts, then the sentence about the order, then the community's own account
   under the label "The Kalash community's own account".
4. `/group/<slug>/`: reads "Academic consensus" beside it, set at the same size.
5. `/group/<slug>/`: chooses the language of the community in the margin.
6. `/tongue/<slug>/`: reads where it is spoken, how it is written, and its words for the things of this museum.
7. `/place/<slug>/`: chooses a place where the community lives.

**Leaves with** their own strand, told from their own published sources and labelled as theirs.

**What could stop them, and what prevents it.** A name given by others as a title: it stands only under "The words
that people use", with who uses it. A community shown as a footnote of the country: it has a full page of the same
form as every other. A page that no second reader has read: it is not published. The list then shows the community
without a link, and says "Its page is not written yet."

### 2.8 A person who looks for their own city, town or village

**Who.** A person who types the name of `<a village>`. **Arrives at** the first page or at `/search/`.

1. `/`: writes the name in **Type a name**, in any spelling or script that they use, and presses **Look it up**.
2. `/search/#q=<name>`: chooses the village by its district.
3. `/place/<slug>/`: sees the name in its own languages.
4. `/place/<slug>/`: reads the row of seals. For a small place most are empty, and each says "nothing recorded yet".
5. `/place/<slug>/`: looks at "Near here" for the nearest places and monuments with a page.
6. `/place/<slug>/`: goes up to the district or the land through the head line.
7. `/area/<land>/`: sees the languages, the places and the seals of the land, and follows **The last note**.

**Leaves with** their own place on a page of the same form as a great city, and a clear view of what is missing.

**What could stop them, and what prevents it.** The script does not load: the names from A to Z hold every place at
`/names/place/`. Two places with one name: the unit that holds each stands beside it. An empty page: a place always
has its names, its unit, its seals and a way on.

## 3. The same journey under hard conditions

The journey is that of section 2.5: arrive at `/place/lahore/`, read a note, press a seal, open a monument, go on.

### 3.1 With no scripts

**Stays.** All text, names, dates and sources. Every link. Each marked word is a link to its note at the foot of the
page, and each note has the link "Back to the word". "In its own tongue" opens and closes, because `<details>` needs
no script. The list behind the map. The names from A to Z.

**Absent.** The note does not open beside its word. The drawn map, the answers on `/search/` and `/between/`, and
the theme switch are absent. The page follows the theme of the device. In place of each absent part stands the plain
list that it was made from.

### 3.2 On a slow connection, with late pictures

**Stays.** The text, the notes and the links, which arrive in the page itself. Every picture has its space kept
before it comes, so no line moves. The caption, the credit and the licence stand before the picture does. The
device's own typeface shows the words until the museum's faces arrive. A Nastaliq line has its full height from the
start.

**Absent.** Nothing that the page needs. Only the first picture is asked for early. The others wait until the
visitor comes near them. A film or a sound is asked for only when the visitor starts it.

### 3.3 On a low, wide phone screen

**740 × 360 and 844 × 390.** The text stands on the left, and the open note on the right, beside its word. The
header is one line that goes to a second line if the words need it. It scrolls away with the page. The first screen
shows the head line, the name and the first lines of the text. A long note scrolls with the page, never in a box of
its own.

**Stays.** Everything. No part covers the text, and nothing scrolls sideways. **Absent.** The second margin, and any
bar that stays fixed.

### 3.4 On a classroom projector, 1280 × 720 with weak contrast

**Stays.** The text in the middle and a margin on both sides, as on a laptop, with the running text one step larger.
The notes are closed until the teacher opens one. The theme "Paper" gives dark letters on light paper. A
link has a line under it, so it does not depend on the crimson. A seal has its name beside it, so it does not depend
on fine lines. An empty seal also says "nothing recorded yet" in words.

**Absent.** No information is given by colour alone, so none is lost. The space between the double rules may vanish
on the wall, and nothing depends on it.

### 3.5 On a large TV, from three metres, with a remote control

**Stays.** The text and both margins, in larger letters (the sizes are in `04-design-system.md`). The width of the
text stays readable: the page gets larger letters, not longer lines. The notes are closed until the visitor opens
them, on the largest screen too. The arrow keys and the OK key move through links in reading order. The focus mark
is a thick indigo frame that can be seen from the seat. A second press on a marked word closes its note.

**Absent.** Nothing needs a pointer, a drag or a long press. No keyboard is needed: a visitor who does not want to
type goes from **Places** to a land and its places.

### 3.6 With a screen reader

**Stays.** The order: skip link, header, head line, name, text, notes, sources, The last note, footer. A marked word
is announced as a link with its word and "open the note". A source number is announced as "Source <n>". Each name in
another script has its language, so the voice changes. A seal is announced by the name of its age and its count, or
as "<age>, nothing recorded yet". When a note opens, the focus goes to the note, and closing it returns the focus to
the word.

**Absent.** The drawing of a seal, the rules and the frames are hidden from the reader. They say nothing that the
words do not say.

### 3.7 With the keyboard only

**Stays.** Tab goes through links and fields in reading order. The skip link "Go to the text" is the first stop.
Enter opens a note, and Enter on the word or the Escape key closes it. The map is never a trap: a link before it
leads past it to the list.

**Absent.** Single-letter shortcuts. They would clash with screen readers and with typing.

### 3.8 With reduced motion

**Stays.** Every action. A note is open or closed at once. **Absent.** The one movement of the museum, the unfolding
of a note. A jump to a note or a part goes there directly.

## 4. A path through painful history

The example is a page about 1947, such as the example page of the frames, "The crossing of the Punjab in 1947". It
is a **quiet page**.

**How a visitor reaches it.** From the age that it belongs to, from the page of a place, from the name field, or
from a search engine. The link says plainly what the page is about. No seal, story frame or picture advertises it,
and it never stands among the "start here" choices of a landing page.

**What they see, in this order.**

1. A single thin rule, and nothing in colour. No seal is drawn in the head line; the name of the age stands in
   words.
2. The title and one plain line: what happened, where and when.
3. **The text: what the sources agree on.** Dated facts and counted figures, each with its source. For this subject
   the frame takes them from the Indian Independence Act, the awards of the boundary commissions, and the census
   figures before and after. Counts of the dead and the displaced differ, so each stands with who counted it. The
   words are plain: killed, abducted, fled, crossed, lost. The last paragraph says how it is remembered: memorials
   and published names.
4. The sentence: "The order of these accounts is fixed and says nothing about their weight."
5. **The accounts,** in the frame's order: Academic consensus; Official position of India, of Pakistan and of the
   United Kingdom, each dated; then the Punjabi, Sindhi, Muhajir, Hindu and Sikh accounts, each under
   "`<Community>`'s own account". All are open. All have the same type size and the same form. Each has its sources
   directly under it.
6. **The tension card:** "How many died in 1947, and how many in 1971", with its readings on 1947. Each count stands
   with who counted and how. No reading is marked as right.
7. **The words that people use.** The frame's list of words that belong to those who use them, each with who uses
   it.
8. **The way out:** one line to a calmer page.

**What the page does not show.** No photograph of the dead, the wounded or the detained, the trains and camps
included. No picture as decoration. No preview card with a picture. No verdict.

**Where an armed group took part.** The page says "an armed group" or "militants", or "armed Baloch groups" where the
frame gives those words. It says what was done, where, when and to whom. The museum's one public sentence about this
stands on `/about/method/`: "This museum names an armed group of the modern period only if it became a government, an
army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations
holds it. For every other group it tells what was done, where, when and to whom."

**How they leave.** Three ways, and none is a jump. The way out leads to the page of the place, where all its ages
stand. The head line leads to the land or the age. The header is the same as on every page. The visitor is never
sent from one quiet page straight to another as the only way on.

**A quiet page exists only after a second reader has read it.** Until then no link leads to it. A page that names
the subject shows its name without a link.

**A page that touches Kashmir** carries this note in its margin, also when it is not a quiet page: "The final status
of Jammu and Kashmir has not been agreed". Each map carries the same note, draws no border line (decision E30 of the
engine), and names three parts in the frame's words: the part that Pakistan administers, the part that India
administers and the part that China administers.

## 5. Journeys between museums

A shared subject has one home museum. The registry names it.

### 5.1 Out, to a subject's home

The Umayyad Caliphate has its home in the museum of Syria, and Pakistan has a short record of it.

1. `/age/<slug>/`: the visitor reads about Arab Sindh and Multan and chooses the caliphate under "States of this
   age".
2. `/state/<slug>/`: the short record gives its name, its years and one paragraph on what it did on this land.
3. `/state/<slug>/`: the margin says "The full text is at the museum of Syria", with a link to
   `https://syria.islam.museum/state/<slug>/`.
4. The visitor goes there, or follows **The last note** and stays.

**If that museum is not live,** the line and the link are both absent. The short record is complete without them.
The build reads from the registry which museums are live.

### 5.2 In, from a sister

The Mughal Empire has its home here.

1. A sister's page names the empire and links to `https://pakistan.islam.museum/state/<slug>/`.
2. `/state/<slug>/`: the visitor lands on a record page, as in section 1.2. The first screen says what it is, where
   and when.
3. `/state/<slug>/`: a marked word shows the visitor how this museum works.
4. `/place/lahore/`: the visitor chooses the city from the connected records and is inside the museum.

A sister may use the class word for an age, a land or a language, for example `/period/<slug>/`. That address leads
to the museum's own page by a permanent redirect.

**A record that islam.museum owns** is shown here read-only, with a link back to it in the margin.

## 6. What the museum never asks of a visitor

- **No account.** Nothing is kept behind a sign-in.
- **No cookie banner.** The museum sets no cookies, so it has nothing to ask.
- **No tracking.** The browser itself looks up what a visitor types. The typed name stands in the address of the
  page (`/search/#q=<name>`), and the museum makes no list of such names. The two names chosen on `/between/` go to
  the museum's own graph service, and the page says so. The theme is stored on the device alone.
- **No AI at run time.** Texts are written and checked before they are published. The page says who wrote them, and
  "How the pages are written" says that AI agents built the museum under the direction of the founder of islam.museum.
- **No dead end.** Every page ends with **The last note**: one to three links that say in words what stands at the
  other end. An empty list, a wrong address and a service that is away each have a way on as well.
- **No knowledge of the idea.** A visitor who never learns what the margin or the seals mean can still read every
  page.
