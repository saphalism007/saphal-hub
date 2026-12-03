import { test } from 'node:test';
import assert from 'node:assert/strict';
import { branchTax } from '../src/tools/branch-tax.js';
import { foreignPayment } from '../src/tools/foreign-payment.js';
import { COUNTRIES, interestCap, suggestRoute, ROUTES } from '../src/config/countries.js';

test('branch tax: library example and full repatriation rate of 28.75%', () => {
  const r = branchTax({ profit: 40000000, repatriate: 20000000 });
  assert.equal(r.tax, 10000000);
  assert.equal(r.rtax, 1000000);
  assert.equal(r.net, 19000000);
  assert.equal(r.total, 11000000);
  const all = branchTax({ profit: 1000000 });
  assert.equal(Math.round(all.effective * 10000) / 100, 28.75);
  assert.equal(branchTax({ profit: 1000000, repatriate: 5000000 }).sent, 750000);
});

test('foreign payment: UK gross up example, treaty interest caps, dividend and contract', () => {
  const uk = foreignPayment({ type: 'service', amount: 1000000, country: 'uk', grossUp: true });
  assert.equal(Math.round(uk.gross), 1176471);
  assert.equal(Math.round(uk.net), 1000000);
  assert.equal(Math.round(uk.vat), 152941);
  assert.equal(foreignPayment({ type: 'interest', amount: 100, country: 'china' }).rate, 0.10);
  assert.equal(foreignPayment({ type: 'interest', amount: 100, country: 'india' }).rate, 0.15);
  assert.equal(foreignPayment({ type: 'interest', amount: 100, country: 'india', bank: true }).rate, 0.10);
  assert.equal(foreignPayment({ type: 'interest', amount: 100, country: 'usa', bank: true }).rate, 0.15);
  assert.equal(foreignPayment({ type: 'dividend', amount: 100 }).rate, 0.05);
  const c = foreignPayment({ type: 'contract', amount: 100 });
  assert.equal(c.rate, 0.05);
  assert.equal(c.vat, 0);
});

test('countries: unique ids, treaty list of eleven, route suggestions', () => {
  assert.equal(new Set(COUNTRIES.map((c) => c.id)).size, COUNTRIES.length);
  assert.equal(COUNTRIES.filter((c) => c.treaty).length, 11);
  for (const c of COUNTRIES) assert.ok(c.framework && c.yearEnd && c.currency && Array.isArray(c.notes), c.id);
  assert.equal(interestCap('qatar'), 0.10);
  assert.equal(suggestRoute({ earn: false }), 'liaison');
  assert.equal(suggestRoute({ earn: true, longTerm: false }), 'branch');
  assert.equal(suggestRoute({ earn: true, longTerm: true }), 'subsidiary');
  assert.equal(suggestRoute({ earn: true, partner: true }), 'jv');
  for (const id of ['liaison', 'branch', 'subsidiary', 'jv']) assert.ok(ROUTES.find((r) => r.id === id));
});
