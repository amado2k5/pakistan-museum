// The first page, the five landing pages of the header, the ages, the lands, an age in a land, and the stories
// (docs/engineering/03-information-architecture.md, sections 2.1 to 2.10, 2.18 and 2.19).
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { name } from '#engine/site/kit/parts.ts';
import { areaView, chapterView, chapterYears, crossingView, sourceRows, type ClassGroup, type RecordView } from '#engine/site/kit/views.ts';
import { addressOf } from '#engine/site/lib/address.ts';
import { date } from '#engine/site/lib/dates.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import { holdings } from '#engine/site/lib/holdings.ts';
import { capital, kindLabel } from '#engine/site/lib/labels.ts';
import { leavesOf, Notes, prose } from '#engine/site/lib/prose.ts';
import { byImportance, type Area, type R, type Store } from '#engine/site/lib/store.ts';
import type { Chapter } from '#engine/tools/ingest/lib/chronology.ts';
import type { Story } from '#engine/site/lib/story.ts';
import { t } from '#engine/site/lib/strings.ts';
import { alsoWritten, claim, classWord, counted, countsByClass, facts, identifiers, kashmirNote, link, mark, notesOf, rows, seal, sealRow, tongue } from './parts.ts';
import { cards, CLASS_INDEX, CLASS_ORDER, KASHMIR, listPages, PAGES, slugOf, textOf, VIEW } from './records.ts';
import { block, DESIGN, lastNote, leaf, lookup, page, PARTS, sources, type Link } from './shell.ts';

const CAP = VIEW.groupCap;
const landAge = (area: string, chapter: string): string => `${addressOf(area)}${slugOf(chapter)}/`;
const linkTo = (store: Store, id: string, says: string): Link | undefined => { const r = store.byId.get(id); return r && hasPage(store, r) ? { href: r.url, text: r.label, says } : undefined; };
const best = (list: readonly R[], n: number = CAP): R[] => [...list].sort(byImportance).slice(0, n);
const ofClass = (store: Store, cls: string): R[] => store.byClass.get(cls) ?? [];
const empty = (cls: string): Raw => h`<p>${t('cls.none', classWord(cls))}</p>`;
/** The first words of the text of a landing page stand in the strings; its marked words are in content/notes/. */
const said = (store: Store, key: string, file: string) => mark(store, h`${t(key).split('\n').map((p) => h`<p>${p}</p>`)}`, notesOf(file), file);

/** The seals of all ages in order, each with what the museum holds of it, class by class. */
const ageSeals = (store: Store): Raw => sealRow(store.chapters.map((c) => {
  const list = store.inChapter.get(c.id) ?? [];
  return { chapter: c, href: addressOf(c.id), says: countsByClass(list, CLASS_ORDER, (cls) => `records:${cls}:chapter:${slugOf(c.id)}`) };
}));
const landList = (store: Store): Raw => h`<ul class="lands">${store.areas.map((a) => h`<li><a href="${addressOf(a.id)}">${a.label}</a></li>`)}</ul>`;

/** Page type 1: the first page. */
export function homePage(ctx: Ctx): void {
  const { store } = ctx;
  const { title, tagline } = config();
  const text = said(store, 'home.text', 'home/index');
  ctx.page('/', page(store, { url: '/', title, desc: tagline }, h`${leaf({
    form: 'home', title, text: h`${text.text}${lookup('q-home')}`,
    outer: [block(t('home.ages'), h`${ageSeals(store)}<p><a href="/age/">${t('home.ages.all')}</a></p>`), text.lines],
    inner: [block(t('home.lands'), landList(store)), block(t('home.more'), h`<ul class="plain-list"><li><a href="/story/">${t('stories.title')}</a></li><li><a href="/map/">${t('map.title')}</a></li><li><a href="/between/">${t('between.title')}</a></li></ul>`)],
    after: [text.foot, lastNote([linkTo(store, PAGES.home.last[0]!, t('last.firstAge')), linkTo(store, PAGES.home.last[1]!, t('last.oneLand')), linkTo(store, PAGES.home.last[2]!, t('last.oneStory'))])],
  })}`), { family: 'home' });
}

