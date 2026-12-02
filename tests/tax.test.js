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
  assert.equal(s.rows[0].shortfall, 360000); // 90% of 4,00,000 less nil paid
  assert.equal(Math.round(s.rows[0].interest), 13500);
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

import { penaltyAmount, monthsLate } from '../src/tools/_tax.js';
import { penaltyById } from '../src/config/penalties.js';

test('Penalty engine', () => {
  assert.equal(penaltyAmount(penaltyById('vat-29-late-return'), { amount: 300000, days: 40 }).amount, 6000);
  assert.equal(penaltyAmount(penaltyById('vat-29-late-return'), { amount: 10000, days: 5 }).amount, 1000);
  assert.equal(penaltyAmount(penaltyById('vat-26-interest'), { amount: 300000, months: 2 }).amount, 7500);
  assert.equal(penaltyAmount(penaltyById('it-117-late-return'), { amount: 5000000, months: 5 }).amount, 5000);
  assert.equal(penaltyAmount(penaltyById('it-117-late-return'), { amount: 500000, months: 5 }).amount, 500);
  assert.equal(penaltyAmount(penaltyById('ca-81-late-filing'), { amount: 1000000, months: 4 }).amount, 1500);
  assert.equal(monthsLate(new Date(2026, 9, 17), new Date(2026, 10, 18)), 2);
  assert.equal(monthsLate(new Date(2026, 9, 17), new Date(2026, 10, 17)), 1);
});

test('per unit fine with cap (Labour Act contracts)', () => {
  const p = penaltyById('lab-dept-no-contract');
  assert.equal(penaltyAmount(p, { amount: 12 }).amount, 120000);
  assert.equal(penaltyAmount(p, { amount: 80 }).amount, 500000);
});

test('payroll matches the owner workbook method (SSF, 18 lakh gross)', async () => {
  const { payroll } = await import('../src/tools/_payroll.js');
  const r = payroll({ scheme: 'ssf', gross: 1800000, basic: 12170, da: 7370 });
  assert.equal(r.otherPm, 129446);
  assert.equal(r.otherAshadh, 129444);
  assert.equal(r.assessable, 1829208);
  assert.equal(r.retire, 45276);
  assert.equal(r.netTax, 106786);
  assert.equal(r.months[0].tds, 8899);
  assert.equal(r.months[11].tds, 8897);
  assert.ok(r.checks.grossAgrees && r.checks.taxAgrees);
  const pf = payroll({ scheme: 'pf', gross: 1800000, basic: 12170, da: 7380 });
  assert.equal(pf.sstYear, 10000); // 1% social security tax applies outside SSF
});
