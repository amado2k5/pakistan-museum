#!/usr/bin/env node
// Draws the three files of site/static/ from site/design.json and site/data/seals.json, so that no colour of them is typed:
//   favicon.svg            the museum's sign in indigo, written as text by this tool
//   apple-touch-icon.png   the same sign on Paper, 180 by 180 px
//   share.jpg              the preview card, 1200 by 630 px: Paper, a double crimson rule, the name, one indigo seal
//
//   node tools/static.mjs            writes favicon.svg
//   node tools/static.mjs --check    fails when favicon.svg is not what the design gives
//   node tools/static.mjs --render   also draws the two pictures in a browser (Playwright of the engine in .engine/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'));

/** The museum's sign as an SVG file. `size` gives it a fixed size in a page. */
export function signSvg(design = read('site/design.json'), seals = read('site/data/seals.json'), size = undefined) {
  const t = design.themes.light.tokens;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"${size ? ` width="${size}" height="${size}"` : ''}><rect width="24" height="24" fill="${t.accent}"/><path d="${seals.museum}" fill="none" stroke="${t.onAccent}" stroke-width="1.25" stroke-linecap="square"/></svg>\n`;
}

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
    await shot(1200, 630, page(design, `<div class="rule"><p>${design.name}</p>${signSvg(design, undefined, 112)}</div>`,
      `.rule { position: absolute; inset: 40px; border: 2px solid ${t.link}; outline: 2px solid ${t.link}; outline-offset: 6px; display: flex; align-items: center; justify-content: center; gap: 56px; }
p { margin: 0; font-size: 150px; line-height: 1; }`), 'share.jpg', 'jpeg');
    await shot(180, 180, page(design, `<div class="mark">${signSvg(design, undefined, 132)}</div>`, '.mark { height: 180px; display: flex; align-items: center; justify-content: center; }'), 'apple-touch-icon.png', 'png');
  } finally { await browser.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = join(ROOT, 'site', 'static', 'favicon.svg');
  if (process.argv.includes('--check')) {
    if (readFileSync(file, 'utf8') !== signSvg()) { console.error('site/static/favicon.svg is not what site/design.json gives; run node tools/static.mjs'); process.exit(1); }
  } else {
    writeFileSync(file, signSvg());
    if (process.argv.includes('--render')) await render();
  }
}
