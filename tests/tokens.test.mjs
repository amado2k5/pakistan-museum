// The colours and sizes of the style sheets are those of site/design.json, and no other style sheet types a colour.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { tokensCss } from '../tools/tokens.mjs';

const ROOT = join(import.meta.dirname, '..');
const styles = join(ROOT, 'site', 'styles');

test('site/styles/tokens.css is the style sheet that site/design.json gives', () => {
  const design = JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8'));
  assert.equal(readFileSync(join(styles, 'tokens.css'), 'utf8'), tokensCss(design));
});

test('no other style sheet types a colour: each names a token', () => {
  for (const f of readdirSync(styles).filter((x) => x.endsWith('.css') && x !== 'tokens.css')) {
    const css = readFileSync(join(styles, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.deepEqual(css.match(/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch|lab|lch|color)a?\(/gi) ?? [], [], `${f} holds a typed colour`);
  }
});

test('the museum module takes the colour of the browser frame from site/design.json', () => {
  const module = readFileSync(join(ROOT, 'site', 'museum.ts'), 'utf8');
  assert.doesNotMatch(module, /#[0-9a-f]{6}\b/i);
});
