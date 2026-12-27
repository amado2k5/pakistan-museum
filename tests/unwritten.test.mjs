// A community without a page says so in its row (order P-01, step 8). The rows here are made up.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rowItem } from '../site/templates/parts.ts';

const row = (cls, url) => ({ r: { cls }, label: 'Made up', url, names: [], kind: '', when: '', where: '', doubt: '', desc: '', thumb: false });
const says = (cls, url) => String(rowItem(row(cls, url)).s ?? rowItem(row(cls, url))).includes('Its page is not written yet.');

test('a row of a community without a page says that its page is not written yet, and no other row does', () => {
  assert.equal(says('group'), true);
  assert.equal(says('group', '/group/made-up/'), false);
  assert.equal(says('person'), false);
});
