// The small parts of the pages of Naqsh: a seal, a row, the name in each tongue, the facts of the margin, and the
// marked words with their notes.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { schema } from '#engine/tools/lib/schema.ts';
import { cites, name } from '#engine/site/kit/parts.ts';
import { chapterYears, rowOf, type Part, type RecordView, type Row, type RowOpts } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, join as joined, num, raw, type Raw } from '#engine/site/lib/html.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import type { Chapter } from '#engine/tools/ingest/lib/chronology.ts';
import { t } from '#engine/site/lib/strings.ts';
import { block } from './shell.ts';

const slugOf = (id: string): string => id.slice(id.indexOf('/') + 1);

/** The drawings of the seals, by the slug of the age: plain lines in a square of 24 units, copied from no object. */
const SEALS = JSON.parse(readFileSync(join(ROOT, 'site', 'data', 'seals.json'), 'utf8')) as { seals: Record<string, string>; blank: string };

/** The sign of an age: a small square, drawn from lines. It says nothing by itself, so its name stands beside it in words. */
export const seal = (age: string, empty = false): Raw => raw(`<svg class="seal${empty ? ' seal-empty' : ''}" viewBox="0 0 24 24" width="56" height="56" aria-hidden="true" focusable="false"><rect class="seal-ground" x="1" y="1" width="22" height="22"/><path class="seal-sign" d="${SEALS.seals[slugOf(age)] ?? SEALS.blank}"/></svg>`);

/** A word of the museum's own for a class: "thing", "things" (section 1.2 of the information architecture). */
export const classWord = (cls: string, many = false): string => { const c = (schema('classes').classes as Record<string, { label: string; plural: string }>)[cls]; if (!c) throw new Error(`"${cls}" is no class of the schema`); return many ? c.plural : c.label; };

/** A number that the museum states of itself, with the name under which the check counts it. */
export const claim = (n: number, nameOfClaim: string): Raw => h`<span class="figure" data-claim="${nameOfClaim}">${num(n)}</span>`;

/** "3 people", marked as a claim; nothing for none. Where the engine can count no such claim (no name), the words stand without a number. */
export const counted = (n: number, cls: string, nameOfClaim: string): Raw | '' => (n ? (nameOfClaim ? h`${claim(n, nameOfClaim)} ${classWord(cls, n !== 1)}` : h`${classWord(cls, true)}`) : '');

/** The counts of one part of the museum, class by class: "3 people · 5 monuments and sites", or "nothing recorded yet". */
export function countsByClass(list: readonly R[], order: readonly string[], nameOf: (cls: string) => string): Raw {
  const by = Map.groupBy(list, (r) => r.cls);
  const parts = order.filter((c) => by.has(c)).map((c) => counted(by.get(c)!.length, c, nameOf(c)));
  return parts.length ? joined(parts, ' · ') : h`${t('seal.empty')}`;
}

/** One record as a row: its name, its name in its own script, its kind, its years and what tells it apart. */
export function rowItem(row: Row, more?: Raw | string, id = ''): Raw {
  const meta = [row.kind, row.where, row.when, row.doubt].filter(Boolean).join(' · ');
  return h`<li${id ? h` id="${id}"` : ''}>${row.url ? h`<a href="${row.url}">${row.label}</a>` : h`<span class="plain">${row.label}</span>`}${row.names.slice(0, 1).map((n) => h` ${name(n.text, n.lang)}`)}${meta ? h` <span class="meta">· ${meta}</span>` : ''}${row.desc ? h` <span class="desc">· ${row.desc}</span>` : ''}${more ? h` <span class="meta">${more}</span>` : ''}${row.r.cls === 'group' && !row.url ? h` <span class="meta">${t('page.unwritten')}</span>` : ''}</li>`;
}
export const rows = (store: Store, list: readonly R[], o: RowOpts = {}): Raw | '' => (list.length ? h`<ul class="rows">${list.map((r) => rowItem(rowOf(store, r, o)))}</ul>` : '');
export const link = (store: Store, r: R): Raw => (hasPage(store, r) ? h`<a href="${r.url}">${r.label}</a>` : h`${r.label}`);

/** A row of seals: each age with its sign, its name and what the page holds of it. An empty seal is no link. */
export function sealRow(items: readonly { chapter: Chapter; href?: string; says: Raw | string }[]): Raw {
  return h`<ul class="seals">${items.map(({ chapter, href, says }) => h`<li>${href
    ? h`<a href="${href}">${seal(chapter.id)}<span class="seal-name">${chapter.label}</span></a>`
    : h`${seal(chapter.id, true)}<span class="seal-name">${chapter.label}</span>`} <span class="meta">${chapterYears(chapter)}</span> <span class="meta">${says}</span></li>`)}</ul>`;
}

/** "In its own tongue": one row for each language that a source gives, from A to Z by the English name of the language. */
export function tongue(v: RecordView, open: boolean): Raw | '' {
  const list = [...v.forms].sort((a, b) => (a.langName < b.langName ? -1 : a.langName > b.langName ? 1 : 0));
  if (!list.length) return '';
  return h`<details class="tongue-list"${open ? raw(' open') : ''}><summary>${t('tongue.title')}</summary><dl>${list.map((n) => h`<div><dt>${n.langName}</dt><dd>${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''}${cites(n.note)}</dd></div>`)}</dl></details>`;
}

