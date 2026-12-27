// The map: draws the places and monuments whose position a source gives, as numbered marks inside a frame of degrees, and
// names each mark in a list. It draws no border line.
const root = document.documentElement;
const frame = document.getElementById('map');
const status = document.getElementById('map-status');
const S = JSON.parse(frame.dataset.words);
const say = (words, ...args) => words.replace(/\{(\d)\}/g, (_, i) => args[Number(i)] ?? '');
const svg = (name, attrs = {}, ...kids) => { const e = document.createElementNS('http://www.w3.org/2000/svg', name); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v)); e.append(...kids); return e; };
const el = (name, attrs = {}, ...kids) => { const e = document.createElement(name); for (const [k, v] of Object.entries(attrs)) if (v) e.setAttribute(k, v); e.append(...kids); return e; };
/** What the address asks for: one record, `#<class>/<slug>`, or a choice, `#age=`, `#land=` or `#kind=`. It stands behind the `#`, so it never reaches a server. */
const asks = () => /^#(?:([a-z]+\/[^/]+)|(age|land|kind)=(.+))$/.exec(location.hash);
const [asked, one, by, value] = asks() ?? [];
addEventListener('hashchange', () => { const now = asks()?.[0]; if (now && now !== asked) location.reload(); });
const done = (words, empty) => { status.textContent = words; if (empty) root.setAttribute('data-empty', ''); root.setAttribute('data-answered', ''); };

async function draw() {
  let data;
  try {
    const r = await fetch('/search/map.json');
    if (!r.ok) { r.body?.cancel().catch(() => {}); throw new Error(String(r.status)); }
    data = await r.json();
  } catch { done(S.away, false); return; }
  const want = (key, has) => by !== key || value === has;
  const points = (data.points ?? []).filter((p) => want('age', p.c) && want('land', p.a) && want('kind', p.kd) && (!one || one === p.id));
  if (!points.length) { done(S.empty, true); return; }

  // The frame of the map: the whole country fits the first view, and no land is its centre.
  const [west, south, east, north] = data.frame;
  const W = 1000;
  const H = Math.round(W * (north - south) / ((east - west) * Math.cos(((north + south) / 2) * Math.PI / 180)));
  const x = (lon) => (lon - west) / (east - west) * W;
  const y = (lat) => (north - lat) / (north - south) * H;
  const picture = svg('svg', { viewBox: `-70 -10 ${W + 80} ${H + 50}`, role: 'img', 'aria-label': S.label });
  for (let lon = Math.ceil(west / 5) * 5; lon < east; lon += 5) picture.append(svg('path', { class: 'map-line', d: `M${x(lon)} 0V${H}` }), svg('text', { class: 'map-words', x: x(lon), y: H + 30, 'text-anchor': 'middle' }, say(S.east, lon)));
  for (let lat = Math.ceil(south / 5) * 5; lat < north; lat += 5) picture.append(svg('path', { class: 'map-line', d: `M0 ${y(lat)}H${W}` }), svg('text', { class: 'map-words', x: -8, y: y(lat) + 8, 'text-anchor': 'end' }, say(S.north, lat)));
  picture.append(svg('rect', { class: 'map-edge', x: 0, y: 0, width: W, height: H }));

  // Places that lie closer than one mark is wide share a mark; the list names each of them.
  const CELL = 44;
  const marks = new Map();
  for (const p of points) {
    const key = `${Math.round(x(p.lo) / CELL)}|${Math.round(y(p.la) / CELL)}`;
    marks.set(key, [...(marks.get(key) ?? []), p]);
  }
  const legend = el('ol', { class: 'map-legend' });
  [...marks.values()].forEach((list, i) => {
    const cx = list.reduce((n, p) => n + x(p.lo), 0) / list.length;
    const cy = list.reduce((n, p) => n + y(p.la), 0) / list.length;
    const rough = list.every((p) => p.r);
    picture.append(svg('rect', { class: rough ? 'map-mark map-mark-rough' : 'map-mark', x: cx - 18, y: cy - 18, width: 36, height: 36 }), svg('text', { class: 'map-number', x: cx, y: cy }, String(i + 1)));
    legend.append(el('li', {}, ...list.flatMap((p, k) => [k ? '; ' : '', el('a', { href: p.u }, p.n), ' ', el('span', { class: 'meta' }, p.r ? `${p.k}, ${S.rough}` : p.k)])));
  });
  frame.append(picture, legend);
  done(points.length === 1 ? say(S.one, 1) : say(S.many, points.length), false);
  // The address leads to the row of the record in the list; with the map drawn, the map is what was asked for.
  if (asked) frame.scrollIntoView({ block: 'center' });
}
draw();
