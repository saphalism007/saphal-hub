import { test } from 'node:test';
import assert from 'node:assert/strict';
import { landedCost } from '../src/tools/import-cost.js';
import { dcf } from '../src/tools/valuation.js';
import { emi, schedule } from '../src/tools/loan.js';
import { project } from '../src/tools/projection.js';

const base = { invoiceFcy: 10000, rate: 136.5, freight: 45000, insurance: 5000, otherCv: 0, qty: 1000, cdRate: 0.15, cdPerUnit: 0, exciseRate: 0, excisePerUnit: 0, otherRate: 0, vatRate: 0.13, ait: 0, clearing: 8000, transport: 20000, bank: 6000, demurrage: 0, vatRegistered: true, exciseCredit: false };

test('import cost follows the Customs Act order of charge', () => {
  const r = landedCost(base);
  assert.equal(r.customsValue, 1415000);
  assert.equal(r.cd, 212250);
  assert.equal(r.vat, 211542.5);
  assert.equal(r.cost, 1661250);
  assert.equal(r.perUnit, 1661.25);
  const ex = landedCost({ ...base, exciseRate: 0.1 });
  assert.equal(ex.excise, (1415000 + 212250) * 0.1); // excise on value plus customs duty
  assert.equal(ex.vatBase, 1415000 + 212250 + ex.excise);
  assert.equal(landedCost({ ...base, vatRegistered: false }).cost, 1872792.5);
});

test('DCF matches the worked example', () => {
  const r = dcf({ fcf: [12000000, 13500000, 15000000, 16200000, 17500000], wacc: 0.14, g: 0.05, netDebt: 25000000, shares: 1000000 });
  assert.equal(Math.round(r.ev), 155757121);
  assert.equal(Math.round(r.perShare * 100) / 100, 130.76);
  assert.throws(() => dcf({ fcf: [1], wacc: 0.05, g: 0.05, netDebt: 0 }));
});

test('loan instalment and schedule', () => {
  assert.equal(Math.round(emi(20000000, 0.10, 60)), 424941);
  const s = schedule(1000000, 0.12, 12);
  assert.ok(Math.abs(s.rows.at(-1).bal) < 1e-6);
  assert.equal(emi(120000, 0, 12), 10000);
});

test('projection DSCR', () => {
  const p = project({ revenue: 50000000, growth: 0.1, varPct: 0.62, fixed: 9000000, fixedGrowth: 0.06, depreciation: 2500000, taxRate: 0.25, loan: 20000000, loanRate: 0.10, loanYears: 5, openingCash: 1000000 });
  assert.equal(p.avgDscr.toFixed(2), '2.10');
  assert.equal(p.minDscr.toFixed(2), '1.68');
  assert.ok(p.years[4].bal < 1);
});
