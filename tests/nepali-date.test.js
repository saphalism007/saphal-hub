import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adToBs, bsToAd, fiscalYear } from '../src/lib/nepali-date.js';
import { formatNpr } from '../src/lib/format.js';

test('known dates convert both ways', () => {
  assert.deepEqual(adToBs('1943-04-14'), { y: 2000, m: 1, d: 1 });
  assert.deepEqual(adToBs('2026-12-02'), { y: 2083, m: 8, d: 16 });
  assert.deepEqual(adToBs('2026-07-17'), { y: 2083, m: 4, d: 1 });
  assert.deepEqual(adToBs('2026-04-14'), { y: 2083, m: 1, d: 1 });
  const d = bsToAd(2083, 8, 16);
  assert.equal(d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(), 20261202);
});

test('round trip every day of FY 2083/84', () => {
  let d = bsToAd(2083, 4, 1);
  for (let i = 0; i < 366; i++) {
    const bs = adToBs(d);
    const back = bsToAd(bs.y, bs.m, bs.d);
    assert.equal(back.getTime(), d.getTime());
    d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  }
});

test('fiscal year', () => {
  assert.equal(fiscalYear({ y: 2083, m: 4 }), '2083/84');
  assert.equal(fiscalYear({ y: 2084, m: 3 }), '2083/84');
});

test('NPR lakh and crore grouping', () => {
  assert.equal(formatNpr(1234567), 'NPR 12,34,567');
  assert.equal(formatNpr(123456789.5, { decimals: 2 }), 'NPR 12,34,56,789.50');
  assert.equal(formatNpr(-999), 'NPR (999)');
  assert.equal(formatNpr(100, { prefix: false }), '100');
});
