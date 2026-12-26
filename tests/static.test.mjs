// The sign of the museum in site/static/ is drawn from the design, never typed.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { signSvg } from '../tools/static.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

test('favicon.svg is what the design and the seals give', () => {
  assert.equal(readFileSync(join(ROOT, 'site', 'static', 'favicon.svg'), 'utf8'), signSvg());
});

test('every age of the museum has a seal of its own', () => {
  const { seals } = JSON.parse(readFileSync(join(ROOT, 'site', 'data', 'seals.json'), 'utf8'));
  const { chapters } = JSON.parse(readFileSync(join(ROOT, 'schema', 'periods.json'), 'utf8'));
  const signs = chapters.map((c) => seals[c.id.slice(c.id.indexOf('/') + 1)]);
  assert.ok(signs.every(Boolean), 'an age has no seal in site/data/seals.json');
  assert.equal(new Set(signs).size, signs.length, 'two ages share one seal');
});
