// "Between two names": finds the two records by their names, on this device, and asks the museum's graph service for the
// shortest way between them. The two chosen records are all that is sent. The three states of the part are an answer,
// an empty answer, and the service away.
import { answer } from './search-keys.js';

const root = document.documentElement;
const region = document.getElementById('ties');
const status = document.getElementById('ties-status');
const form = document.querySelector('form[data-between]');
const S = JSON.parse(region.dataset.words);
const say = (words, ...args) => words.replace(/\{(\d)\}/g, (_, i) => args[Number(i)] ?? '');
const el = (name, attrs = {}, ...kids) => { const e = document.createElement(name); for (const [k, v] of Object.entries(attrs)) if (v) e.setAttribute(k, v); e.append(...kids); return e; };
/** An answer that is not read is let go, so that the browser can end the request. */
const drop = (r) => { r?.body?.cancel().catch(() => {}); };
const getJson = async (url) => { try { const r = await fetch(url); if (r.ok) return await r.json(); drop(r); return null; } catch { return null; } };

let index;
let extra;
/** The records that stand at an address of the museum's own, and the words of each tie (written by the build). */
const more = async () => (extra ??= (await getJson('/search/between.json')) ?? { own: {}, ties: {} });
const idOf = (url) => extra.own[url] ?? url.replace(/^\/|\/$/g, '');
const urlOf = (id) => Object.entries(extra.own).find(([, x]) => x === id)?.[0] ?? `/${id}/`;
const linkTo = (node) => el('a', { href: urlOf(node.id) }, node.label ?? node.id);

/** The record that a typed name leads to: the first answer of the names index. */
async function recordOf(q) {
  index ??= await getJson('/search/index.json');
  if (!index) return undefined;
  const found = await answer(q, index, getJson, null);
  const hit = found.hits[0] ?? found.loose[0];
  return hit ? { id: idOf(hit.url), label: hit.label } : null;
}

function write(words, ...parts) {
  for (const e of [...region.children]) if (e !== status) e.remove();
  status.textContent = words;
  region.append(...parts);
  root.setAttribute('data-answered', '');
}

async function ask(from, to) {
  await more();
  let r;
  try { r = await fetch(`/api/graph/path?from=${encodeURIComponent(from.id)}&to=${encodeURIComponent(to.id)}`); } catch { r = null; }
  if (!r || (!r.ok && r.status !== 404)) { drop(r); write(S.away); return; }
  const body = r.ok ? await r.json().catch(() => null) : (drop(r), null);
  const first = body?.from?.label ? body.from : from;
  const second = body?.to?.label ? body.to : to;
  const path = body?.found ? body.paths?.[0] : undefined;
  if (!path) { write(S.empty, el('p', {}, S.each), el('ul', { class: 'plain-list' }, el('li', {}, linkTo(first)), el('li', {}, linkTo(second)))); return; }
  const steps = path.steps ?? [];
  const words = (step, i) => { const pair = extra.ties[step.predicate]; const forward = step.forward ?? step.a === path.nodes[i].id; return (pair ? pair[forward ? 0 : 1] : String(step.predicate).replace(/_/g, ' ')).toLowerCase(); };
  write(say(steps.length === 1 ? S.one : S.answer, first.label, second.label, steps.length),
    el('ol', { class: 'tie' }, el('li', {}, linkTo(path.nodes[0])), ...steps.map((step, i) => el('li', {}, el('span', { class: 'tie-words' }, words(step, i)), ' ', linkTo(path.nodes[i + 1])))));
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const [a, b] = [form.elements.first.value.trim(), form.elements.second.value.trim()];
  if (!a || !b) return;
  await more();
  const [from, to] = [await recordOf(a), await recordOf(b)];
  if (from === undefined || to === undefined) { write(S.namesAway); return; }
  if (!from || !to) { write(say(S.noName, from ? b : a)); return; }
  if (from.id === to.id) { write(S.same, el('p', {}, linkTo(from))); return; }
  history.replaceState(null, '', `/between/?from=${from.id}&to=${to.id}`);
  ask(from, to);
});

const asked = new URLSearchParams(location.search);
if (asked.get('from') && asked.get('to')) ask({ id: asked.get('from') }, { id: asked.get('to') });
