import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capitalGainsTax } from '../src/tools/capital-gains.js';
import { businessTax } from '../src/tools/business-tax.js';
import { taxSaver } from '../src/tools/tax-saver.js';
import { DOC_LISTS, DOC_GROUPS, docProgress, docMessage, docListById } from '../src/config/doc-checklists.js';
import { FEATURE_GROUPS } from '../src/config/features.js';

test('capital gains: land held 7 years matches the library example', () => {
  const r = capitalGainsTax({ asset: 'land', seller: 'individual', sale: 12000000, cost: 7000000, years: 7 });
  assert.equal(r.gain, 5000000);
  assert.equal(r.rate, 0.075);
  assert.equal(r.tax, 375000);
});

test('capital gains: holding periods, sellers and exemptions', () => {
  assert.equal(capitalGainsTax({ asset: 'land', seller: 'individual', sale: 100, cost: 0, years: 4 }).rate, 0.10);
  assert.equal(capitalGainsTax({ asset: 'land', seller: 'individual', sale: 100, cost: 0, years: 2, compulsory: true }).rate, 0.025);
  assert.equal(capitalGainsTax({ asset: 'land', seller: 'individual', sale: 5000000, cost: 0, years: 12, dwelling: true }).exempt, true);
  assert.equal(capitalGainsTax({ asset: 'land', seller: 'individual', sale: 900000, cost: 0, years: 2, dwelling: true }).exempt, true);
  assert.equal(capitalGainsTax({ asset: 'land', seller: 'individual', sale: 5000000, cost: 0, years: 3, dwelling: true }).exempt, false);
  assert.equal(capitalGainsTax({ asset: 'listed', seller: 'individual', sale: 100, cost: 0, days: 366 }).rate, 0.075);
  assert.equal(capitalGainsTax({ asset: 'listed', seller: 'individual', sale: 100, cost: 0, days: 365 }).rate, 0.10);
  assert.equal(capitalGainsTax({ asset: 'listed', seller: 'entity', sale: 100, cost: 0 }).rate, 0.10);
  assert.equal(capitalGainsTax({ asset: 'unlisted', seller: 'entity', sale: 100, cost: 0 }).rate, 0.15);
  assert.equal(capitalGainsTax({ asset: 'unlisted', seller: 'other', sale: 100, cost: 0 }).rate, 0.25);
  const ent = capitalGainsTax({ asset: 'land', seller: 'entity', sale: 1000000, cost: 600000 });
  assert.equal(ent.final, false);
  assert.equal(ent.tax, 6000);
  assert.equal(ent.returnTax, 100000);
  assert.equal(capitalGainsTax({ asset: 'land', seller: 'individual', sale: 100, cost: 200, years: 9 }).tax, 0);
});

test('business tax: the trading company example gives 15,51,250', () => {
  const r = businessTax({ kind: 'general', profit: 5200000, taxexp: 1400000, cash: 110000, fines: 15000, bookdep: 900000, taxdep: 1120000, donpaid: 400000 });
  assert.equal(r.adjusted, 6505000);
  assert.equal(r.donationAllowed, 300000);
  assert.equal(r.taxable, 6205000);
  assert.equal(r.tax, 1551250);
});

test('business tax: losses, credits, proprietor slabs and refunds', () => {
  const r = businessTax({ kind: 'general', profit: 1000000, loss: 1500000, adv: 10000 });
  assert.equal(r.taxable, 0);
  assert.equal(r.lossCarried, 500000);
  assert.equal(r.payable, -10000);
  assert.equal(businessTax({ kind: 'prop', profit: 3000000 }).tax, 385000);
  assert.equal(businessTax({ kind: 'other', rate: 20, profit: 1000000 }).tax, 200000);
});

test('tax saver: room and saving for the planning article example', () => {
  const r = taxSaver({ assessable: 1900000, contribution: 200000 });
  assert.equal(r.cap, 500000);
  assert.equal(r.room, 300000);
  assert.equal(r.taxNow, 100000);
  assert.equal(r.saveRet, 50000);
  assert.equal(r.saveAll, 56000);
});

test('document checklists: unique ids, known groups, progress and message', () => {
  assert.equal(new Set(DOC_LISTS.map((x) => x.id)).size, DOC_LISTS.length);
  const groups = new Set(DOC_GROUPS.map(([g]) => g));
  for (const l of DOC_LISTS) {
    assert.ok(groups.has(l.group), l.id);
    const ids = l.docs.map(([id]) => id);
    assert.equal(new Set(ids).size, ids.length, `duplicate doc id in ${l.id}`);
  }
  const l = docListById.ward;
  const p = docProgress({ list: 'ward', ticks: [l.docs[0][0], 'gone'] });
  assert.equal(p.done, 1);
  assert.equal(p.total, l.docs.length);
  const msg = docMessage(l, [l.docs[0][0]], 'Ram');
  assert.ok(msg.startsWith('Dear Ram,'));
  assert.ok(!msg.includes(l.docs[0][1]));
  assert.ok(msg.includes(l.docs[1][1]));
});

test('features directory: every item has a hash link, icon and blurb', () => {
  const hrefs = FEATURE_GROUPS.flatMap((g) => g.items.map((x) => x.href));
  assert.equal(new Set(hrefs).size, hrefs.length);
  for (const g of FEATURE_GROUPS) for (const x of g.items) { assert.ok(x.href.startsWith('#/')); assert.ok(x.icon && x.blurb && x.label); }
});

test('document checklists and features point at real articles', async () => {
  const { existsSync } = await import('node:fs');
  const { fileURLToPath } = await import('node:url');
  const root = fileURLToPath(new URL('../content/', import.meta.url));
  for (const l of DOC_LISTS) if (l.article) assert.ok(existsSync(`${root}${l.article}.md`), l.article);
  for (const g of FEATURE_GROUPS) for (const x of g.items) if (x.href.startsWith('#/a/')) assert.ok(existsSync(`${root}${x.href.slice(4)}.md`), x.href);
});
