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

test('every live example and advanced formula calculates without an error', async () => {
  const { EXAMPLES } = await import('../src/config/excel-examples.js');
  const { MIXED } = await import('../src/config/excel-mixed.js');
  const { evaluate } = await import('../src/components/xlgrid.js');
  const X = await import('../src/lib/xl.js');
  const names = new Set(excelFunctions().map((f) => f.name));
  for (const [name, ex] of [...Object.entries(EXAMPLES), ...MIXED.map((m) => [m.id, m.grid])]) {
    const { values } = evaluate(ex, ex.sheet);
    for (const ref of Object.keys(ex.f || {})) {
      const p = X.parseRef(ref);
      const v = values[p.r]?.[p.c];
      assert.ok(v !== undefined, `${name} ${ref} has no result`);
      assert.ok(!(typeof v === 'number' && !Number.isFinite(v)), `${name} ${ref} is not finite`);
      if (!['SEARCH', 'FIND', 'IFERROR'].includes(name)) assert.ok(!X.isErr(v), `${name} ${ref} gives ${v}`);
    }
  }
  for (const name of Object.keys(EXAMPLES)) assert.ok(names.has(name), `${name} is not in the function list`);
  for (const m of MIXED) for (const f of m.fns) assert.ok(names.has(f), `${m.id} uses unknown ${f}`);
  assert.equal(new Set(MIXED.map((m) => m.id)).size, MIXED.length);
});

test('Excel engine matches known answers', async () => {
  const X = await import('../src/lib/xl.js');
  assert.equal(X.ROUND(2.5), 3);
  assert.equal(X.ROUND(-2.5), -3);
  assert.equal(X.ROUND(1305.7522, 2), 1305.75);
  assert.equal(Math.round(X.PMT(0.11 / 12, 60, -2500000) * 100) / 100, 54356.06);
  assert.equal(X.EDATE(X.D('2026-11-30'), 3), X.D('2027-02-28'));
  assert.equal(X.EOMONTH(X.D('2026-12-10'), 0), X.D('2026-12-31'));
  assert.equal(X.DATEDIF(X.D('2019-03-15'), X.D('2026-12-10'), 'Y'), 7);
  assert.equal(X.NETWORKDAYS_INTL(X.D('2026-12-01'), X.D('2026-12-31'), 17), 27);
  assert.equal(X.SUMIFS([1, 2, 3], ['a', 'b', 'a'], 'a'), 4);
  assert.equal(X.XLOOKUP(65, [0, 31, 61, 91], ['a', 'b', 'c', 'd'], '#N/A', -1), 'c');
});

test('formula tree keeps every bracket', async () => {
  const { formulaTree, bracketCount } = await import('../src/components/xlgrid.js');
  const f = '=IF(AND(B2>=C2,OR(D2="Kathmandu",D2="Lalitpur")),B2*5%,IF(B2>=C2,B2*3%,0))';
  const text = formulaTree(f).replace(/<[^>]+>/g, '');
  assert.equal(text.split('(').length, f.split('(').length);
  assert.equal(text.split(')').length, f.split(')').length);
  assert.deepEqual(bracketCount('=MID(A2,FIND("(",A2)+1,3)'), { open: 2, close: 2, deepest: 2 });
});

test('every argument of every Excel function has a plain meaning', async () => {
  const { excelFunctions } = await import('../src/config/excel-functions.js');
  const { splitArgs, helpFor } = await import('../src/config/excel-args.js');
  const missing = [];
  for (const f of excelFunctions()) {
    if (f.name.startsWith('.')) continue;
    for (const a of splitArgs(f.args)) if (!helpFor(a.name, f.name)) missing.push(`${f.name}.${a.name}`);
  }
  assert.deepEqual(missing, []);
});

test('example references are found and split by argument', async () => {
  const { callArgs, refsIn } = await import('../src/components/xlgrid.js');
  assert.deepEqual(callArgs('=AMORLINC(B1,B2,B3,0,1,20%)', 'AMORLINC'), ['B1', 'B2', 'B3', '0', '1', '20%']);
  assert.deepEqual(refsIn('=SUMIFS(D2:D7,B2:B7,"B9",F2)'), ['D2:D7', 'B2:B7', 'F2']);
});
