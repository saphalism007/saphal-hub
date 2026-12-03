import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evaluate } from '../src/lib/calc.js';
import { convertUnit, landBreakdown } from '../src/lib/units.js';
import { intWords, amountInWords, toDevanagari, nepaliGroup } from '../src/lib/words.js';
import { parseNrb, convert } from '../src/lib/forex.js';

const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} vs ${b}`);

test('calculator follows desk calculator rules', () => {
  assert.equal(evaluate('2 + 3 * 4'), 14);
  assert.equal(evaluate('(2 + 3) * 4'), 20);
  assert.equal(evaluate('500 + 13%'), 565);
  assert.equal(evaluate('500 - 10%'), 450);
  assert.equal(evaluate('500 * 13%'), 65);
  assert.equal(evaluate('13%'), 0.13);
  assert.equal(evaluate('12 lakh + 1.5 crore'), 16200000);
  assert.equal(evaluate('12,34,567 x 2'), 2469134);
  assert.equal(evaluate('2^10'), 1024);
  assert.equal(evaluate('-2^2'), -4);
  assert.equal(evaluate('5!'), 120);
  assert.equal(evaluate('sqrt(16) + ans', 4), 8);
  assert.equal(evaluate('2(3+4'), 14);
  near(evaluate('2pi'), 2 * Math.PI);
  near(evaluate('sin 30'), 0.5);
  assert.equal(evaluate('25k / 5'), 5000);
  assert.throws(() => evaluate('1/0'), /zero/);
  assert.throws(() => evaluate('2 +'), /Incomplete/);
});

test('units including Nepali land and tola', () => {
  near(convertUnit('area', 1, 'ropani', 'aana'), 16);
  near(convertUnit('area', 1, 'ropani', 'ft2'), 5476);
  near(convertUnit('area', 1, 'bigha', 'kattha'), 20);
  near(convertUnit('area', 1, 'bigha', 'ropani'), 72900 / 5476);
  near(convertUnit('area', 1, 'ropani', 'm2'), 508.73704704, 1e-6);
  near(convertUnit('mass', 1, 'tola', 'g'), 11.6638);
  near(convertUnit('temp', 100, 'c', 'f'), 212);
  near(convertUnit('fuel', 20, 'kml', 'l100'), 5);
  near(convertUnit('length', 1, 'mi', 'km'), 1.609344);
  const lb = landBreakdown(convertUnit('area', 5 + 7 / 16 + 2 / 64, 'ropani', 'm2'));
  assert.deepEqual(lb.ropani, [5, 7, 2, 0]);
});

test('amount in words and Nepali grouping', () => {
  assert.equal(intWords(123456789), 'Twelve Crore Thirty Four Lakh Fifty Six Thousand Seven Hundred Eighty Nine');
  assert.equal(intWords(25000000000), 'Twenty Five Arab');
  assert.equal(amountInWords(1505.5), 'Rupees One Thousand Five Hundred Five and Fifty Paisa Only');
  assert.equal(amountInWords(0), 'Rupees Zero Only');
  assert.equal(toDevanagari('2083/84'), '२०८३/८४');
  assert.equal(nepaliGroup(1234567.5), '12,34,567.50');
  assert.equal(nepaliGroup(999, 0), '999');
});

test('NRB reply is read and converted per unit', () => {
  const fx = parseNrb({ data: { payload: [
    { date: '2026-12-01', rates: [{ currency: { iso3: 'USD', name: 'U.S. Dollar', unit: 1 }, buy: '147.00', sell: '147.60' }] },
    { date: '2026-12-02', published_on: 'x', rates: [{ currency: { iso3: 'USD', name: 'U.S. Dollar', unit: 1 }, buy: '147.39', sell: '147.99' }, { currency: { iso3: 'INR', name: 'Indian Rupee', unit: 100 }, buy: '160.00', sell: '160.15' }] },
  ] } });
  assert.equal(fx.date, '2026-12-02'); assert.equal(fx.rates.length, 2);
  near(convert(100, fx.rates[0]), 14739);
  near(convert(1000, fx.rates[1]), 1600);
  near(convert(1600, fx.rates[1], { toNpr: false }), 1000);
  assert.equal(parseNrb({ data: { payload: [] } }), null);
});

test('compliance finder picks duties from the facts', async () => {
  const { assess } = await import('../src/lib/comply.js');
  const co = assess({ type: 'private', vat: 'yes', turnover: 0, supply: 'both', staff: 5, ssf: 'yes', tdsPay: true });
  assert.deepEqual(co.ticks.sort(), ['advance', 'agm', 'audit', 'itr', 'ocr', 'ssf', 'tds', 'vat']);
  const ind = assess({ type: 'individual', vat: 'no', turnover: 0, supply: 'services', staff: 0, ssf: 'no' });
  assert.deepEqual(ind.ticks, ['itr']);
  const big = assess({ type: 'firm', vat: 'no', turnover: 6000000, supply: 'goods', staff: 0 });
  assert.ok(big.items.some((x) => /Register for VAT/.test(x.title)));
});

test('fee bill totals, TDS on the fee before VAT, numbering by fiscal year', async () => {
  const { billTotals, nextBillNo, fyLabel } = await import('../src/lib/bills.js');
  const t = billTotals({ items: [{ amount: '50000' }, { amount: 10000 }], vat: true, tdsRate: 0.015, paid: 30000 });
  assert.deepEqual([t.sub, t.vat, t.total, t.tds, t.receivable, t.due, t.status], [60000, 7800, 67800, 900, 66900, 36900, 'part']);
  assert.equal(billTotals({ items: [] }).status, 'draft');
  assert.equal(fyLabel('2026-12-03'), '2083/84');
  assert.equal(fyLabel('2026-07-10'), '2082/83');
  assert.equal(nextBillNo([{ no: 'SA/2083/84/007' }, { no: 'SA/2082/83/020' }], '2026-12-03'), 'SA/2083/84/008');
  const { mergeState } = await import('../src/lib/work.js');
  const m = mergeState({ bills: [{ id: 'b1', updatedAt: 2 }], tombstones: { b2: 9 } }, { bills: [{ id: 'b2', updatedAt: 1 }, { id: 'b1', updatedAt: 1, old: true }], tombstones: {} });
  assert.deepEqual(m.bills.map((b) => b.id), ['b1']); assert.ok(!m.bills[0].old);
});
