import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fyTree, fyMonthIndex, fyOfIso } from '../src/lib/fy.js';
import { bsToAd } from '../src/lib/nepali-date.js';

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

test('fiscal year runs Shrawan to Ashadh', () => {
  assert.equal(fyMonthIndex(4), 0); assert.equal(fyMonthIndex(3), 11); assert.equal(fyMonthIndex(12), 8);
  assert.equal(fyOfIso(iso(bsToAd(2083, 4, 1))), 2083);
  assert.equal(fyOfIso(iso(bsToAd(2083, 3, 31))), 2082);
});

test('items group into year, month and day, newest first', () => {
  const items = [
    { id: 'a', d: iso(bsToAd(2083, 8, 17)) }, { id: 'b', d: iso(bsToAd(2083, 8, 17)) },
    { id: 'c', d: iso(bsToAd(2083, 4, 2)) }, { id: 'd', d: iso(bsToAd(2084, 2, 5)) }, { id: 'e', d: '' },
  ];
  const t = fyTree(items, (x) => x.d);
  assert.deepEqual(t.map((f) => f.label), ['2083/84']);
  assert.equal(t[0].count, 4);
  assert.deepEqual(t[0].months.map((m) => m.label), ['Jestha 2084', 'Mangsir 2083', 'Shrawan 2083']);
  assert.equal(t[0].months[1].days[0].items.length, 2);
});
