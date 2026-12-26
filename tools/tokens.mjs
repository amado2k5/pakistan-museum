#!/usr/bin/env node
// Writes site/styles/tokens.css from site/design.json, so that no colour and no size of the design is typed twice.
// Run it after a change of site/design.json: `node tools/tokens.mjs`. With --check it writes nothing and fails when the
// style sheet is not the one that the design gives (tests/tokens.test.mjs).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const FILE = join(ROOT, 'site', 'styles', 'tokens.css');

/** `focus_on_accent` and `onAccent` become `focus-on-accent` and `on-accent`. */
const cssName = (token) => token.replace(/_/g, '-').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const rem = (n) => `${Number((n).toFixed(4))}rem`;
const pct = (px) => `${Number((px / 16 * 100).toFixed(3))}%`;

/** The text of the style sheet for a design. */
export function tokensCss(design) {
  const set = (theme) => Object.entries(design.themes[theme].tokens).map(([k, v]) => `--${cssName(k)}: ${v.toLowerCase()};`).join(' ');
  const { type, layout, motion } = design;
  const steps = Object.entries(type.steps).map(([w, px]) => [Number(w), px]).sort((a, b) => a[0] - b[0]);
  // The projector: a page area of exactly 1280 by 720 gets the size of the first step.
  const projector = steps[0][1];
  const sizes = [-1, 1, 2, 3, 4, 5].map((n) => `--step-${n < 0 ? 'small' : n}: ${rem(type.scale ** n)};`).join(' ');
  return `/* Written by tools/tokens.mjs from site/design.json. Do not change it by hand: change the design and run the tool. */
:root { color-scheme: light; ${set('light')} }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { color-scheme: dark; ${set('dark')} } }
:root[data-theme="dark"] { color-scheme: dark; ${set('dark')} }
:root { ${sizes} --leading: ${type.leading}; --measure: ${type.measure}ch; --column: ${layout.column}rem; --heading-weight: ${type.headingWeight}; --nastaliq-leading: ${type.nastaliqLeading}; --nastaliq-scale: ${type.nastaliqScale}; --radius: ${design.radius.control}px; --open-note: ${motion.openNote.ms}ms ${motion.openNote.easing}; }
html { font-size: ${pct(type.base)}; }
@media (width: 1280px) and (height: 720px) { html { font-size: ${pct(projector)}; } }
${steps.map(([w, px]) => `@media (min-width: ${w}px) { html { font-size: ${pct(px)}; } }`).join('\n')}
`;
}

const design = JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8'));
const want = tokensCss(design);
if (process.argv.includes('--check')) {
  let have = '';
  try { have = readFileSync(FILE, 'utf8'); } catch { /* The file is missing: the check fails below. */ }
  if (have !== want) { console.error('site/styles/tokens.css is not what site/design.json gives: run `node tools/tokens.mjs`.'); process.exit(1); }
} else if (process.argv[1] === import.meta.filename) {
  writeFileSync(FILE, want);
  console.log('site/styles/tokens.css written from site/design.json');
}
