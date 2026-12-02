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

// Day 1 of each month per Hamro Patro, checked 2 Dec 2026.
const HAMRO_PATRO = {
  2082: ['2025-04-14', '2025-05-15', '2025-06-15', '2025-07-17', '2025-08-17', '2025-09-17', '2025-10-18', '2025-11-17', '2025-12-16', '2026-01-15', '2026-02-13', '2026-03-15'],
  2083: ['2026-04-14', '2026-05-15', '2026-06-15', '2026-07-17', '2026-08-17', '2026-09-17', '2026-10-18', '2026-11-17', '2026-12-16', '2027-01-15', '2027-02-13', '2027-03-15'],
  2084: ['2027-04-14', '2027-05-15', '2027-06-15', '2027-07-17', '2027-08-17', '2027-09-17', '2027-10-17', '2027-11-16', '2027-12-16', '2028-01-14', '2028-02-13', '2028-03-14'],
  2085: ['2028-04-13', '2028-05-14', '2028-06-15', '2028-07-16', '2028-08-17', '2028-09-16', '2028-10-17', '2028-11-16', '2028-12-16', '2029-01-14', '2029-02-13', '2029-03-15'],
  2086: ['2029-04-14', '2029-05-14', '2029-06-15', '2029-07-16', '2029-08-17', '2029-09-17', '2029-10-17', '2029-11-16', '2029-12-16', '2030-01-14', '2030-02-13', '2030-03-15'],
};
const BAISAKH_1 = { 2070: '2013-04-14', 2071: '2014-04-14', 2072: '2015-04-14', 2073: '2016-04-13', 2074: '2017-04-14', 2075: '2018-04-14', 2076: '2019-04-14', 2077: '2020-04-13', 2078: '2021-04-14', 2079: '2022-04-14', 2080: '2023-04-14', 2081: '2024-04-13', 2087: '2030-04-14' };
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

test('matches Hamro Patro month by month', () => {
  for (const [y, days] of Object.entries(HAMRO_PATRO)) days.forEach((ad, i) => assert.equal(iso(bsToAd(+y, i + 1, 1)), ad, `${y}-${i + 1}`));
});
test('matches Hamro Patro 1 Baisakh', () => {
  for (const [y, ad] of Object.entries(BAISAKH_1)) assert.equal(iso(bsToAd(+y, 1, 1)), ad, String(y));
});
