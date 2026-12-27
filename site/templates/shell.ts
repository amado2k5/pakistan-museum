// The frame of every page of Naqsh: the skip link, the header, the head line, the leaf with its text and its margin,
// the notes, the sources, the last note and the footer (docs/engineering/03-information-architecture.md, section 2.0).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { config, family } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { head, type HeadOpts } from '#engine/site/kit/head.ts';
import { sourceLine } from '#engine/site/kit/parts.ts';
import type { SourceRow } from '#engine/site/kit/views.ts';
import { h, join as joined, raw, type Raw } from '#engine/site/lib/html.ts';
import { dataTermsLine, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import type { Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';

/** site/design.json: the colours of the frame of the browser, the header words and the move words are read from it. */
export const DESIGN = JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8')) as {
  header: string[]; field: string; moves: string[]; words: { kept: string; footer: string[]; made: [string, string] };
  themes: Record<'light' | 'dark', { tokens: Record<string, string> }>;
};
export const LOOK = {
  firstFonts: ['Naqsh Text'],
  themeColour: { dark: DESIGN.themes.dark.tokens.ground!, light: DESIGN.themes.light.tokens.ground! },
} as const;

/** The header words with their addresses, in the order of the design. */
export const PARTS: readonly (readonly [word: string, url: string])[] = DESIGN.header.map((word, i) => [word, ['/place/', '/age/', '/person/', '/object/', '/tongue/'][i]!] as const);
const FOOT: readonly (readonly [word: string, url: string])[] = DESIGN.words.footer.map((word, i) => [word, ['/about/', '/about/sources/', '/about/data/'][i]!] as const);

/** The address for letters to the museum: questions, comments, concerns, outreach and volunteering. */
export const EMAIL = `${config().country.slug}@islam.museum`;
export const mailLink = (): Raw => h`<a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>`;

/** The ways to help that stand on every page, after the words of the header and in the footer. */
export const HELP = [
  { key: 'volunteer', href: '/about/volunteer/' },
  { key: 'shop', href: 'https://shop.islam.museum/' },
  { key: 'donate', href: '/about/donate/' },
] as const;
const outside = (href: string): Raw | '' => (href.startsWith('/') ? '' : raw(' rel="external"'));
/** `url` marks the page itself in the header; the footer is the same on every page and marks nothing. */
const helpLinks = (url?: string): Raw[] => HELP.map((x) => h`<li><a href="${x.href}"${outside(x.href)}${x.href === url ? raw(' aria-current="page"') : ''}>${t(`help.${x.key}`)}</a></li>`);
/** The ways to help as rows, each with one line about it. */
export const helpRows = (keys: readonly (typeof HELP)[number]['key'][]): Raw => h`<ul class="rows">${HELP.filter((x) => keys.includes(x.key)).map((x) => h`<li><a href="${x.href}"${outside(x.href)}>${t(`help.${x.key}`)}</a> <span class="desc">${t(`help.${x.key}.desc`)}</span></li>`)}</ul>`;

/** The emblem of the museum. The name of the museum always stands beside it as text, so it is decoration and has no words of its own. */
export const emblem = (size: number, cls = 'emblem', late = false): Raw => h`<img class="${cls}" src="/emblem.svg" alt="" width="${size}" height="${size}"${late ? raw(' loading="lazy"') : ''}>`;

export type Link = { href: string; text: string | Raw; says?: string };
export type PageOpts = HeadOpts & { scripts?: readonly string[] };

/** A whole page around the content of `<main>`. */
export function page(store: Store, o: PageOpts, body: Raw): string {
  const { title, lang } = config();
  const { parent, sisters } = family();
  return h`<!doctype html>
<html lang="${lang}" dir="ltr">
<head>
${head(LOOK, { early: ['/assets/theme.js'], ...o })}
</head>
<body>
<a class="skip" href="#main">${t('site.skip')}</a>
<header class="site-head"><a class="site-name" href="/" aria-label="${t('site.home', title)}">${emblem(36)}<span>${title}</span></a>
<nav aria-label="${t('nav.label')}"><ul>${PARTS.map(([word, href]) => h`<li><a href="${href}"${o.url === href ? raw(' aria-current="page"') : ''}>${word}</a></li>`)}</ul><ul class="help">${helpLinks(o.url)}</ul></nav>
<form class="lookup" action="/search/" role="search" aria-label="${DESIGN.field}" data-lookup><label for="lookup-field">${DESIGN.field}</label> <input id="lookup-field" type="search" autocomplete="off" spellcheck="false"> <button type="submit">${t('find.button')}</button></form>
<a class="lookup-link" href="/search/">${DESIGN.field}</a></header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-foot">${emblem(44, 'emblem', true)}<nav aria-label="${t('foot.museum')}"><ul>${FOOT.map(([word, href]) => h`<li><a href="${href}">${word}</a></li>`)}${helpLinks()}</ul></nav>
<div class="themes" role="group" aria-label="${t('switch.theme')}" data-themes><button type="button" data-theme-to="">${t('switch.theme.device')}</button><button type="button" data-theme-to="light">${config().themes.light}</button><button type="button" data-theme-to="dark">${config().themes.dark}</button></div>
<nav aria-label="${t('foot.family')}"><ul><li><a href="${parent.url}" rel="external">${parent.name}</a></li>${sisters.map((s) => h`<li><a href="${s.url}" rel="external">${s.name}</a></li>`)}</ul></nav>
<p class="foot-line">${t('foot.line', textLicence(), dataTermsLine(store))}</p></footer>
${['/assets/site.js', ...(o.scripts ?? [])].map((s) => h`<script type="module" src="${s}"></script>`)}
</body>
</html>
`.s;
}

/** The head line: what the page belongs to. Each part is a link, and the page itself is not in it. */
export const headLine = (parts: readonly Link[]): Raw | '' => (parts.length
  ? h`<nav class="headline" aria-label="${t('headline.label')}"><ol>${parts.map((p) => h`<li><a href="${p.href}">${p.text}</a></li>`)}</ol></nav>` : '');

/** The last note: one to three links onward, each with what stands at the other end. */
export const lastNote = (links: readonly (Link | undefined)[]): Raw | '' => {
  const list = links.filter((l): l is Link => Boolean(l)).slice(0, 3);
  return list.length ? h`<nav class="last-note" aria-labelledby="h-last"><h2 id="h-last">${t('last.title')}</h2><ul>${list.map((l) => h`<li><a href="${l.href}">${l.text}</a>${l.says ? h` <span class="says">${l.says}</span>` : ''}</li>`)}</ul></nav>` : '';
};

/** The sources of a page with their numbers, and how to cite the page. */
export function sources(list: readonly SourceRow[], citeName: string, url: string): Raw {
  return h`<section class="sources" aria-labelledby="h-sources"><h2 id="h-sources">${t('rec.sources')}</h2>${list.length ? h`<p class="small">${t('rec.sources.intro')}</p><ol>${list.map(sourceLine)}</ol>` : ''}
<h3>${t('rec.cite')}</h3><p class="small">“${citeName}${/[.!?]$/.test(citeName) ? '' : '.'}” <cite>${config().title}</cite>. <span class="address">${origin()}${url}</span></p></section>`;
}

export type Leaf = {
  /** The kind in small letters, above the name. */
  kind?: string | Raw;
  title: string | Raw;
  /** The emblem of the museum, large above the name: on About, Volunteer and Donate. */
  emblem?: boolean;
  /** What stands directly under the name: the dates, the keeper of a thing. */
  under?: (Raw | string)[];
  /** "In its own tongue": it stands under the name on a phone and in the inner margin on a wide screen. */
  tongue?: Raw | '';
  /** The text, inside the double rule. */
  text: Raw | '';
  /** Margin blocks of the outer side (seals, the lines of the notes, cards) and of the inner side (facts). */
  outer?: (Raw | '')[];
  inner?: (Raw | '')[];
  /** The page's own blocks under the text. */
  more?: (Raw | '')[];
  /** What follows the leaf: the notes at the foot, the sources, the last note. */
  after?: (Raw | '')[];
  tone?: string;
  /** A word of the style sheet for the form of the page: "story", "framed". */
  form?: string;
  where?: readonly Link[];
};

const some = (list: (Raw | '')[] | undefined): Raw[] => (list ?? []).filter((x): x is Raw => x !== '' && x.s !== '');

/**
 * The leaf: the name, the ruled text and its margin. In the file the text comes before its margin; the name in each tongue
 * belongs to the name and stands with it.
 */
export function leaf(o: Leaf): Raw {
  const [inner, outer, more] = [some(o.inner), some(o.outer), some(o.more)];
  const under = (o.under ?? []).filter((u) => u !== '' && (typeof u === 'string' || u.s !== ''));
  return h`${headLine(o.where ?? [])}<article class="leaf${o.form ? ` leaf-${o.form}` : ''}"${o.tone ? raw(` data-tone="${o.tone}"`) : ''}>
<div class="leaf-name">${o.emblem ? emblem(112, 'emblem-large') : ''}${o.kind ? h`<p class="kind">${o.kind}</p>` : ''}<h1>${o.title}</h1>${under.map((u) => h`<p class="under">${u}</p>`)}</div>
${o.tongue ? h`<aside class="margin tongue" aria-label="${t('tongue.title')}">${o.tongue}</aside>` : ''}
${o.text ? h`<div class="text">${o.text}</div>` : ''}
${outer.length ? h`<aside class="margin outer" aria-label="${t('margin.outer')}">${outer}</aside>` : ''}
${more.length ? h`<div class="more">${more}</div>` : ''}
${inner.length ? h`<aside class="margin inner" aria-label="${t('margin.inner')}">${inner}</aside>` : ''}
</article>${some(o.after)}`;
}

/** A block of the margin with its small heading. */
export const block = (title: string, body: Raw | '', id?: string): Raw | '' => (body === '' || body.s === '' ? '' : h`<section class="block"${id ? raw(` aria-labelledby="${id}"`) : ''}><h2${id ? raw(` id="${id}"`) : ''}>${title}</h2>${body}</section>`);

/** The form with the field "Type a name" inside a page: it leads to the page of the names. */
export const lookup = (id: string): Raw => h`<form class="lookup-own" action="/search/" data-lookup><label for="${id}">${DESIGN.field}</label> <input id="${id}" type="search" autocomplete="off" spellcheck="false"> <button type="submit">${t('find.button')}</button></form>`;

export { joined };
