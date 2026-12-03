import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JOURNALS, JOURNAL_CATS } from '../src/config/journals.js';
import { post, evalExpr } from '../src/lib/journal.js';

test('formula parser: arithmetic and names only', () => {
  assert.equal(Math.round(evalExpr('a*(1+v/100)', { a: 100000, v: 13 })), 113000);
  assert.equal(evalExpr('-a+2*3', { a: 1 }), 5);
  assert.throws(() => evalExpr('alert(1)', {}));
  assert.throws(() => evalExpr('a;b', { a: 1, b: 2 }));
});

test('every journal entry balances with its defaults and has a known category', () => {
  const cats = new Set(JOURNAL_CATS.map(([k]) => k));
  const ids = new Set();
  for (const e of JOURNALS) {
    assert.ok(cats.has(e.cat), e.id);
    assert.ok(!ids.has(e.id), `duplicate ${e.id}`); ids.add(e.id);
    const r = post(e, {});
    assert.ok(r.balanced, `${e.id}: Dr ${r.dr} Cr ${r.cr}`);
    assert.ok(r.dr > 0, e.id);
  }
});

test('negative amounts move to the other side (loss on sale)', () => {
  const e = JOURNALS.find((x) => x.id === 'asset-sale');
  const r = post(e, { s: 150000 });
  const g = r.lines.find((l) => l.account.startsWith('Gain'));
  assert.equal(g.side, 'dr'); assert.equal(g.amount, 50000); assert.ok(r.balanced);
});
