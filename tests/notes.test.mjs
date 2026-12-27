// The rules of the style sheet that keep an open note in the window, and the list of the notes readable without scripts.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const css = readFileSync(join(import.meta.dirname, '..', 'site', 'styles', 'pages.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

test('a note beside its word takes no column of the leaf: the script counts its place from the edge of the leaf', () => {
  assert.match(css, /\.open-note\.beside \{[^}]*position: absolute;[^}]*grid-area: auto;/);
});

test('the notes at the foot are hidden only on a screen, with scripts that arrived', () => {
  const hiding = [...css.matchAll(/([^{}]*\.notes)\s*\{[^}]*display: none/g)].map((m) => m[1].trim());
  assert.deepEqual(hiding, ['html[data-js]:not([data-broken]) .notes']);
  assert.match(css, /@media screen \{ html\[data-js\]:not\(\[data-broken\]\) \.notes \{ display: none; \} \}/);
});
