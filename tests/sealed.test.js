import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { unseal } from '../src/lib/sealed.js';

test('sealed private details refuse a wrong passcode', async () => {
  await assert.rejects(() => unseal('WRONG-PASS-CODE-0000'), /Wrong passcode/);
});

test('sealed module holds only ciphertext', async () => {
  const { default: box } = await import('../src/config/private-sealed.js');
  assert.deepEqual(Object.keys(box).sort(), ['data', 'iter', 'iv', 'salt', 'sealed', 'v']);
  const src = fs.readFileSync('src/config/private-sealed.js', 'utf8');
  assert.ok(!/fullName|citizenship|passport|\d{4}-\d{2}-\d{2}T/.test(src));
  assert.ok(!/\d{2}-\d{2}-\d{2}-\d{5}/.test(src), 'no citizenship number pattern');
});
