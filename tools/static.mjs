#!/usr/bin/env node
// Makes three files of site/static/ from the emblem (site/static/emblem.svg, a finished drawing that no tool changes) and
// from site/design.json, so that no colour of them is typed:
//   favicon.svg            the same drawing as the emblem
//   apple-touch-icon.png   the emblem, 180 by 180 px, its corners filled with the colour of its tile
//   share.jpg              the preview card, 1200 by 630 px: Paper, a double crimson rule, the name, the emblem
//
//   node tools/static.mjs            writes favicon.svg
//   node tools/static.mjs --check    fails when favicon.svg is not the emblem
//   node tools/static.mjs --render   also draws the two pictures in a browser (Playwright of the engine in .engine/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'));

/** The emblem as an SVG file. `size` gives it a fixed size in a page. */
export function emblemSvg(size = undefined) {
  const svg = readFileSync(join(ROOT, 'site', 'static', 'emblem.svg'), 'utf8');
  return size ? svg.replace('<svg ', `<svg width="${size}" height="${size}" `) : svg;
}
/** The colour of the tile of the emblem: it fills the corners of the touch icon, which may not be transparent. */
const tile = () => /fill=['"](#[0-9A-Fa-f]{6})['"]/.exec(emblemSvg())[1];

const page = (design, body, css) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: M; font-weight: 700; src: url(data:font/woff2;base64,${readFileSync(join(ROOT, 'site', 'fonts', read('site/fonts/fonts.json').find((f) => (f.cutFrom ?? f.family) === design.faces.reading && f.weight === '700' && f.subset === 'latin').file)).toString('base64')}); }
html, body { margin: 0; } body { background: ${design.themes.light.tokens.ground}; color: ${design.themes.light.tokens.ink}; font-family: M, serif; font-weight: 700; }
${css}</style>${body}`;

async function render() {
  const design = read('site/design.json');
  const t = design.themes.light.tokens;
  const { chromium } = await import(pathToFileURL(join(ROOT, '.engine', 'node_modules', 'playwright', 'index.mjs')).href);
  const browser = await chromium.launch();
  try {
    const shot = async (width, height, html, file, type) => {
      const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
      await p.setContent(html, { waitUntil: 'load' });
      // The name must stand in the museum's own face: a card in the face of the device is refused.
      if (!await p.evaluate(`document.fonts.load('700 100px M').then((l) => l.length > 0)`)) throw new Error('the reading face did not load');
      await p.screenshot({ path: join(ROOT, 'site', 'static', file), type, ...(type === 'jpeg' ? { quality: 88 } : {}) });
      await p.close();
    };
    await shot(1200, 630, page(design, `<div class="rule"><p>${design.name}</p>${emblemSvg(180)}</div>`,
      `.rule { position: absolute; inset: 40px; border: 2px solid ${t.link}; outline: 2px solid ${t.link}; outline-offset: 6px; display: flex; align-items: center; justify-content: center; gap: 56px; }
p { margin: 0; font-size: 150px; line-height: 1; }`), 'share.jpg', 'jpeg');
    await shot(180, 180, page(design, emblemSvg(180), `body { background: ${tile()}; } svg { display: block; }`), 'apple-touch-icon.png', 'png');
  } finally { await browser.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = join(ROOT, 'site', 'static', 'favicon.svg');
  if (process.argv.includes('--check')) {
    if (readFileSync(file, 'utf8') !== emblemSvg()) { console.error('site/static/favicon.svg is not the emblem; run node tools/static.mjs'); process.exit(1); }
  } else {
    writeFileSync(file, emblemSvg());
    if (process.argv.includes('--render')) await render();
  }
}
