import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slabTax, retirementDeduction, advanceTaxInterest, gratuity, ocrFee } from '../src/tools/_tax.js';
import { poolCalc } from '../src/tools/depreciation.js';

test('Schedule 1 slabs FY 2083/84: IRD example of 60 lakh gives 12,45,000', () => {
  assert.equal(Math.round(slabTax(6000000).total), 1245000);
});

test('Slab tax at band edges', () => {
  assert.equal(slabTax(1000000).total, 10000);
  assert.equal(slabTax(1500000).total, 60000);
  assert.equal(slabTax(2500000).total, 260000);
  assert.equal(slabTax(4000000).total, 665000);
  assert.equal(slabTax(1000000, { ssWaived: true }).total, 0);
});

test('Retirement deduction: lower of actual, one third, 5 lakh', () => {
  assert.equal(retirementDeduction(600000, 3000000), 500000);
  assert.equal(retirementDeduction(600000, 900000), 300000);
  assert.equal(retirementDeduction(100000, 900000), 100000);
});

test('Advance tax interest with 90 percent tolerance', () => {
  const r = advanceTaxInterest({ estimate: 1000000, paid: [380000, 300000, 300000], months: [3, 3, 3] });
  assert.equal(r.rows[0].shortfall, 0); // 380,000 is at least 90% of 400,000
  assert.equal(r.rows[1].shortfall, 0); // 680,000 vs 700,000: 97%, within tolerance
  assert.equal(r.rows[1].within, true);
  const s = advanceTaxInterest({ estimate: 1000000, paid: [0, 700000, 300000], months: [3, 3, 3] });
  assert.equal(s.rows[0].shortfall, 400000);
  assert.equal(Math.round(s.rows[0].interest), 15000);
  assert.equal(s.rows[1].interest, 0);
});

test('Gratuity at 8.33 percent per year', () => {
  assert.equal(Math.round(gratuity({ monthlyBasic: 50000, years: 6 })), 299880);
});

test('OCR fee slabs', () => {
  assert.equal(ocrFee(10000000).fee, 16000);
  assert.equal(ocrFee(10000001).fee, 19000);
  assert.equal(ocrFee(100000000).fee, 43000);
  assert.equal(ocrFee(120000000).fee, 49000);
  assert.equal(ocrFee(100000000, 'public').fee, 40000);
  assert.equal(ocrFee(500000000, 'public').fee, 160000);
});

test('Depreciation pool with timing rule and repairs', () => {
  const r = poolCalc({ rate: 0.25, open: 1000000, q1: 0, q2: 300000, q3: 0, disp: 0, rep: 100000 });
  assert.equal(r.base, 1200000);
  assert.equal(r.dep, 300000);
  assert.equal(Math.round(r.repAllowed), 84000);
  assert.equal(Math.round(r.closing), 900000 + 100000 + 16000);
});
