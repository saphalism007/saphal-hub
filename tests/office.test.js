import test from 'node:test';
import assert from 'node:assert/strict';
import { runFields, formatNumber, formatDate } from '../src/lib/wordfield.js';
import { wordFields, SWITCHES } from '../src/config/word-fields.js';
import { wordFeatures } from '../src/config/word-features.js';
import { RECIPES as WR } from '../src/config/word-recipes.js';
import { pptFeatures } from '../src/config/ppt-features.js';
import { pptEffects } from '../src/config/ppt-effects.js';
import { RECIPES as PR } from '../src/config/ppt-recipes.js';

test('Word field engine gives Word results', () => {
  assert.equal(runFields('{ = Fee*13% \\# "#,##0.00" }').text, '9,750.00');
  assert.equal(runFields('Page { PAGE } of { NUMPAGES }').text, 'Page 3 of 12');
  assert.equal(runFields('{ PAGE \\* roman }').text, 'iii');
  assert.equal(runFields('{ IF { MERGEFIELD Type } = "Company" "the Board" "you" }').text, 'the Board');
  assert.equal(runFields('{ MERGEFIELD Due \\@ "d MMMM yyyy" }').text, '31 December 2026');
  assert.equal(runFields('{ = 123.45 \\* DollarText }').text, 'one hundred twenty-three and 45/100');
  assert.equal(formatNumber(-1234.5, '#,##0.00;(#,##0.00)'), '(1,234.50)');
  assert.equal(formatDate(new Date(2026, 0, 5, 14, 7), 'dd/MM/yyyy HH:mm'), '05/01/2026 14:07');
  assert.ok(runFields('{ NOPE }').error);
});

test('every Word field example works out without an error', () => {
  for (const f of wordFields()) assert.ok(!runFields(f.example).error, `${f.name}: ${runFields(f.example).text}`);
  for (const r of WR) if (r.demo) assert.ok(!runFields(r.demo).error, r.id);
});

test('recipes point only at features, fields and effects that exist', () => {
  const wf = new Set(wordFeatures().map((f) => f.name)); const fields = new Set(wordFields().map((f) => f.name));
  for (const r of WR) { r.uses.forEach((u) => assert.ok(wf.has(u), `${r.id} uses ${u}`)); r.fields.forEach((u) => assert.ok(fields.has(u), `${r.id} field ${u}`)); }
  const pf = new Set(pptFeatures().map((f) => f.name)); const fx = new Set(pptEffects().map((e) => e.name));
  for (const r of PR) { r.effects.forEach((u) => assert.ok(fx.has(u), `${r.id} effect ${u}`)); }
  assert.ok(PR.every((r) => r.uses.some((u) => pf.has(u))));
  assert.ok(Object.keys(SWITCHES).every((k) => fields.has(k)), 'switch keys match field names');
});

test('feature and effect ids are unique', () => {
  for (const list of [wordFeatures(), pptFeatures(), pptEffects()]) assert.equal(new Set(list.map((x) => x.id)).size, list.length);
});
