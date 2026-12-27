// Naqsh, the museum of Pakistan: what the engine needs to know of its site, and the order in which its pages are written.
// The look is the museum's own (site/design.json, docs/engineering/04-design-system.md); no colour is typed here.
import type { Museum } from '#engine/site/kit/museum.ts';
import { agePages, homePage, landingPages, landPages, storyPages } from './templates/landings.ts';
import { namesPages } from './templates/lists.ts';
import { CLASS_INDEX, recordPages } from './templates/records.ts';
import { LOOK } from './templates/shell.ts';
import { aboutPages, betweenPage, findPage, mapPage, notFoundPage } from './templates/tools.ts';

const museum: Museum = {
  styles: { sheet: ['tokens.css', 'fonts.css', 'fallback.css', 'base.css', 'pages.css'] },
  firstFonts: LOOK.firstFonts,
  engineScripts: ['theme.js', 'search-keys.js', 'search-text.js'],
  themeColour: LOOK.themeColour,
  classIndex: CLASS_INDEX,
  // An age and a language stand at an address of the museum's own (site/design.json, "own"). A province or territory
  // keeps the address of its class, /area/<slug>/ (docs/engineering/decisions.md, D13).
  standsFor: {
    period: (r) => `/age/${r.slug}/`,
    topic: (r) => (r.kind === 'language' ? `/tongue/${r.slug}/` : null),
  },
  llms: () => 'Naqsh sets each page as a text with its commentary in the margin. A place is told age by age; an age is told land by land; every name stands in its own script beside the English one, from a cited source. Letters go to pakistan@islam.museum; how to volunteer stands at /about/volunteer/ and how to give at /about/donate/.',
  pages(ctx) {
    homePage(ctx);
    landingPages(ctx);
    agePages(ctx);
    landPages(ctx);
    recordPages(ctx);
    storyPages(ctx);
    namesPages(ctx);
    findPage(ctx);
    mapPage(ctx);
    betweenPage(ctx);
    aboutPages(ctx);
    notFoundPage(ctx);
  },
};

export default museum;
