import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBsText, labelFor } from '../src/lib/bs-hint.js';
import { adToBs } from '../src/lib/nepali-date.js';

test('BS text in either form reads back to the right day', () => {
  const a = parseBsText('17 Mangsir 2083');
  assert.deepEqual([a.getFullYear(), a.getMonth() + 1, a.getDate()], [2026, 12, 3]);
  assert.equal(parseBsText('2083-08-17').getTime(), a.getTime());
  assert.equal(parseBsText('17 mangsir 2083 BS').getTime(), a.getTime());
  assert.equal(parseBsText('end of Poush'), null);
});

test('date buttons read BS first with AD after', () => {
  assert.equal(labelFor(new Date(2026, 11, 3)), '17 Mangsir 2083 BS (3 Dec 2026)');
});

test('today matches Hamro Patro: 3 December 2026 is 17 Mangsir 2083', () => {
  assert.deepEqual(adToBs('2026-12-03'), { y: 2083, m: 8, d: 17 });
});