type Landing = { url: string; family: string; word: string; key: string; more: (Raw | '')[]; outer?: (Raw | '')[]; inner?: (Raw | '')[]; last: (Link | undefined)[] };
function landing(ctx: Ctx, o: Landing): void {
  const text = said(ctx.store, `${o.key}.text`, `landing/${o.family}`);
  ctx.page(o.url, page(ctx.store, { url: o.url, title: o.word, desc: t(`${o.key}.desc`) }, leaf({
    where: [{ href: '/', text: config().title }], title: o.word, text: text.text, outer: [...(o.outer ?? []), text.lines], more: o.more, inner: o.inner ?? [], after: [text.foot, lastNote(o.last)],
  })), { family: o.family });
}
const section = (title: string, body: Raw | '', id?: string): Raw | '' => (body === '' || body.s === '' ? '' : h`<section class="group"${id ? h` id="${id}"` : ''}><h2>${title}</h2>${body}</section>`);
const toNames = (cls: string): Raw => h`<p><a href="/names/${cls}/">${t('names.of', capital(classWord(cls, true)))}</a></p>`;

/** Page types 2 to 6: Places, Ages, People, Things, Tongues. */
export function landingPages(ctx: Ctx): void {
  const { store } = ctx;
  const [places, ages, people, things, tongues] = PARTS;
  const inLand = (a: Area, cls: string) => (store.inArea.get(a.id) ?? []).filter((r) => r.cls === cls);

  landing(ctx, {
    url: places![1], family: 'places', word: places![0], key: 'places',
    more: [
      h`<ul class="land-blocks">${store.areas.map((a) => {
        const n = inLand(a, 'place').length;
        const inAge = (c: Chapter) => store.inCrossing.get(`${a.id}|${c.id}`) ?? [];
        return h`<li><h2><a href="${addressOf(a.id)}">${a.label}</a></h2>${sealRow(store.chapters.map((c) => ({ chapter: c, ...(inAge(c).length ? { href: `${addressOf(a.id)}#${slugOf(c.id)}` } : {}), says: inAge(c).length ? countsByClass(inAge(c), CLASS_ORDER, () => '') : t('seal.empty') })))}<p class="meta">${n ? counted(n, 'place', `records:place:area:${slugOf(a.id)}`) : t('cls.none', classWord('place'))}</p>${rows(store, best(inLand(a, 'place'), 4))}</li>`;
      })}</ul>`,
      section(capital(classWord('monument', true)), ofClass(store, 'monument').length ? h`${rows(store, best(ofClass(store, 'monument')))}${toNames('monument')}` : empty('monument')),
      section(capital(classWord('route', true)), ofClass(store, 'route').length ? h`${rows(store, best(ofClass(store, 'route')))}${toNames('route')}` : empty('route')),
    ],
    outer: [kashmirNote(), block(t('home.more'), h`<ul class="plain-list"><li><a href="/map/">${t('map.title')}</a></li><li><a href="/names/place/">${t('names.of', capital(classWord('place', true)))}</a></li></ul>`)],
    last: [{ href: '/names/place/', text: t('names.of', capital(classWord('place', true))), says: t('last.names') }, { href: '/map/', text: t('map.title'), says: t('last.map') }],
  });

  landing(ctx, {
    url: ages![1], family: 'ages', word: ages![0], key: 'ages',
    more: [
      h`${store.chapters.map((c) => {
        const events = (store.inChapter.get(c.id) ?? []).filter((r) => r.cls === 'event').sort((a, b) => (a.ty ?? 0) - (b.ty ?? 0));
        return h`<section class="age-part"><h2>${seal(c.id)}<a href="${addressOf(c.id)}">${c.label}</a></h2><p class="meta">${chapterYears(c)}</p><p class="meta">${countsByClass(store.inChapter.get(c.id) ?? [], CLASS_ORDER, (cls) => `records:${cls}:chapter:${slugOf(c.id)}`)}</p>${events.length ? rows(store, events.slice(0, 4)) : h`<p class="small">${t('ages.noEvents')}</p>`}</section>`;
      })}`,
      section(capital(classWord('state', true)), ofClass(store, 'state').length ? h`${rows(store, best(ofClass(store, 'state')))}${toNames('state')}` : empty('state')),
    ],
    outer: [block(t('ages.overlap.title'), h`<p>${t('ages.overlap')}</p>`)],
    last: [store.chapters[0] ? { href: addressOf(store.chapters[0].id), text: store.chapters[0].label, says: t('last.firstAge') } : undefined,
      store.chapters.length > 1 ? { href: addressOf(store.chapters.at(-1)!.id), text: store.chapters.at(-1)!.label, says: t('last.latestAge') } : undefined],
  });

  const groupsOf = ofClass(store, 'group');
  landing(ctx, {
    url: people![1], family: 'people', word: people![0], key: 'people',
    more: [
      section(t('people.communities'), groupsOf.length ? rows(store, [...groupsOf].sort((a, b) => (a.sort < b.sort ? -1 : 1))) : empty('group'), 'communities'),
      h`<section class="group" id="persons"><h2>${t('people.persons')}</h2>${ofClass(store, 'person').length ? store.chapters.map((c) => {
        const list = (store.inChapter.get(c.id) ?? []).filter((r) => r.cls === 'person');
        return list.length ? h`<h3>${seal(c.id)}<a href="${addressOf(c.id)}">${c.label}</a></h3>${rows(store, best(list))}` : '';
      }) : empty('person')}</section>`,
    ],
    outer: [block(t('home.more'), h`<ul class="plain-list"><li><a href="/names/person/">${t('names.of', capital(classWord('person', true)))}</a></li><li><a href="/names/group/">${t('names.of', capital(classWord('group', true)))}</a></li></ul>`)],
    last: [{ href: '/names/person/', text: t('names.of', capital(classWord('person', true))), says: t('last.names') }, groupsOf[0] && hasPage(store, groupsOf[0]) ? { href: groupsOf[0].url, text: groupsOf[0].label, says: t('last.community') } : undefined],
  });

  const objects = ofClass(store, 'object');
  const kinds = Map.groupBy(objects, (r) => r.kind);
  const keepers = holdings(store).keepers;
  landing(ctx, {
    url: things![1], family: 'things', word: things![0], key: 'things',
    more: [
      h`<section class="group"><h2>${t('things.byAge')}</h2>${objects.length ? store.chapters.map((c) => {
        const list = (store.inChapter.get(c.id) ?? []).filter((r) => r.cls === 'object');
        return list.length ? h`<h3>${seal(c.id)}<a href="${addressOf(c.id)}">${c.label}</a></h3>${rows(store, best(list))}` : '';
      }) : empty('object')}</section>`,
      section(t('things.kinds'), kinds.size ? h`<ul class="plain-list">${[...kinds].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, list]) => h`<li><a href="/names/object/kind/${k}/">${capital(kindLabel(store, { cls: 'object', kind: k }, true))}</a> <span class="meta">${claim(list.length, `records:object:kind:${k}`)}</span></li>`)}</ul>` : ''),
      section(t('things.keepers'), keepers.length ? h`<ul class="rows">${keepers.map((k) => h`<li>${link(store, k.x)} <span class="meta">${[k.x.facts?.find((f) => f.k === 'city')?.v, k.x.facts?.find((f) => f.k === 'country')?.v].filter(Boolean).join(', ')}</span></li>`)}</ul>` : ''),
      section(t('things.others'), h`<ul class="plain-list"><li><a href="/names/work/">${t('names.of', capital(classWord('work', true)))}</a></li><li><a href="/names/topic/">${t('names.of', capital(classWord('topic', true)))}</a></li></ul>`),
    ],
    outer: [block(t('things.all'), objects.length ? h`<p>${counted(objects.length, 'object', 'records:object')}</p>` : empty('object'))],
    last: [{ href: '/names/object/', text: t('names.of', capital(classWord('object', true))), says: t('last.names') }, keepers[0] && hasPage(store, keepers[0].x) ? { href: keepers[0].x.url, text: keepers[0].x.label, says: t('last.keeper') } : undefined],
  });

  const languages = ofClass(store, 'topic').filter((r) => r.kind === 'language').sort((a, b) => (a.sort < b.sort ? -1 : 1));
  const scripts = ofClass(store, 'topic').filter((r) => r.kind === 'script');
  landing(ctx, {
    url: tongues![1], family: 'tongues', word: tongues![0], key: 'tongues',
    more: [
      section(t('tongues.languages'), languages.length ? h`<ul class="rows">${languages.map((r) => { const code = String(r.facts?.find((f) => f.k === 'ISO 639-1')?.v ?? ''); const own = r.names?.find((n) => n.lang === code); return h`<li>${link(store, r)}${own ? h` ${name(own.t, own.lang)}` : ''}</li>`; })}</ul>` : h`<p>${t('tongues.none')}</p>`),
      section(t('tongues.scripts'), scripts.length ? rows(store, scripts) : h`<p>${t('tongues.scripts.none')}</p>`),
      section(t('tongues.indus'), h`<p>${t('tongues.indus.text')}</p>`),
    ],
    last: [languages[0] && hasPage(store, languages[0]) ? { href: languages[0].url, text: languages[0].label, says: t('last.oneTongue') } : undefined, { href: '/names/topic/', text: t('names.of', capital(classWord('topic', true))), says: t('last.names') }],
  });
}

