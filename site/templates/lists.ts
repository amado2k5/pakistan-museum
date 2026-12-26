// The names from A to Z: the classes, the letters of one class, one letter, one kind
// (docs/engineering/03-information-architecture.md, section 2.22). These pages hold every record without a script.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { azView, type ListPage } from '#engine/site/kit/views.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital, kindLabel } from '#engine/site/lib/labels.ts';
import { byImportance, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { claim, classWord, rowItem } from './parts.ts';
import { CLASS_INDEX, CLASS_ORDER, listPages } from './records.ts';
import { block, DESIGN, lastNote, leaf, page, type Link } from './shell.ts';

/** The landing page that gathers each class (section 3.1). */
const LANDING: Record<string, number> = { place: 0, monument: 0, route: 0, state: 1, event: 1, person: 2, group: 2, object: 3, holder: 3, work: 3, topic: 3 };
const landingOf = (cls: string): Link => (cls in LANDING
  ? { href: ['/place/', '/age/', '/person/', '/object/', '/tongue/'][LANDING[cls]!]!, text: DESIGN.header[LANDING[cls]!]!, says: t('last.landing') }
  : { href: '/about/sources/', text: DESIGN.words.footer[1]!, says: t('last.sources') });

export const namesTitle = (cls: string): string => t('names.of', capital(classWord(cls, true)));

/** The classes as links to their names from A to Z. `first` puts one class before the others. */
export function classLinks(store: Store, first?: string, without?: string): Raw {
  const order = [...(first ? [first] : []), ...CLASS_ORDER.filter((c) => c !== first)].filter((c) => c !== without);
  return h`<ul class="plain-list class-links">${order.map((c) => h`<li><a href="${CLASS_INDEX[c]!}">${namesTitle(c)}</a></li>`)}</ul>`;
}

const pager = (p: ListPage): Raw | '' => (p.pages < 2 ? '' : h`<nav class="pager" aria-label="${t('list.pages')}"><p>${t('list.page', p.n, p.pages)}</p><ul>${p.prev ? h`<li><a rel="prev" href="${p.prev}">${t('list.prev')}</a></li>` : ''}${
  p.numbers.map((x) => (x ? h`<li><a href="${x.url}"${x.n === p.n ? raw(' aria-current="page"') : ''}>${x.n}</a></li>` : h`<li aria-hidden="true">…</li>`))}${p.next ? h`<li><a rel="next" href="${p.next}">${t('list.next')}</a></li>` : ''}</ul></nav>`);

export function namesPages(ctx: Ctx): void {
  const { store } = ctx;
  const where: Link[] = [{ href: '/names/', text: t('names.title') }];

  ctx.page('/names/', page(store, { url: '/names/', title: t('names.title'), desc: t('names.desc') }, leaf({
    where: [{ href: '/', text: ctx.config.title }], title: t('names.title'), text: h`<p>${t('names.text')}</p>`,
    more: [h`<ul class="rows">${CLASS_ORDER.map((c) => { const n = store.byClass.get(c)?.length ?? 0; return h`<li><a href="${CLASS_INDEX[c]!}">${namesTitle(c)}</a> <span class="meta">${n ? claim(n, `records:${c}`) : t('seal.empty')}</span></li>`; })}</ul>`],
    outer: [block(t('names.elsewhere'), h`<ul class="plain-list"><li><a href="/age/">${DESIGN.header[1]!}</a></li><li><a href="/place/">${DESIGN.header[0]!}</a></li><li><a href="/story/">${t('stories.title')}</a></li></ul>`)],
    after: [lastNote([{ href: CLASS_INDEX.place!, text: namesTitle('place'), says: t('last.names') }, { href: '/search/', text: DESIGN.field, says: t('last.field') }])],
  })), { family: 'names' });

  for (const cls of CLASS_ORDER) {
    const base = CLASS_INDEX[cls]!;
    const items: R[] = store.byClass.get(cls) ?? [];
    const title = namesTitle(cls);
    const az = azView(store, { base, items, featured: [...items].sort(byImportance).slice(0, 8) });
    const kinds = [...Map.groupBy(items, (r) => r.kind)].sort(([a], [b]) => (a < b ? -1 : 1));
    const kindTitle = (k: string) => capital(kindLabel(store, { cls, kind: k }, true));
    const others = block(t('names.others'), classLinks(store, undefined, cls));
    const letters = az.letters.length ? h`<nav class="letters" aria-label="${t('names.letters')}"><ul>${az.letters.map((l) => h`<li><a href="${l.url}">${l.letter.toUpperCase()}</a> <span class="meta">${claim(l.count, `records:${cls}:letter:${l.letter}`)}</span></li>`)}</ul></nav>` : '';
    ctx.page(base, page(store, { url: base, title, desc: t('names.class.desc', classWord(cls, true)) }, leaf({
      where, title, text: items.length ? '' : h`<p>${t('cls.none', classWord(cls))}</p>`,
      more: [letters,
        az.featured.length ? h`<section class="group"><h2>${t('names.known')}</h2><ul class="rows">${az.featured.map((r) => rowItem(r))}</ul></section>` : '',
        kinds.length > 1 ? h`<section class="group"><h2>${t('names.kinds')}</h2><ul class="plain-list">${kinds.map(([k, list]) => h`<li><a href="${base}kind/${k}/">${kindTitle(k)}</a> <span class="meta">${claim(list.length, `records:${cls}:kind:${k}`)}</span></li>`)}</ul></section>` : ''],
      outer: [others],
      after: [lastNote([az.letters[0] ? { href: az.letters[0].url, text: t('names.letter', capital(classWord(cls, true)), az.letters[0].letter.toUpperCase()), says: t('last.firstLetter') } : undefined, landingOf(cls)])],
    })), { family: 'names' });

    az.letters.forEach((l, i) => {
      const next = az.letters[i + 1];
      const full = t('names.letter', capital(classWord(cls, true)), l.letter.toUpperCase());
      for (const p of l.pages) {
        const name = p.n > 1 ? t('list.titled', full, p.n) : full;
        ctx.page(p.url, page(store, { url: p.url, title: name, desc: t('names.letter.desc', classWord(cls, true), l.letter.toUpperCase()) }, leaf({
          where: [...where, { href: base, text: title }], title: full,
          text: '', more: [h`<ul class="rows">${p.rows.map((r) => rowItem(r))}</ul>`, pager(p)], outer: [block(t('names.letters'), letters)],
          after: [lastNote([next ? { href: next.url, text: t('names.letter', capital(classWord(cls, true)), next.letter.toUpperCase()), says: t('last.nextLetter') } : undefined, landingOf(cls)])],
        })), { family: 'names' });
      }
    });

    if (kinds.length > 1 || cls === 'object') for (const [k, list] of kinds) listPages(ctx, {
      family: 'names', base: `${base}kind/${k}/`, title: t('names.kind', capital(classWord(cls, true)), kindTitle(k).toLowerCase()), items: [...list].sort(byImportance),
      where: [...where, { href: base, text: title }], last: [{ href: base, text: title, says: t('last.names') }, landingOf(cls)],
    });
  }
}
