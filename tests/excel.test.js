import test from 'node:test';
import assert from 'node:assert/strict';
import { excelFunctions, FUNCTION_CATEGORIES, ESSENTIAL } from '../src/config/excel-functions.js';
import { SHORTCUT_GROUPS } from '../src/config/excel-shortcuts.js';

test('function directory lists every Microsoft function once', () => {
  const f = excelFunctions();
  assert.equal(f.length, 532);
  assert.equal(new Set(f.map((x) => x.name)).size, 532);
  for (const x of f) assert.ok(x.cat && x.desc, `${x.name} has a category and description`);
  for (const n of ESSENTIAL) assert.ok(f.some((x) => x.name === n), `${n} exists`);
  assert.ok(FUNCTION_CATEGORIES().includes('Lookup and reference'));
  assert.equal(f.find((x) => x.name === 'XLOOKUP').ver, '2021');
});

test('shortcuts have a key for at least one platform', () => {
  for (const g of SHORTCUT_GROUPS) for (const [a, w, m] of g.rows) assert.ok(a && (w || m), a);
});