/** The groups of an age or of a land by class: the best known, then the way to all. */
const classGroups = (store: Store, list: readonly ClassGroup[], all: (g: ClassGroup) => string | undefined): Raw => h`${list.map((g) => h`<section class="group"><h2>${capital(classWord(g.cls, true))}</h2>${rows(store, best(g.list))}${g.list.length > CAP && all(g) ? h`<p><a href="${all(g)!}">${t('group.all', classWord(g.cls, true))}</a></p>` : ''}</section>`)}`;

/** The sources of an age or a land: the note that the engine writes on the cut of the areas speaks of regions, and the lands of this museum are provinces and territories, so it is not printed. */
const plainSources = (v: RecordView) => v.sources.map(({ note: _note, ...s }) => s);

/** Page type 8: an age. */
export function agePages(ctx: Ctx): void {
  const { store } = ctx;
  for (const c of store.chapters) {
    const v = chapterView(store, c, { ...VIEW, most: 200 });
    const url = addressOf(c.id);
    const rec = v.record;
    const text = rec ? textOf(store, rec) : { text: '' as const, foot: '' as const, lines: '' as const };
    const rulers = (store.inChapter.get(c.id) ?? []).filter((r) => r.cls === 'person' && r.rel?.some((e) => e[0] === 'ruler_of')).sort((a, b) => (a.ty ?? 0) - (b.ty ?? 0));
    const stories = [...store.stories.values()].filter((s) => s.parts.some((p) => p.period === c.id));
    const onePlace = (store.inChapter.get(c.id) ?? []).find((r) => r.cls === 'place' && hasPage(store, r)) ?? ofClass(store, 'place').find((r) => hasPage(store, r) && (store.inChapter.get(c.id) ?? []).some((x) => x.rel?.some((e) => e[1] === r.id)));
    ctx.page(url, page(store, { url, title: c.label, ...(rec ? { desc: rec.description, jsonLd: rec.jsonLd } : {}) }, leaf({
      where: [{ href: '/age/', text: DESIGN.header[1]! }], kind: h`${seal(c.id)}<span>${classWord('period')}</span>`, title: c.label, under: [v.years], text: text.text,
      outer: [text.lines, rulers.length ? block(t('age.rulers'), h`<ul class="plain-list">${rulers.map((r) => { const e = r.rel!.find((x) => x[0] === 'ruler_of')!; const q = e[2] as { from?: number; to?: number } | undefined; return h`<li>${link(store, r)}${q?.from && q?.to ? h` <span class="meta">${t('date.to', String(q.from), String(q.to))}</span>` : ''}</li>`; })}</ul>`) : '', cards(store, c.id)],
      more: [
        h`<section class="group"><h2>${t('age.lands')}</h2><ul class="rows">${v.areas.map((a) => { const list = store.inCrossing.get(`${a.area.id}|${c.id}`) ?? []; return h`<li>${list.length ? h`<a href="${landAge(a.area.id, c.id)}">${a.area.label}</a>` : h`<span class="plain">${a.area.label}</span>`} <span class="meta">${list.length ? countsByClass(list, CLASS_ORDER, () => '') : t('seal.empty')}</span></li>`; })}</ul></section>`,
        v.total ? classGroups(store, v.groups, (g) => `${url}${g.cls}/`) : h`<p>${t('age.none')}</p>`,
        stories.length ? h`<section class="group"><h2>${t('age.stories')}</h2><ul class="rows">${stories.map((s) => h`<li><a href="/story/${s.slug}/">${s.title}</a> <span class="desc">${s.line}</span></li>`)}</ul></section>` : '',
      ],
      inner: rec ? [block(t('margin.facts'), facts(rec))] : [],
      after: [text.foot, rec ? sources(plainSources(rec), rec.citeName, url) : '', lastNote([
        v.earlier ? { href: addressOf(v.earlier.id), text: v.earlier.label, says: t('last.ageBefore') } : undefined,
        v.later ? { href: addressOf(v.later.id), text: v.later.label, says: t('last.ageAfter') } : undefined,
        onePlace ? { href: onePlace.url, text: onePlace.label, says: t('last.placeOfAge') } : undefined])],
    })), { family: 'age' });
    for (const g of v.groups) if (g.list.length > CAP) listPages(ctx, { family: 'group', base: `${url}${g.cls}/`, title: t('group.title', capital(classWord(g.cls, true)), c.label), items: g.list, where: [{ href: url, text: c.label }], last: [{ href: url, text: c.label, says: t('last.record') }] });
  }
}

