import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STANDARDS } from '../src/config/standards.js';

test('every NFRS and NAS in the full set is present once', () => {
  const codes = STANDARDS.map((s) => s.code);
  assert.equal(new Set(codes).size, codes.length);
  for (const n of [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]) assert.ok(codes.includes(`NFRS ${n}`), `NFRS ${n}`);
  for (const n of [1, 2, 7, 8, 10, 12, 16, 19, 20, 21, 23, 24, 26, 27, 28, 29, 32, 33, 34, 36, 37, 38, 40, 41]) assert.ok(codes.includes(`NAS ${n}`), `NAS ${n}`);
});

test('each standard has scope and key rules', () => {
  for (const s of STANDARDS) { assert.ok(s.scope.length > 20, s.code); assert.ok(s.key.length >= 1, s.code); }
});