/** The other forms of the name: older, official, also written. Each has its kind and its source. */
export function alsoWritten(v: RecordView): Raw | '' {
  const shown = new Set(v.forms.map((n) => `${n.lang}|${n.text}`));
  const rest = v.names.filter((n) => !shown.has(`${n.lang}|${n.text}`));
  return block(t('names.also'), rest.length ? h`<ul class="plain-list">${rest.map((n) => h`<li>${name(n.text, n.lang)} <span class="meta">${n.langName}${n.typeName ? `, ${n.typeName}` : ''}</span>${cites(n.note)}</li>`)}</ul>` : '');
}

const part = (p: Part): Raw => h`${p.href ? h`<a href="${p.href}"${p.external ? raw(' rel="external"') : ''}>${p.text}</a>` : p.text}${cites(p.note)}`;

/** The dates, the facts and the position of a record, for the margin. `skip` leaves out the facts that the page shows elsewhere. */
export function facts(v: RecordView, skip: (key: string) => boolean = () => false): Raw | '' {
  const line = (label: string, value: Raw | string) => h`<div><dt>${label}</dt><dd>${value}</dd></div>`;
  const list = [
    ...v.dates.map((d) => line(d.label, h`${d.text}${d.hijri ? h` <span class="derived">${t('rec.hijri', d.hijri)}</span>` : ''}${d.calendar ? h` (${d.calendar})` : ''}${d.remark ? h` <span class="derived">${d.remark}</span>` : ''}${cites(d.note)}`)),
    ...v.facts.filter((f) => !skip(f.key)).map((f) => line(f.label, joined(f.parts.map(part), '; '))),
    ...(v.position ? [line(t('rec.coords'), h`${v.position.text}${v.position.doubt ? h` <span class="derived">${v.position.doubt}</span>` : ''}${cites(v.position.note)}`)] : []),
  ];
  return list.length ? h`<dl class="facts">${list}</dl>` : '';
}

/** The identifiers of a record at other places, each a link. */
export const identifiers = (v: RecordView): Raw | '' => block(t('rec.ids'), v.ids.length ? h`<ul class="plain-list">${v.ids.map((x) => h`<li>${x.label}: <a href="${x.href}" rel="external">${x.lang ? name(x.text, x.lang) : x.text}</a></li>`)}</ul>` : '');

/** The Kashmir note, for the two lands that Pakistan administers there and for every record in them. Every map also names the three parts. */
export const kashmirNote = (parts = false): Raw => h`<section class="block"><h2>${t('kashmir.title')}</h2><p>${t('kashmir.note')}</p>${parts ? h`<p>${t('kashmir.parts')}</p>` : ''}</section>`;

/** The marked words of one page with their notes: the museum's own data beside the text (content/notes/). */
export type NoteRow = { word: string; text: string; source: string; loc?: string };
export function notesOf(file: string): NoteRow[] {
  const full = join(ROOT, 'content', 'notes', `${file}.json`);
  return existsSync(full) ? (JSON.parse(readFileSync(full, 'utf8')) as { notes: NoteRow[] }).notes : [];
}

/**
 * Marks the first place of each word in a piece of built text and gives the notes that go with them. The word becomes a link
 * to its note at the foot of the page; the script of the museum opens the same note beside its word. A word that the text
 * does not hold stops the build: a note without its word explains nothing.
 */
export function mark(store: Store, html: Raw, list: readonly NoteRow[], where: string): { text: Raw; foot: Raw | ''; lines: Raw | '' } {
  if (!list.length) return { text: html, foot: '', lines: '' };
  let s = html.s;
  list.forEach((note, i) => {
    const n = i + 1;
    // The word is looked for in the words of the text only, never inside a tag and never inside a link.
    const found = new RegExp(`(>[^<]*?)(?<![\\p{L}\\p{N}])(${note.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\p{L}\\p{N}])`, 'u');
    let done = false;
    s = s.replace(/(<a\b[\s\S]*?<\/a(?=>)|<sup\b[\s\S]*?<\/sup(?=>)|<h[1-6]\b[\s\S]*?<\/h[1-6](?=>))|(>[^<]*)/g, (whole, skip: string | undefined) => {
      if (skip || done) return whole;
      const m = found.exec(whole);
      if (!m) return whole;
      done = true;
      return `${whole.slice(0, m.index)}${m[1]}<a class="marked" id="word-${n}" href="#note-${n}" data-note="${n}">${m[2]}</a>${whole.slice(m.index + m[0].length)}`;
    });
    if (!done) throw new Error(`${where}: the note on "${note.word}" has no word in the text to stand beside`);
  });
  const sourceOf = (note: NoteRow): Raw => {
    const rec = store.byId.get(note.source);
    if (!rec) throw new Error(`${where}: the note on "${note.word}" names ${note.source}, which is no source of the museum`);
    return h`<span class="note-source">${t('note.source')} <a href="${rec.url}">${rec.label}</a>${note.loc ? `, ${note.loc}` : ''}.</span>`;
  };
  const foot = h`<section class="notes" aria-labelledby="h-notes"><h2 id="h-notes">${t('note.title')}</h2><ol>${list.map((note, i) => h`<li id="note-${i + 1}"><div class="note-body" data-note-body="${i + 1}"><strong class="note-word">${note.word}</strong> ${note.text} ${sourceOf(note)}</div> <a class="back" href="#word-${i + 1}">${t('note.back')}</a></li>`)}</ol></section>`;
  const lines = h`<section class="block note-lines" data-open="${t('note.open')}" data-close="${t('note.close')}"><h2>${t('note.title')}</h2><ul class="plain-list">${list.map((note, i) => h`<li><a href="#note-${i + 1}" data-note="${i + 1}">${t('note.open')}: ${note.word}</a></li>`)}</ul></section>`;
  return { text: raw(s), foot, lines };
}
