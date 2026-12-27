// The name field, the map, "Between two names", the pages about the museum and the page of a wrong address
// (docs/engineering/03-information-architecture.md, sections 2.23 to 2.27).
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config, family } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { apiPage } from '#engine/site/kit/api-page.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { repositoryUrl, rowOf } from '#engine/site/kit/views.ts';
import { addressOf, pathOf } from '#engine/site/lib/address.ts';
import { typefaceCredits } from '#engine/site/lib/assets.ts';
import { perspectives } from '#engine/site/lib/frames.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, join as joined, type Raw } from '#engine/site/lib/html.ts';
import { capital, kindLabel, langName } from '#engine/site/lib/labels.ts';
import { dataFiles, dataTermsLine, licenceName, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import { Notes, prose, splitFront, writtenLine } from '#engine/site/lib/prose.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { classLinks, namesTitle } from './lists.ts';
import { claim, classWord, kashmirNote, link, rowItem, rows } from './parts.ts';
import { CLASS_INDEX, CLASS_ORDER, MAP_ROWS, onMap, PAGES, slugOf } from './records.ts';
import { GIVE } from './give.ts';
import { block, DESIGN, helpRows, lastNote, leaf, lookup, mailLink, page, PARTS, type Link } from './shell.ts';

/** The words that a script of a page shows: they stand in the page, in an attribute of the part that the script fills. */
const words = (keys: Record<string, string>): string => JSON.stringify(Object.fromEntries(Object.entries(keys).map(([k, key]) => [k, t(key)])));
const home = (): Link[] => [{ href: '/', text: config().title }];

/** Page type 23: the name field and its answers. */
export function findPage(ctx: Ctx): void {
  const { store } = ctx;
  const said = words({ one: 'find.one', many: 'find.many', similar: 'find.similar', empty: 'find.empty', away: 'find.away', short: 'find.short', texts: 'find.texts', textsIn: 'find.textsIn' });
  ctx.page('/search/', page(store, { url: '/search/', title: DESIGN.field, desc: t('find.desc'), scripts: ['/assets/find.js'] }, leaf({
    where: home(), title: DESIGN.field,
    text: h`<p>${t('find.text')}</p><form class="lookup-own" action="/search/" data-find><label for="q-find">${DESIGN.field}</label> <input id="q-find" type="search" autocomplete="off" spellcheck="false"> <button type="submit">${t('find.button')}</button></form><p class="no-script">${t('find.noscript')}</p>`,
    more: [h`<div id="answers" class="answers" data-fills="names" data-words="${said}"><p id="names-status" class="status" role="status"></p></div>`,
      h`<section class="group" id="names-az"><h2>${t('names.title')}</h2>${classLinks(store, 'place')}</section>`],
    after: [lastNote([{ href: '/place/', text: DESIGN.header[0]!, says: t('last.places') }, { href: '/map/', text: t('map.title'), says: t('last.map') }])],
  })), { family: 'find' });
}

/** Page type 24: the map. The positions stand in one file beside the names index; the script of the page draws them. */
export function mapPage(ctx: Ctx): void {
  const { store } = ctx;
  const on = [...(store.byClass.get('place') ?? []), ...(store.byClass.get('monument') ?? [])].filter((r) => r.geo && hasPage(store, r));
  const doubtful = on.filter((r) => r.flags?.includes('doubtful-position'));
  const drawn = onMap(store);
  ctx.out.write('search/map.json', JSON.stringify({ v: 1, frame: config().map.frame, points: drawn.map((r) => ({
    id: r.id, u: r.url, n: r.label, k: kindLabel(store, r), la: r.geo![0], lo: r.geo![1], ...(r.flags?.includes('rough-position') || r.geop === 'centroid' ? { r: 1 } : {}),
    ...(r.area ? { a: slugOf(r.area) } : {}), ...(r.chapter ? { c: slugOf(r.chapter) } : {}), kd: r.kind,
  })) }));
  const kinds = [...new Set(drawn.map((r) => r.kind))].sort();
  const lands = store.areas.filter((a) => drawn.some((r) => r.area === a.id));
  const ages = store.chapters.filter((c) => drawn.some((r) => r.chapter === c.id));
  const choice = (title: string, list: Raw[]): Raw | '' => (list.length ? h`<li><span class="choice-by">${title}</span> <ul>${list}</ul></li>` : '');
  const said = words({ one: 'map.one', many: 'map.many', empty: 'map.empty', away: 'map.away', north: 'map.north', east: 'map.east', label: 'map.label', rough: 'map.rough' });
  ctx.page('/map/', page(store, { url: '/map/', title: t('map.title'), desc: t('map.desc'), scripts: ['/assets/map.js'] }, leaf({
    where: home(), title: t('map.title'),
    text: h`<p>${t('map.text')}</p><p>${t('kashmir.note')} ${t('kashmir.parts')}</p><p><a href="#map-list">${t('map.skip')}</a></p>`,
    more: [
      h`<nav class="choices" aria-label="${t('map.choices')}"><ul><li><a href="/map/">${t('map.all')}</a></li>${choice(t('map.byAge'), ages.map((c) => h`<li><a id="age=${slugOf(c.id)}" href="/map/#age=${slugOf(c.id)}">${c.label}</a></li>`))}${choice(t('map.byLand'), lands.map((a) => h`<li><a id="land=${slugOf(a.id)}" href="/map/#land=${slugOf(a.id)}">${a.label}</a></li>`))}${choice(t('map.byKind'), kinds.map((k) => h`<li><a id="kind=${k}" href="/map/#kind=${k}">${capital(kindLabel(store, { cls: drawn.find((r) => r.kind === k)!.cls, kind: k }, true))}</a></li>`))}</ul></nav>`,
      h`<div id="map" class="map-frame needs-script" data-fills="map" data-words="${said}"><p id="map-status" class="status" role="status">${t('map.loading')}</p></div><p class="no-script">${t('map.noscript')}</p>`,
      h`<section class="group" id="map-list"><h2>${t('map.list')}</h2>${store.areas.map((a) => {
        const list = drawn.filter((r) => r.area === a.id);
        return h`<h3><a href="${addressOf(a.id)}">${a.label}</a></h3>${list.length ? h`<ul class="rows">${list.slice(0, MAP_ROWS).map((r) => rowItem(rowOf(store, r), '', r.id))}</ul>${list.length > MAP_ROWS ? h`<p><a href="${addressOf(a.id)}">${t('group.all', classWord('place', true))}</a></p>` : ''}` : h`<p class="small">${t('map.land.none')}</p>`}`;
      })}${doubtful.length ? h`<h3>${t('map.doubtful')}</h3>${rows(store, doubtful)}` : ''}</section>`,
    ],
    after: [lastNote([{ href: '/place/', text: DESIGN.header[0]!, says: t('last.places') }, { href: CLASS_INDEX.place!, text: namesTitle('place'), says: t('last.names') }])],
  })), { family: 'map' });
}

type Step = { from: R; to: R; words: string };
/** The shortest way between two records along the ties of the records, at most six steps, for the pairs that the page writes out. */
function tie(store: Store, a: R, b: R): Step[] | undefined {
  const P = store.schema.predicates;
  const seen = new Map<string, Step | null>([[a.id, null]]);
  let edge = [a];
  for (let depth = 0; depth < 6 && edge.length && !seen.has(b.id); depth++) {
    const next: R[] = [];
    for (const r of edge) {
      const out: [R | undefined, string][] = [
        ...(r.rel ?? []).map((e) => [store.byId.get(e[1]), P[e[0]]?.out ?? e[0]] as [R | undefined, string]),
        ...r.inb.map((e) => [store.byId.get(e[1]), P[e[0]]?.in ?? e[0]] as [R | undefined, string])];
      for (const [x, said] of out) {
        if (!x || seen.has(x.id) || ['period', 'area', 'source', 'media', 'story'].includes(x.cls)) continue;
        seen.set(x.id, { from: r, to: x, words: said });
        next.push(x);
      }
    }
    edge = next;
  }
  if (!seen.has(b.id)) return undefined;
  const steps: Step[] = [];
  for (let s = seen.get(b.id); s; s = seen.get(s.from.id)) steps.unshift(s);
  return steps;
}

/** Page type 25: how two records are tied. */
export function betweenPage(ctx: Ctx): void {
  const { store } = ctx;
  // What the script needs beside the names index: the records that stand at an address of their own, and the words of each tie.
  const own = Object.fromEntries([...store.byId.values()].filter((r) => r.url !== `/${pathOf(r.cls)}/${r.slug}/` && hasPage(store, r)).map((r) => [r.url, r.id]));
  ctx.out.write('search/between.json', JSON.stringify({ v: 1, own, ties: Object.fromEntries(Object.entries(store.schema.predicates).map(([k, p]) => [k, [p.out, p.in]])) }));
  const pairs = PAGES.between.map(([x, y]) => [store.byId.get(x), store.byId.get(y)] as const).filter((p): p is [R, R] => Boolean(p[0] && p[1]))
    .map(([a, b]) => ({ a, b, steps: tie(store, a, b) })).filter((p) => p.steps?.length);
  const said = words({ answer: 'between.answer', one: 'between.answer.one', empty: 'between.empty', each: 'between.each', away: 'between.away', noName: 'find.empty', namesAway: 'find.away', same: 'between.same' });
  ctx.page('/between/', page(store, { url: '/between/', title: t('between.title'), desc: t('between.desc'), scripts: ['/assets/between.js'] }, leaf({
    where: home(), title: t('between.title'),
    text: h`<p>${t('between.text')}</p><form class="lookup-own between-form needs-script" action="/between/" data-between><p><label for="b-first">${t('between.first')}</label> <input id="b-first" name="first" type="search" autocomplete="off" spellcheck="false"></p><p><label for="b-second">${t('between.second')}</label> <input id="b-second" name="second" type="search" autocomplete="off" spellcheck="false"></p><p><button type="submit">${t('between.button')}</button></p></form><p class="small needs-script">${t('between.sent')}</p><p class="no-script">${t('between.noscript')}</p>`,
    more: [h`<div id="ties" class="ties needs-script" data-fills="between" data-words="${said}"><p id="ties-status" class="status" role="status">${t('between.waiting')}</p></div>`,
      pairs.length ? h`<section class="group"><h2>${t('between.pairs')}</h2>${pairs.map(({ a, b, steps }) => h`<h3>${t('between.pair', a.label, b.label)}</h3><ol class="tie">${h`<li>${link(store, a)}</li>`}${steps!.map((s) => h`<li><span class="tie-words">${s.words.toLowerCase()}</span> ${link(store, s.to)}</li>`)}</ol><p class="small"><a href="/between/?from=${a.id}&amp;to=${b.id}">${t('between.ask', a.label, b.label)}</a></p>`)}</section>` : ''],
    outer: [block(t('between.what'), h`<p>${t('between.what.text')}</p>`)],
    after: [lastNote([{ href: '/person/', text: DESIGN.header[2]!, says: t('last.people') }, { href: '/age/', text: DESIGN.header[1]!, says: t('last.ages') }])],
  })), { family: 'between' });
}

/** The pages with the emblem large at the head and with the address for letters in the margin. */
const HOSTS: ReadonlySet<string> = new Set(['about', 'volunteer', 'donate']);

/** What the museum lacks today, read from its records: nothing here is typed, so a part goes when its gap is closed. */
function missing(store: Store): Raw {
  const all = [...store.byId.values()];
  const held = (id: string): number => (store.inArea.get(id) ?? []).filter((r) => r.cls !== 'media').length;
  const pages = (store.byClass.get('topic') ?? []).filter((r) => r.kind === 'language').map((r) => String(r.facts?.find((f) => f.k === 'ISO 639-1')?.v ?? ''));
  const tongues = [...new Set(all.flatMap((r) => (r.names ?? []).map((n) => n.lang)))].filter((l) => l !== 'en' && !l.includes('-') && !pages.includes(l)).map(langName).sort();
  const unnamed = all.filter((r) => ['place', 'monument'].includes(r.cls) && !(r.names ?? []).length && hasPage(store, r)).sort((a, b) => (a.sort < b.sort ? -1 : 1));
  const section = (key: string, body: Raw): Raw => h`<section class="group"><h2>${t(`volunteer.${key}`)}</h2><p>${t(`volunteer.${key}.text`)}</p>${body}</section>`;
  return h`${section('lands', h`<ul class="rows">${store.areas.map((a) => { const n = held(a.id); return h`<li><a href="${addressOf(a.id)}">${a.label}</a> <span class="meta">${n ? h`${claim(n, `all:area:${slugOf(a.id)}`)} ${t(n === 1 ? 'volunteer.record' : 'volunteer.records')}` : t('seal.empty')}</span></li>`; })}</ul>`)}
${unnamed.length ? section('names', h`<ul class="rows">${unnamed.map((r) => h`<li>${link(store, r)} <span class="meta">${capital(kindLabel(store, r))}</span></li>`)}</ul>`) : ''}
${tongues.length ? section('tongues', h`<p>${joined(tongues, ', ')}.</p>`) : ''}
${store.byClass.get('media')?.length ? '' : section('pictures', h``)}`;
}

const ABOUT = ['about', 'volunteer', 'donate', 'method', 'sources', 'licences', 'cite', 'data', 'api', 'access', 'privacy', 'colophon'] as const;
const aboutUrl = (name: string): string => (name === 'about' ? '/about/' : `/about/${name}/`);

/** Page type 26: the pages about the museum. The words of each are in content/en/pages/; what the data gives is added here.
 *  The page of the open API has no file there: the engine writes its words. */
export function aboutPages(ctx: Ctx): void {
  const { store } = ctx;
  const titleOf = (name: string): string => t(`about.${name}.title`);
  const sourcesOf = (store.byClass.get('source') ?? []).slice().sort((a, b) => (a.sort < b.sort ? -1 : 1));
  const isData = (r: R) => ['dataset', 'museum-collection'].includes(r.kind);
  const termsOf = (r: R): string => licenceName(store, r) || t('source.terms.none');
  const { parent, sisters } = family();
  const api = apiPage(store);
  const added: Record<string, () => Raw | ''> = {
    about: () => h`<section class="group"><h2>${t('about.help')}</h2>${helpRows(['volunteer', 'shop', 'donate'])}</section>
<section class="group"><h2>${t('about.holds')}</h2><p>${t('about.holds.all')} ${claim([...store.byClass].filter(([c]) => c !== 'media').reduce((n, [, l]) => n + l.length, 0), 'records')}.</p><ul class="rows">${['period', 'area', ...CLASS_ORDER, 'story'].filter((c) => store.byClass.get(c)?.length).map((c) => h`<li><a href="${CLASS_INDEX[c]!}">${capital(classWord(c, true))}</a> <span class="meta">${claim(store.byClass.get(c)!.length, `records:${c}`)}</span></li>`)}</ul></section>
<section class="group"><h2>${t('about.list')}</h2><ul class="rows">${ABOUT.slice(1).map((n) => h`<li><a href="${aboutUrl(n)}">${titleOf(n)}</a> <span class="desc">${t(`about.${n}.desc`)}</span></li>`)}</ul></section>`,
    volunteer: () => missing(store),
    donate: () => h`<section class="group" id="ways"><h2>${t('donate.ways')}</h2><p>${t('donate.ways.text')}</p><ul class="rows">${GIVE.map((g) => h`<li><a href="${g.href}" rel="external">${g.name}</a>${g.when ? h` <span class="meta">${t(`donate.when.${g.when}`)}</span>` : ''}</li>`)}</ul></section>
<section class="group"><h2>${t('donate.other')}</h2>${helpRows(['volunteer', 'shop'])}</section>`,
    method: () => h`<section class="group"><h2>${t('about.method.labels')}</h2><ul class="plain-list">${perspectives().labels.map((label) => h`<li>${label}</li>`)}</ul></section>`,
    sources: () => h`<section class="group"><h2>${t('about.sources.data')}</h2><p>${t('about.sources.data.said')} ${claim(sourcesOf.filter(isData).length, 'data-sources')}.</p><ul class="rows">${sourcesOf.filter(isData).map((r) => h`<li>${link(store, r)} <span class="meta">${termsOf(r)}</span></li>`)}</ul></section>
<section class="group"><h2>${t('about.sources.kinds')}</h2>${[...Map.groupBy(sourcesOf.filter((r) => !isData(r)), (r) => r.kind)].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, list]) => h`<h3>${capital(kindLabel(store, { cls: 'source', kind: k }, true))}</h3><ul class="rows">${list.map((r) => h`<li>${link(store, r)} <span class="meta">${termsOf(r)}</span></li>`)}</ul>`)}<p><a href="${CLASS_INDEX.source!}">${namesTitle('source')}</a></p></section>`,
    licences: () => h`<section class="group"><h2>${t('about.licences.now')}</h2><dl class="facts"><div><dt>${t('about.licences.texts')}</dt><dd>${textLicence()}</dd></div><div><dt>${t('about.licences.data')}</dt><dd>${dataTermsLine(store)}</dd></div><div><dt>${t('about.licences.pictures')}</dt><dd>${t('about.licences.pictures.none')}</dd></div><div><dt>${t('about.licences.faces')}</dt><dd>${typefaceCredits().map((f) => f.cutFrom).join(', ')}: ${t('about.licences.ofl')}</dd></div></dl></section>`,
    cite: () => { const r = store.byId.get('place/lahore'); return r ? h`<section class="group"><h2>${t('about.cite.example')}</h2><p>“${r.label}.” <cite>${config().title}</cite>. <span class="address">${origin()}${r.url}</span></p></section>` : ''; },
    data: () => h`<section class="group"><h2>${t('about.data.files')}</h2><ul class="rows">${dataFiles(store).map((f) => h`<li><a href="/data/${f.name}">${f.name}</a> <span class="meta">${capital(classWord(f.cls, true))} · ${f.licence}</span>${f.credit.length ? h` <span class="desc">${t('about.data.credit')} ${f.credit.map((c) => c.source.label).join('; ')}</span>` : ''}</li>`)}<li><a href="/data/index.json">index.json</a> <span class="meta">${t('about.data.index')}</span></li></ul><p>${dataTermsLine(store)}</p><p><a href="${repositoryUrl()}" rel="external">${t('about.data.repo')}</a></p></section>`,
    api: () => h`${api.sections.map((s) => h`<section class="group"><h2 id="${s.id}">${s.title}</h2>${s.body}</section>`)}`,
    colophon: () => h`<section class="group"><h2>${t('about.licences.faces')}</h2><ul class="plain-list">${typefaceCredits().map((f) => h`<li>${f.family === f.cutFrom ? f.family : t('about.colophon.cut', f.family, f.cutFrom)}. ${f.copyright} <a href="${f.licence!}">${t('about.licences.ofl')}</a></li>`)}</ul></section>
<section class="group"><h2>${t('about.colophon.family')}</h2><ul class="plain-list"><li><a href="${parent.url}" rel="external">${parent.name}</a></li>${sisters.map((s) => h`<li><a href="${s.url}" rel="external">${s.name}</a></li>`)}</ul></section>`,
  };
  const textOf = (name: string): Raw => {
    if (name === 'api') return h`<p>${api.line}</p>${api.intro}`;
    const file = `content/en/pages/${name}.md`;
    const full = path(ROOT, file);
    if (!existsSync(full)) throw new Error(`${file} is missing: every page about the museum has its words there`);
    const { front, body } = splitFront(readFileSync(full, 'utf8'), file);
    return h`${prose(body, new Notes())}${writtenLine(front)}`;
  };
  ABOUT.forEach((name, i) => {
    const url = aboutUrl(name);
    const next = ABOUT[i + 1];
    const host = HOSTS.has(name);
    const list = block(t(host ? 'about.list' : 'about.about.title'), h`<ul class="plain-list">${ABOUT.filter((n) => n !== name).map((n) => h`<li><a href="${aboutUrl(n)}">${titleOf(n)}</a></li>`)}</ul>`);
    ctx.page(url, page(store, { url, title: titleOf(name), desc: t(`about.${name}.desc`) }, leaf({
      where: name === 'about' ? home() : [{ href: '/about/', text: titleOf('about') }], title: titleOf(name), emblem: host,
      text: textOf(name), more: [added[name]?.() ?? ''],
      // On these pages the address for letters stands beside the text, and the list of the pages comes last.
      ...(host ? { outer: [block(t(`${name}.write`), h`<p>${t(`${name}.write.text`)}</p><p>${mailLink()}</p>`), name === 'volunteer' ? kashmirNote() : ''], inner: [list] } : { outer: [list] }),
      after: [lastNote([next ? { href: aboutUrl(next), text: titleOf(next), says: t(`about.${next}.desc`) } : { href: '/', text: config().title, says: t('last.home') }])],
    })), { family: host && name !== 'about' ? name : 'about' });
  });
}

/** Page type 27: a wrong address. */
export function notFoundPage(ctx: Ctx): void {
  const { store } = ctx;
  ctx.notFound(page(store, { url: '/404.html', title: t('notfound.title'), desc: t('notfound.desc'), index: false }, leaf({
    title: t('notfound.title'), text: h`<p>${t('notfound.text')}</p>${lookup('q-404')}`,
    more: [h`<section class="group"><h2>${t('notfound.parts')}</h2><ul class="plain-list">${PARTS.map(([word, href]) => h`<li><a href="${href}">${word}</a></li>`)}</ul></section>`,
      h`<section class="group"><h2>${t('names.title')}</h2>${classLinks(store, 'place')}</section>`],
    after: [lastNote([{ href: '/', text: config().title, says: t('last.home') }])],
  })));
}

export { rowOf };