/** Page types 9 and 10: a province or territory, and one age in it. */
export function landPages(ctx: Ctx): void {
  const { store } = ctx;
  store.areas.forEach((a, i) => {
    const v = areaView(store, a, { ...VIEW, most: 200 });
    const url = addressOf(a.id);
    const rec = v.record;
    const text = rec ? textOf(store, rec) : { text: '' as const, foot: '' as const, lines: '' as const };
    const withRecords = v.chapters.filter((c) => c.count);
    const next = store.areas[(i + 1) % store.areas.length]!;
    const onePlace = (store.inArea.get(a.id) ?? []).filter((r) => r.cls === 'place' && hasPage(store, r)).sort(byImportance)[0];
    ctx.page(url, page(store, { url, title: a.label, ...(rec ? { desc: rec.description, jsonLd: rec.jsonLd } : {}) }, leaf({
      where: [{ href: '/place/', text: DESIGN.header[0]! }], kind: classWord('area'), title: a.label, tongue: rec ? tongue(rec, true) : '', text: text.text,
      outer: [block(t('place.seals'), sealRow(v.chapters.map((c) => ({ chapter: c.chapter, ...(c.count ? { href: `#${slugOf(c.chapter.id)}` } : {}), says: c.count ? countsByClass(store.inCrossing.get(`${a.id}|${c.chapter.id}`) ?? [], CLASS_ORDER, () => '') : t('seal.empty') })))),
        KASHMIR.has(a.id) ? kashmirNote() : '', text.lines],
      more: [
        v.units.length ? h`<section class="group"><h2>${t('land.units')}</h2><ul class="rows">${v.units.map((u) => h`<li>${u.url ? h`<a href="${u.url}">${u.label}</a>` : u.label}</li>`)}</ul></section>` : '',
        ...withRecords.map((c) => {
          const cross = crossingView(store, a, c.chapter, VIEW);
          return h`<section class="age-part" id="${slugOf(c.chapter.id)}" aria-labelledby="h-${slugOf(c.chapter.id)}"><h2 id="h-${slugOf(c.chapter.id)}">${seal(c.chapter.id)}<a href="${addressOf(c.chapter.id)}">${c.chapter.label}</a></h2>${cross.groups.map((g) => h`<h3>${capital(classWord(g.cls, true))}</h3>${rows(store, best(g.list, 4))}`)}<p><a href="${landAge(a.id, c.chapter.id)}">${t('land.allOfAge', c.chapter.label, a.label)}</a></p></section>`;
        }),
        withRecords.length ? '' : h`<p>${t('land.none')}</p>`,
      ],
      inner: rec ? [block(t('margin.facts'), facts(rec)), alsoWritten(rec), identifiers(rec), block(t('map.title'), h`<p><a href="/map/">${t('place.onMap')}</a></p>`)] : [],
      after: [text.foot, rec ? sources(plainSources(rec), rec.citeName, url) : '', lastNote([{ href: addressOf(next.id), text: next.label, says: t('last.nextLand') }, onePlace ? { href: onePlace.url, text: onePlace.label, says: t('last.placeOfLand') } : undefined])],
    })), { family: 'land' });

    for (const c of withRecords) {
      const cross = crossingView(store, a, c.chapter, VIEW);
      const here = landAge(a.id, c.chapter.id);
      const title = t('landAge.title', c.chapter.label, a.label);
      const laterAge = withRecords[withRecords.indexOf(c) + 1];
      const nextLand = store.areas.slice(i + 1).concat(store.areas.slice(0, i)).find((x) => (store.inCrossing.get(`${x.id}|${c.chapter.id}`) ?? []).length);
      ctx.page(here, page(store, { url: here, title, desc: t('landAge.desc', c.chapter.label, a.label) }, leaf({
        where: [{ href: '/place/', text: DESIGN.header[0]! }, { href: url, text: a.label }, { href: addressOf(c.chapter.id), text: h`${seal(c.chapter.id)}<span>${c.chapter.label}</span>` }],
        kind: h`${seal(c.chapter.id)}<span>${cross.years}</span>`, title, text: h`<p>${t('landAge.desc', c.chapter.label, a.label)}</p>`,
        more: [classGroups(store, cross.groups, () => undefined)],
        outer: [KASHMIR.has(a.id) ? kashmirNote() : '', block(t('home.more'), h`<ul class="plain-list"><li><a href="${addressOf(c.chapter.id)}">${t('landAge.toAge', c.chapter.label)}</a></li><li><a href="${url}">${t('landAge.toLand', a.label)}</a></li></ul>`)],
        after: [lastNote([laterAge ? { href: landAge(a.id, laterAge.chapter.id), text: t('landAge.title', laterAge.chapter.label, a.label), says: t('last.sameLand') } : undefined,
          nextLand ? { href: landAge(nextLand.id, c.chapter.id), text: t('landAge.title', c.chapter.label, nextLand.label), says: t('last.sameAge2') } : undefined,
          { href: url, text: a.label, says: t('last.land') }])],
      })), { family: 'land-age' });
    }
  });
}

