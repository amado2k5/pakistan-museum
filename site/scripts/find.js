// The page "Type a name": looks the typed name up in the names index of the museum, on this device, and writes the answers.
// The three states of the part are an answer, an empty answer, and the names that did not load.
import { answer, askedIn, idKeys, idUrl, scriptOf } from './search-keys.js';
import { passageUrl, snippet, textLookup } from './search-text.js';

const root = document.documentElement;
const region = document.getElementById('answers');
const status = document.getElementById('names-status');
const field = document.getElementById('q-find');
const form = document.querySelector('form[data-find]');
const S = JSON.parse(region.dataset.words);
const say = (words, ...args) => words.replace(/\{(\d)\}/g, (_, i) => args[Number(i)] ?? '');
const el = (name, attrs = {}, ...kids) => { const e = document.createElement(name); for (const [k, v] of Object.entries(attrs)) if (v) e.setAttribute(k, v); e.append(...kids); return e; };

/** One file of the index. A file that is not there is `null`; a server that does not answer sets `away`. */
let away = false;
const fileOf = (set) => async (url) => {
  try {
    const r = await fetch(url);
    if (!r.ok) {
      r.body?.cancel().catch(() => {}); // an answer that is not read is let go
      if (r.status !== 404) set();
      return null;
    }
    return await r.json();
  } catch { set(); return null; }
};
const names = fileOf(() => { away = true; });
let textsAway = false;
const texts = fileOf(() => { textsAway = true; });
let index;
let textIndex;
let turn = 0;

/** The typed letters inside a name: underlined and bold, not coloured alone. */
function marking(label, q) {
  const at = label.toLowerCase().indexOf(q.toLowerCase());
  return at < 0 || !q ? [label] : [label.slice(0, at), el('mark', {}, label.slice(at, at + q.length)), label.slice(at + q.length)];
}
const row = (hit, q) => {
  const { lang, dir } = scriptOf(hit.name ?? '');
  return el('li', {}, el('a', { href: hit.url }, ...marking(hit.label, q)),
    ...(hit.name && hit.name !== hit.label ? [' ', el('span', { lang, dir }, ...marking(hit.name, q))] : []),
    ...(hit.hint ? [' ', el('span', { class: 'meta' }, hit.hint)] : []));
};
/** The names from A to Z, as the page lists them below: the way on when there is no answer. */
const lists = () => document.querySelector('#names-az ul')?.cloneNode(true) ?? '';

async function ask(q) {
  const mine = ++turn;
  for (const e of [...region.children]) if (e !== status) e.remove();
  root.removeAttribute('data-empty');
  if (!q) { status.textContent = ''; root.removeAttribute('data-answered'); return; }
  away = false;
  textsAway = false;
  index ??= await names('/search/index.json');
  let found = null;
  const byNumber = [];
  if (index) {
    found = await answer(q, index, names, await names('/search/guides.json'));
    for (const key of idKeys(q)) for (const [url, label, hint] of (await names(idUrl(key)))?.[key] ?? []) byNumber.push({ url, label, name: label, hint });
  }
  let passages = [];
  textIndex ??= await texts('/search/text/index.json');
  if (textIndex) {
    const got = await textLookup(q, textIndex, texts);
    passages = (await Promise.all(got.hits.slice(0, 6).map(async (n) => ({ passage: (await texts(passageUrl(n, textIndex.per)))?.p[n % textIndex.per], terms: got.terms })))).filter((x) => x.passage);
  }
  if (mine !== turn) return;
  const parts = [];
  if (!index || !found || away) {
    index = undefined;
    status.textContent = S.away;
    parts.push(lists());
  } else {
    const seen = new Set();
    const hits = [...byNumber, ...found.hits].filter((x) => !seen.has(x.url) && seen.add(x.url));
    const shown = hits.length ? hits : found.loose;
    if (hits.length) status.textContent = hits.length === 1 ? say(S.one, 1, q) : say(S.many, hits.length, q);
    else if (found.loose.length) status.textContent = say(S.similar, q);
    else status.textContent = found.short ? S.short : say(S.empty, q);
    if (shown.length) parts.push(el('ol', { class: 'rows' }, ...shown.map((x) => row(x, q))));
    else { parts.push(lists()); if (!passages.length) root.setAttribute('data-empty', ''); }
  }
  if (passages.length) {
    parts.push(el('h2', {}, S.texts), el('ul', { class: 'rows' }, ...passages.map(({ passage: [url, title, kind, heading, text], terms }) =>
      el('li', {}, el('a', { href: url }, heading ? say(S.textsIn, title, heading) : title), ' ', el('span', { class: 'meta' }, kind),
        el('span', { class: 'desc' }, ...snippet(text, terms).map(([piece, hit]) => (hit ? el('mark', {}, piece) : piece)))))));
  }
  region.append(...parts);
  root.setAttribute('data-answered', '');
}

const asked = () => askedIn(location.hash).get('q')?.trim() ?? '';
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = field.value.trim();
  if (q === asked()) ask(q); else location.hash = q ? `q=${encodeURIComponent(q)}` : '';
});
addEventListener('hashchange', () => { field.value = asked(); ask(asked()); });
field.value = asked();
ask(asked());
