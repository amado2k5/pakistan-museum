// The pages of the records: a place, a thing, a language, a holder, a source, a framed subject, and the record with
// its margin for every other class (docs/engineering/03-information-architecture.md, sections 2.11 to 2.21).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { config, country } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { tensionView } from '#engine/site/kit/frames.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { cites, name } from '#engine/site/kit/parts.ts';
import { listView, recordView, rowOf, sourceRows, type Group, type ListPage, type RecordView, type RowOpts } from '#engine/site/kit/views.ts';
import { addressOf } from '#engine/site/lib/address.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital, museumNumber } from '#engine/site/lib/labels.ts';
import { licenceOf } from '#engine/site/lib/licence.ts';
import { Notes } from '#engine/site/lib/prose.ts';
import { byImportance, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { alsoWritten, classWord, facts, identifiers, kashmirNote, link, mark, notesOf, rowItem, rows, seal, sealRow, tongue } from './parts.ts';
import { block, DESIGN, lastNote, leaf, page, sources, type Link } from './shell.ts';

export const CLASS_INDEX: Record<string, string> = {
  period: '/age/', area: '/place/', story: '/story/',
  ...Object.fromEntries(['place', 'person', 'group', 'state', 'event', 'monument', 'route', 'object', 'work', 'topic', 'holder', 'source'].map((c) => [c, `/names/${c}/`])),
};
/** The order of the classes wherever a page lists records of several. */
export const CLASS_ORDER = ['state', 'person', 'group', 'place', 'monument', 'route', 'object', 'event', 'work', 'topic', 'holder', 'source'] as const;
export const VIEW = { classIndex: CLASS_INDEX, near: { km: 25, most: 6 }, groupCap: 8, groupOrder: ['i-ruler_of', 'o-ruler_of', 'i-capital_of', 'o-capital_of', ...CLASS_ORDER] } as const;
const KASHMIR = new Set(['area/azad-jammu-and-kashmir', 'area/gilgit-baltistan']);
const slugOf = (id: string): string => id.slice(id.indexOf('/') + 1);

/** The choices of single pages that the museum fixes in its own data. */
export const PAGES = JSON.parse(readFileSync(join(ROOT, 'site', 'data', 'pages.json'), 'utf8')) as { cards: Record<string, string[]>; home: { last: string[] }; between: [string, string][] };

/** The head line of a record: its land, the place that holds it, and its age with the seal. */
export function whereOf(store: Store, v: RecordView, quiet = false): Link[] {
  const out: Link[] = [];
  if (v.area && v.r.id !== v.area.id) out.push({ href: addressOf(v.area.id), text: v.area.label });
  for (const x of v.within) if (hasPage(store, x)) out.push({ href: x.url, text: x.label });
  const holder = (v.r.rel ?? []).filter((e) => ['located_in', 'made_in', 'found_at'].includes(e[0])).map((e) => store.byId.get(e[1])).find((x) => x && x.cls === 'place' && hasPage(store, x));
  if (holder && !v.within.includes(holder)) out.push({ href: holder.url, text: holder.label });
  if (v.chapter && v.r.id !== v.chapter.id) out.push({ href: addressOf(v.chapter.id), text: quiet ? v.chapter.label : h`${seal(v.chapter.id)}<span>${v.chapter.label}</span>` });
  if (!out.length) { const index = CLASS_INDEX[v.r.cls]; if (index) out.push({ href: index, text: capital(classWord(v.r.cls, true)) }); }
  return out;
}

/** The line and the account of a record, with its marked words. */
export function textOf(store: Store, v: RecordView, empty = ''): { text: Raw | ''; foot: Raw | ''; lines: Raw | '' } {
  const body = h`${v.desc ? h`<p class="lede">${v.desc}</p>` : ''}${v.tie ? h`<p>${t('rec.tie', country().name)} ${v.tie}</p>` : ''}${v.account ?? ''}${!v.desc && !v.account && empty ? h`<p>${empty}</p>` : ''}`;
  if (!body.s) return { text: '', foot: '', lines: '' };
  return mark(store, body, notesOf(v.r.id), v.r.id);
}

/** The tension cards that the museum sets on a page. A card that waits for its second reader leaves no trace. A framed page says itself that it gives no verdict (`verdict` false), so its cards do not say it again. */
export function cards(store: Store, id: string, verdict = true): Raw | '' {
  const notes = new Notes();
  const list = (PAGES.cards[id] ?? []).flatMap((slug) => tensionView(slug, notes) ?? []);
  if (!list.length) return '';
  const rowsOf = sourceRows(store, notes);
  return h`<section class="cards" aria-labelledby="h-cards"><h2 id="h-cards">${t('tension.title')}</h2>${list.map((c) => h`<section class="card" id="card-${c.slug}"><h3>${c.question}</h3><p><strong>${c.agreed.title}.</strong> ${c.agreed.text}</p><p><strong>${c.open.title}.</strong> ${c.open.text}</p><h4>${c.readings.title}</h4><ul class="readings">${c.readings.list.map((x) => h`<li><p class="label">${x.label}</p><p>${x.says}</p><p class="small">${t('note.source')} ${x.notes.map((n, i) => { const s = rowsOf[n - 1]!; return h`${i ? '; ' : ''}${s.url ? h`<a href="${s.url}">${s.label}</a>` : s.label}`; })}.</p></li>`)}</ul></section>`)}${verdict ? h`<p class="small">${list[0]!.verdict}</p>` : ''}</section>`;
}

/** The link to the museum of the family that owns a subject, when that museum is live. */
const home = (v: RecordView): Raw | '' => (v.home?.url ? block(t('home.title'), h`<p>${t('home.text.sister')} <a href="${v.home.url}" rel="external">${v.home.name}</a>.</p>`) : '');

/** The places and monuments that the map draws, the best known first: those with a page and a position that is not in doubt. */
export const onMap = (store: Store): R[] => [...(store.byClass.get('place') ?? []), ...(store.byClass.get('monument') ?? [])]
  .filter((r) => r.geo && hasPage(store, r) && !r.flags?.includes('doubtful-position')).sort(byImportance);
/** How many of them the list behind the map names for each land. */
export const MAP_ROWS = 8;
const named = new WeakMap<Store, Set<string>>();
/** The address of a record on the map. Only a record that the list behind the map names has a row there to lead to, so that the link holds without scripts too. */
function mapUrl(store: Store, r: R): string {
  let ids = named.get(store);
  if (!ids) { const drawn = onMap(store); ids = new Set(store.areas.flatMap((a) => drawn.filter((x) => x.area === a.id).slice(0, MAP_ROWS).map((x) => x.id))); named.set(store, ids); }
  return ids.has(r.id) ? `/map/#${r.id}` : '/map/';
}

/** The Kashmir note in the margin of a record that lies in one of the two lands. */
const inKashmir = (r: R): Raw | '' => (r.area && KASHMIR.has(r.area) ? kashmirNote() : '');

/** The groups of connected records, each with its first rows and the way to all of them. */
function groups(store: Store, v: RecordView, list: readonly Group[] = v.groups): Raw | '' {
  return list.length ? h`${list.map((g) => h`<section class="group"><h2>${g.title}</h2>${rows(store, g.shown, { from: v.r.id, cert: g.cert })}${g.rest ? h`<p><a href="${g.url}">${t('group.all', g.title.toLowerCase())}</a></p>` : ''}</section>`)}` : '';
}

const near = (store: Store, v: RecordView): Raw | '' => (v.near.length ? h`<section class="group"><h2>${t('rec.near')}</h2><ul class="rows">${v.near.map((x) => h`<li>${link(store, x.rec)} <span class="meta">${t('rec.near.km', x.km < 10 ? x.km.toFixed(1) : String(Math.round(x.km)))}</span></li>`)}</ul></section>` : '');

const pager = (p: ListPage): Raw | '' => (p.pages < 2 ? '' : h`<nav class="pager" aria-label="${t('list.pages')}"><p>${t('list.page', p.n, p.pages)}</p><ul>${p.prev ? h`<li><a rel="prev" href="${p.prev}">${t('list.prev')}</a></li>` : ''}${
  p.numbers.map((x) => (x ? h`<li><a href="${x.url}"${x.n === p.n ? raw(' aria-current="page"') : ''}>${x.n}</a></li>` : h`<li aria-hidden="true">…</li>`))}${p.next ? h`<li><a rel="next" href="${p.next}">${t('list.next')}</a></li>` : ''}</ul></nav>`);

export type ListInfo = { family: string; base: string; title: string; kind?: string; intro?: string; items: readonly R[]; where: Link[]; last: (Link | undefined)[]; top?: Raw | '' } & RowOpts;
/** The pages of one list of records: the rows and the numbered pages. */
export function listPages(ctx: Ctx, o: ListInfo): void {
  for (const p of listView(ctx.store, o)) {
    const title = p.pages > 1 && p.n > 1 ? t('list.titled', o.title, p.n) : o.title;
    ctx.page(p.url, page(ctx.store, { url: p.url, title, desc: o.intro ?? o.title }, leaf({
      where: o.where, ...(o.kind ? { kind: o.kind } : {}), title: o.title,
      text: o.intro ? h`<p>${o.intro}</p>` : '',
      more: [o.top ?? '', p.rows.length ? h`<ul class="rows">${p.rows.map((r) => rowItem(r))}</ul>` : h`<p>${t('list.empty')}</p>`, pager(p)],
      after: [lastNote(o.last)],
    })), { family: o.family });
  }
}

/** The full list of each group of connections that the page of a record cuts short. */
function groupLists(ctx: Ctx, v: RecordView): void {
  const cut = v.groups.filter((g) => g.rest);
  cut.forEach((g, i) => listPages(ctx, {
    family: 'group', base: g.url, title: t('group.title', g.title, v.title), intro: t('group.intro', g.title.toLowerCase(), v.title), items: g.list, from: v.r.id, cert: g.cert,
    where: [{ href: v.r.url, text: v.title }], last: [{ href: v.r.url, text: v.title, says: t('last.record') }, cut[i + 1] ? { href: cut[i + 1]!.url, text: cut[i + 1]!.title, says: t('last.group') } : undefined],
  }));
}

/** The ways on from a record: its neighbours in time or in its list, and the place that it belongs to. */
function ways(store: Store, v: RecordView): (Link | undefined)[] {
  const seen = (x: R | undefined, says: string): Link | undefined => (x && hasPage(store, x) ? { href: x.url, text: x.label, says } : undefined);
  const place = (v.r.rel ?? []).map((e) => store.byId.get(e[1])).find((x) => x && x.cls === 'place' && hasPage(store, x));
  return [seen(v.earlier, t('last.earlier')), seen(v.later, t('last.later')), ...(v.way ? [seen(v.way.prev, t('last.prev')), seen(v.way.next, t('last.next'))] : []), seen(place, t('last.place')),
    v.chapter && v.r.id !== v.chapter.id ? { href: addressOf(v.chapter.id), text: v.chapter.label, says: t('last.age') } : undefined].filter(Boolean);
}

/** The first language of the country that the museum sets in its own face (`scripts` of museum.json): Urdu. */
const OWN_TONGUE: string = config().scripts[0]!.lang;
/** The name of a record in that language, as the source of the name gives it; nothing where no source gives one. */
const ownName = (v: RecordView): Raw | '' => { const n = v.forms.find((f) => f.lang === OWN_TONGUE); return n ? h`<span class="own-name">${name(n.text, n.lang)}</span>` : ''; };
/** What stands under the name. Where "In its own tongue" is closed, the name in Urdu stands here, so that nobody has to open a list to read it. */
const under = (v: RecordView, own = true): (Raw | string)[] => [own ? ownName(v) : '', v.when, ...v.remarks];
const write = (ctx: Ctx, v: RecordView, family: string, title: string, body: Raw, desc = v.description): void => {
  ctx.page(v.r.url, page(ctx.store, { url: v.r.url, title, desc, jsonLd: v.jsonLd, ...(v.card ? { card: v.card } : {}) }, body), { family });
  groupLists(ctx, v);
};

/** Page type 15: a record with its margin. */
function plainRecord(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const said = textOf(store, v);
  write(ctx, v, 'record', v.fullTitle, leaf({
    where: whereOf(store, v), kind: v.kind, title: v.title, under: under(v), tongue: tongue(v, false), text: said.text,
    outer: [said.lines, inKashmir(v.r), home(v)], more: [groups(store, v), v.r.cls === 'monument' ? near(store, v) : '', cards(store, v.r.id)],
    inner: [block(t('margin.facts'), facts(v)), alsoWritten(v), identifiers(v)],
    after: [said.foot, sources(v.sources, v.citeName, v.r.url), lastNote(ways(store, v))],
  }));
}

/** The records that are tied to a place itself, by an edge from them or to them. */
export function tiedTo(store: Store, r: R): R[] {
  const ids = new Set([...r.inb.map((e) => e[1]), ...(r.rel ?? []).map((e) => e[1])]);
  return [...ids].map((id) => store.byId.get(id)).filter((x): x is R => Boolean(x) && !['period', 'area', 'media', 'source', 'story'].includes(x!.cls)).sort(byImportance);
}

/** Page type 11: a place, age by age. */
function placePage(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const tied = tiedTo(store, v.r);
  const byAge = Map.groupBy(tied.filter((x) => x.chapter && x.cls !== 'object'), (x) => x.chapter!);
  const things = tied.filter((x) => x.cls === 'object');
  const cert = new Map(v.groups.flatMap((g) => [...g.cert]));
  const said = textOf(store, v, t('place.bare', v.title));
  const seals = sealRow(store.chapters.map((c) => { const n = byAge.get(c.id)?.length ?? 0; return { chapter: c, ...(n ? { href: `#${slugOf(c.id)}` } : {}), says: n ? t(n === 1 ? 'seal.one' : 'seal.many', num(n)) : t('seal.empty') }; }));
  const ages = store.chapters.filter((c) => byAge.has(c.id)).map((c) => {
    const by = Map.groupBy(byAge.get(c.id)!, (x) => x.cls);
    return h`<section class="age-part" id="${slugOf(c.id)}" aria-labelledby="h-${slugOf(c.id)}"><h2 id="h-${slugOf(c.id)}">${seal(c.id)}<a href="${addressOf(c.id)}">${c.label}</a></h2>${CLASS_ORDER.filter((cls) => by.has(cls)).map((cls) => h`<h3>${capital(classWord(cls, true))}</h3>${rows(store, by.get(cls)!, { from: v.r.id, cert })}`)}</section>`;
  });
  const most = [...byAge].sort((a, b) => b[1].length - a[1].length)[0]?.[0];
  write(ctx, v, 'place', v.fullTitle, leaf({
    where: whereOf(store, v), kind: v.kind, title: v.title, under: under(v, false), tongue: tongue(v, true), text: said.text,
    outer: [block(t('place.seals'), seals), said.lines],
    more: [...ages, things.length ? h`<section class="group"><h2>${t('place.things')}</h2>${rows(store, things, { from: v.r.id, cert })}</section>` : '', near(store, v)],
    inner: [block(t('margin.facts'), facts(v)), alsoWritten(v), identifiers(v), block(t('map.title'), h`<p><a href="${mapUrl(store, v.r)}">${t('place.onMap')}</a></p>`)],
    after: [said.foot, sources(v.sources, v.citeName, v.r.url), lastNote([
      v.near[0] ? { href: v.near[0].rec.url, text: v.near[0].rec.label, says: t('last.near') } : undefined,
      v.area ? { href: addressOf(v.area.id), text: v.area.label, says: t('last.land') } : undefined,
      most ? { href: addressOf(most), text: store.byId.get(most)!.label, says: t('last.ageHere') } : undefined])],
  }));
}

/** Page type 14: a thing, where it comes from and where it is kept. */
function objectPage(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const said = textOf(store, v);
  const to = (preds: string[]) => v.groups.filter((g) => preds.some((p) => g.key === `o-${p}`));
  const from = to(['made_in', 'found_at']);
  const keeper = to(['held_by']);
  const rest = v.groups.filter((g) => !from.includes(g) && !keeper.includes(g));
  const holder = keeper[0]?.list[0];
  const number = museumNumber(v.r);
  const kept = holder ? DESIGN.words.kept.replace('<holder>', holder.label).replace('<city>', String(holder.facts?.find((f) => f.k === 'city')?.v ?? '')).replace(/, $/, '') : '';
  const told = (k: string) => /^provenance/i.test(k);
  const provenance = v.facts.filter((f) => told(f.key) || told(f.label));
  const sameAge = (store.byClass.get('object') ?? []).find((x) => x !== v.r && x.chapter === v.r.chapter && hasPage(store, x));
  write(ctx, v, 'object', v.fullTitle, leaf({
    where: whereOf(store, v), kind: v.kind, title: v.title, under: [ownName(v), v.when, kept ? h`${kept}${number ? h` <span class="meta">${number}</span>` : ''}` : '', ...v.remarks], tongue: tongue(v, false),
    text: said.text, outer: [said.lines, inKashmir(v.r), home(v)],
    more: [
      from.length ? h`<section class="group"><h2>${t('object.from')}</h2>${from.map((g) => h`<h3>${g.title}</h3>${rows(store, g.shown, { from: v.r.id, cert: g.cert })}`)}</section>` : '',
      holder ? h`<section class="group"><h2>${t('object.kept')}</h2>${rows(store, [holder], { from: v.r.id })}${provenance.length ? h`<h3>${t('object.provenance')}</h3><ol class="plain-list">${provenance.map((f) => h`<li>${f.parts.map((p) => h`${p.text}${cites(p.note)}`)}</li>`)}</ol>` : ''}</section>` : '',
      groups(store, v, rest), cards(store, v.r.id)],
    inner: [block(t('margin.facts'), facts(v, (k) => told(k) || provenance.some((f) => f.key === k))), alsoWritten(v), identifiers(v), v.credits.length ? block(t('rec.licence'), h`${v.credits.map((c) => h`<p>${c.text}</p>`)}`) : ''],
    after: [said.foot, sources(v.sources, v.citeName, v.r.url), lastNote([
      from[0]?.list[0] && hasPage(store, from[0].list[0]) ? { href: from[0].list[0].url, text: from[0].list[0].label, says: t('last.from') } : undefined,
      sameAge ? { href: sameAge.url, text: sameAge.label, says: t('last.sameAge') } : undefined,
      holder && hasPage(store, holder) ? { href: holder.url, text: holder.label, says: t('last.holder') } : undefined])],
  }));
}

/** Page type 16: a holder, and what it holds from this land. */
function holderPage(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const held = v.groups.find((g) => g.key === 'i-held_by');
  const things = held?.list ?? [];
  const byAge = Map.groupBy(things.filter((x) => x.chapter), (x) => x.chapter!);
  const spots = [...new Set(things.flatMap((x) => (x.rel ?? []).filter((e) => e[0] === 'made_in' || e[0] === 'found_at').map((e) => e[1])))].map((id) => store.byId.get(id)).filter((x): x is R => Boolean(x));
  const said = textOf(store, v);
  const fact = (k: string) => String(v.r.facts?.find((f) => f.k === k)?.v ?? '');
  write(ctx, v, 'holder', t('holder.titled', v.title), leaf({
    where: whereOf(store, v), kind: v.kind, title: v.title, under: [[fact('city'), fact('country')].filter(Boolean).join(', ')], tongue: tongue(v, false), text: said.text,
    outer: [said.lines],
    more: [
      h`<section class="group"><h2>${t('holder.holds')}</h2>${held ? h`<p>${t(things.length === 1 ? 'holder.one' : 'holder.many', num(things.length))}</p>${rows(store, held.shown, { from: v.r.id, cert: held.cert })}${held.rest ? h`<p><a href="${held.url}">${t('group.all', classWord('object', true))}</a></p>` : ''}` : h`<p>${t('holder.none')}</p>`}</section>`,
      byAge.size ? h`<section class="group"><h2>${t('holder.byAge')}</h2>${sealRow(store.chapters.filter((c) => byAge.has(c.id)).map((c) => ({ chapter: c, href: addressOf(c.id), says: t(byAge.get(c.id)!.length === 1 ? 'holder.one' : 'holder.many', num(byAge.get(c.id)!.length)) })))}</section>` : '',
      spots.length ? h`<section class="group"><h2>${t('holder.bySpot')}</h2>${rows(store, spots)}</section>` : ''],
    inner: [block(t('margin.facts'), facts(v, (k) => k === 'city' || k === 'country')), identifiers(v)],
    after: [said.foot, sources(v.sources, v.citeName, v.r.url), lastNote([
      things[0] && hasPage(store, things[0]) ? { href: things[0].url, text: things[0].label, says: t('last.thing') } : undefined,
      spots[0] && hasPage(store, spots[0]) ? { href: spots[0].url, text: spots[0].label, says: t('last.spot') } : undefined])],
  }), `${[fact('city'), fact('country')].filter(Boolean).join(', ')}. ${v.description}`);
}

/** Page type 17: a source, its terms and what rests on it. */
function sourcePage(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const resting = [...store.byId.values()].filter((x) => x !== v.r && x.cls !== 'media' && x.cls !== 'source' && x.src.some((s) => s.id === v.r.id)).sort(byImportance);
  const lic = licenceOf(store, v.r);
  const cap = VIEW.groupCap;
  const all = `${v.r.url}rests-on-it/`;
  const said = textOf(store, v);
  write(ctx, v, 'source', v.fullTitle, leaf({
    where: whereOf(store, v), kind: v.kind, title: name(v.title), under: under(v), tongue: tongue(v, false), text: said.text,
    outer: [said.lines],
    more: [
      h`<section class="group"><h2>${t('source.terms')}</h2><p>${lic ? (lic.url ? h`<a href="${lic.url}" rel="external">${lic.label}</a>` : lic.label) : t('source.terms.none')}</p></section>`,
      h`<section class="group"><h2>${t('source.rests')}</h2>${resting.length ? h`${rows(store, resting.slice(0, cap))}${resting.length > cap ? h`<p><a href="${all}">${t('group.all', t('source.rests').toLowerCase())}</a></p>` : ''}` : h`<p>${t('source.rests.none')}</p>`}</section>`],
    inner: [block(t('margin.facts'), facts(v)), identifiers(v), v.r.page ? block(t('source.original'), h`<p><a href="${v.r.page}" rel="external">${t('src.see')}</a></p>`) : ''],
    after: [said.foot, sources(v.sources, v.citeName, v.r.url), lastNote([{ href: '/about/sources/', text: DESIGN.words.footer[1]!, says: t('last.sources') },
      resting[0] && hasPage(store, resting[0]) ? { href: resting[0].url, text: resting[0].label, says: t('last.rests') } : undefined])],
  }));
  if (resting.length > cap) listPages(ctx, { family: 'group', base: all, title: t('group.title', t('source.rests'), v.title), items: resting, where: [{ href: v.r.url, text: v.title }], last: [{ href: v.r.url, text: v.title, says: t('last.record') }] });
}

/** Page type 12: a language of the land. */
function tonguePage(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const lang = String(v.r.facts?.find((f) => f.k === 'ISO 639-1')?.v ?? '');
  const own = v.r.names?.find((n) => n.lang === lang);
  const nameLimit = 100;
  const words = lang ? [...store.byId.values()].filter((x) => x !== v.r && x.cls !== 'media' && x.cls !== 'source' && hasPage(store, x) && x.names?.some((n) => n.lang === lang)).sort(byImportance) : [];
  const said = textOf(store, v);
  const others = (store.byClass.get('topic') ?? []).filter((x) => x.kind === 'language' && hasPage(store, x)).sort((a, b) => (a.sort < b.sort ? -1 : 1));
  const next = others[(others.indexOf(v.r) + 1) % others.length];
  const none = (what: string) => h`<p class="small">${t('tongue.none', what, v.title)}</p>`;
  write(ctx, v, 'tongue', v.fullTitle, leaf({
    where: [{ href: '/tongue/', text: DESIGN.header[4]! }], kind: v.kind, title: v.title, under: [own ? name(own.t, own.lang) : '', ...v.remarks], tongue: tongue(v, false), text: said.text,
    outer: [said.lines],
    more: [groups(store, v), none(t('tongue.poets')), none(t('tongue.verse')),
      words.length ? h`<section class="group"><h2>${t('tongue.words')}</h2><ul class="rows">${words.slice(0, nameLimit).map((x) => { const n = x.names!.find((y) => y.lang === lang)!; return h`<li>${name(n.t, n.lang)} <a href="${x.url}">${x.label}</a> <span class="meta">${rowOf(store, x).kind || classWord(x.cls)}</span></li>`; })}</ul>${words.length > nameLimit ? h`<p><a href="${DESIGN.lists}">${t('tongue.index')}</a></p>` : ''}</section>` : none(t('tongue.wordsOf'))],
    inner: [block(t('margin.facts'), facts(v)), alsoWritten(v), identifiers(v)],
    after: [said.foot, sources(v.sources, v.citeName, v.r.url), lastNote([next && next !== v.r ? { href: next.url, text: next.label, says: t('last.tongue') } : undefined, { href: '/tongue/', text: DESIGN.header[4]!, says: t('last.tongues') }])],
  }));
}

/** Page type 20: a subject under a frame. The kinds A, B and C are quiet; the others keep the usual frame and the same blocks. */
function framedPage(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const f = v.frame!;
  const q = v.quiet!;
  const quiet = ['A', 'B', 'C'].includes(f.kind);
  const half = Math.ceil(f.accounts.list.length / 2);
  const account = (a: (typeof f.accounts.list)[number]) => h`<section class="account"><h3>${a.label}</h3>${a.text}${a.notes.length ? h`<p class="account-sources">${t('account.sources')} ${a.notes.map((n, i) => { const s = v.sources[n - 1]; return s ? h`${i ? '; ' : ''}<a href="#src-${n}">${s.label}${s.loc ? `, ${s.loc}` : ''}</a>` : ''; })}</p>` : ''}</section>`;
  const body = h`${whereLine(store, v, quiet)}<article class="leaf leaf-framed" data-frame="${f.kind}"${quiet ? raw(` data-tone="${q.tone}"`) : ''}>
<div class="leaf-name"><p class="kind">${v.kind}</p><h1>${v.title}</h1>${ownName(v) ? h`<p class="under">${ownName(v)}</p>` : ''}${v.desc ? h`<p class="under">${v.desc}</p>` : ''}</div>
<div class="text"><section aria-labelledby="h-core"><h2 id="h-core">${f.core.title}</h2>${f.core.text}</section></div>
<section class="accounts accounts-first" aria-labelledby="h-accounts"><h2 id="h-accounts">${f.accounts.title}</h2><p class="order">${q.order}</p>${f.accounts.list.slice(0, half).map(account)}</section>
${f.accounts.list.length > half ? h`<div class="accounts accounts-second">${f.accounts.list.slice(half).map(account)}</div>` : ''}
<div class="more">${f.after ? h`<section class="gap" aria-labelledby="h-gap"><h2 id="h-gap">${t('frame.gap')}</h2>${f.after}</section>` : ''}<p class="small">${q.verdict}</p>${cards(store, v.r.id, false)}${f.written}${tongue(v, false)}${block(t('margin.facts'), facts(v))}${identifiers(v)}</div>
</article>${sources(v.sources, v.citeName, v.r.url)}<nav class="last-note way-out" aria-label="${t('quiet.wayOut')}"><p>${q.wayOut.text} <a href="${q.wayOut.href}">${q.wayOut.label}</a></p></nav>`;
  ctx.page(v.r.url, page(store, { url: v.r.url, title: v.fullTitle, desc: v.description, jsonLd: v.jsonLd }, body), { family: 'quiet' });
}
const whereLine = (store: Store, v: RecordView, quiet: boolean): Raw | '' => { const parts = whereOf(store, v, quiet); return parts.length ? h`<nav class="headline" aria-label="${t('headline.label')}"><ol>${parts.map((p) => h`<li><a href="${p.href}">${p.text}</a></li>`)}</ol></nav>` : ''; };

/** Every record that has a page under its class, each in the form of its page type. */
export function recordPages(ctx: Ctx): void {
  for (const cls of CLASS_ORDER) for (const r of ctx.records(cls)) {
    const v = recordView(ctx.store, r, VIEW);
    if (v.frame) framedPage(ctx, v);
    else if (cls === 'place') placePage(ctx, v);
    else if (cls === 'object') objectPage(ctx, v);
    else if (cls === 'holder') holderPage(ctx, v);
    else if (cls === 'source') sourcePage(ctx, v);
    else if (cls === 'topic' && r.kind === 'language') tonguePage(ctx, v);
    else plainRecord(ctx, v);
  }
}

export { KASHMIR, kashmirNote, slugOf };