/** Page types 18 and 19: the stories, and one story told in parts. */
export function storyPages(ctx: Ctx): void {
  const { store } = ctx;
  const list = ofClass(store, 'story');
  const firstAge = (s: Story): number => Math.min(...s.parts.map((p) => store.chapters.findIndex((c) => c.id === p.period)).filter((n) => n >= 0), store.chapters.length);
  const inOrder = list.map((r) => ({ r, s: store.stories.get(r.slug)! })).sort((a, b) => firstAge(a.s) - firstAge(b.s) || (a.r.sort < b.r.sort ? -1 : 1));
  const agesOf = (s: Story): Chapter[] => store.chapters.filter((c) => s.parts.some((p) => p.period === c.id));
  ctx.page('/story/', page(store, { url: '/story/', title: t('stories.title'), desc: t('stories.desc') }, leaf({
    where: [{ href: '/', text: config().title }], title: t('stories.title'), text: h`<p>${t('stories.text')}</p>`,
    more: [inOrder.length ? h`<ul class="rows stories">${inOrder.map(({ r, s }) => h`<li><a href="${r.url}">${s.title}</a> <span class="desc">${s.line}</span> <span class="story-ages">${agesOf(s).map((c) => h`${seal(c.id)}<span class="meta">${c.label}</span>`)}</span></li>`)}</ul>` : h`<p>${t('stories.none')}</p>`],
    after: [lastNote([{ href: '/age/', text: DESIGN.header[1]!, says: t('last.ages') }, { href: '/place/', text: DESIGN.header[0]!, says: t('last.places') }])],
  })), { family: 'stories' });

  inOrder.forEach(({ r, s }, i) => {
    const notes = new Notes();
    const file = path(ROOT, s.file.replace(/\.md$/, '.cites.json'));
    const leaves = leavesOf(existsSync(file) ? readFileSync(file, 'utf8') : null);
    const intro = prose(s.intro, notes, 1, leaves);
    const texts = [{ id: '', heading: '', html: intro.s }];
    const parts = s.parts.map((p) => {
      const text = h`${p.text ? prose(p.text, notes, 1, leaves) : ''}${p.views.length ? h`<p class="order">${t('frame.order')}</p>${p.views.map((x) => h`<section class="account"><h3>${x.label}</h3>${prose(x.text, notes, 2, leaves)}</section>`)}<p class="small">${t('story.views.note')}</p>` : ''}${p.after ? prose(p.after, notes, 1, leaves) : ''}`;
      texts.push({ id: `part-${p.n}`, heading: p.title, html: text.s });
      const when = p.period ? store.chapters.find((c) => c.id === p.period) : undefined;
      const place = p.place ? store.byId.get(p.place) : undefined;
      const see = p.see.map((id) => store.byId.get(id)).filter((x): x is R => Boolean(x));
      return h`<section class="story-part" id="part-${p.n}"><h2>${p.title}</h2><p class="meta">${when ? h`${seal(when.id)}<a href="${addressOf(when.id)}">${when.label}</a>` : ''}${place ? h` <span class="story-place">${t('story.where')}: ${link(store, place)}</span>` : ''}</p>${text}${see.length ? h`<p class="small">${t('story.see')}: ${see.map((x, k) => h`${k ? ' · ' : ''}${link(store, x)}`)}</p>` : ''}</section>`;
    });
    const onePlace = s.parts.map((p) => (p.place ? store.byId.get(p.place) : undefined)).find((x) => x && hasPage(store, x));
    const next = inOrder[i + 1];
    ctx.page(r.url, page(store, { url: r.url, title: s.title, desc: s.line }, leaf({
      form: 'story', where: [{ href: '/story/', text: t('stories.title') }], kind: capital(kindLabel(store, r)), title: s.title, under: [s.line],
      text: h`<nav class="story-parts" aria-label="${t('story.nav')}"><ol>${s.parts.map((p) => h`<li><a href="#part-${p.n}">${p.title}</a></li>`)}</ol></nav>${intro}${parts}<p class="m-written">${t('story.written', s.front.by, date(s.front.written))}</p>`,
      after: [sources(sourceRows(store, notes), s.title, r.url), lastNote([next ? { href: next.r.url, text: next.s.title, says: t('last.nextStory') } : undefined, onePlace ? { href: onePlace.url, text: onePlace.label, says: t('last.placeOfStory') } : undefined, { href: '/story/', text: t('stories.title'), says: t('last.stories') }])],
    })), { family: 'story', text: { title: s.title, kind: capital(kindLabel(store, r)), parts: texts } });
  });
}

export { CLASS_INDEX, num };
