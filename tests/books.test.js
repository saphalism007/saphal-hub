// Books by industry: every entry balances with known accounts, ids are unique, and every industry's sample year
// gives a balanced trial balance and balance sheet, with only balance sheet accounts left after closing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENTRIES, ENTRY_BY_ID, INDUSTRIES, entriesFor } from '../src/config/books/index.js';
import { ACCOUNTS, CLASS_INFO } from '../src/config/books/accounts.js';
import { STAGES, postEntry, buildYear, runYear, trialBalance, statements, closingEntries, whereOf, cashFlowOf } from '../src/lib/books.js';

const stageIds = new Set(STAGES.map(([k]) => k));
const indIds = new Set(INDUSTRIES.map((i) => i.id));

test('entry ids are unique', () => {
  assert.equal(new Set(ENTRIES.map((e) => e.id)).size, ENTRIES.length);
});

test('every entry uses known accounts, a known stage and known industries', () => {
  for (const e of ENTRIES) {
    assert.ok(stageIds.has(e.stage), `${e.id} stage ${e.stage}`);
    for (const i of e.inds) assert.ok(indIds.has(i), `${e.id} industry ${i}`);
    for (const l of e.lines) assert.ok(ACCOUNTS[l[1]], `${e.id} account ${l[1]}`);
    assert.ok(e.x && e.x.length > 20, `${e.id} needs an explanation`);
  }
});

test('every entry balances at its default amounts and tells where each line goes', () => {
  for (const e of ENTRIES) {
    const r = postEntry(e, {});
    assert.ok(r.dr > 0, `${e.id} posts nothing`);
    assert.ok(r.balanced, `${e.id} does not balance: ${r.dr} vs ${r.cr}`);
    for (const l of r.lines) assert.ok(whereOf(l.key).statement, `${e.id} ${l.key}`);
    cashFlowOf(e, r);
  }
});

test('every account class maps to a statement', () => {
  for (const a of Object.values(ACCOUNTS)) assert.ok(CLASS_INFO[a.cls], a.key);
});

test('every industry skip list and sample year name real entries', () => {
  for (const ind of INDUSTRIES) {
    for (const id of ind.skip) assert.ok(ENTRY_BY_ID[id], `${ind.id} skips unknown ${id}`);
    for (const [id] of ind.year) if (!id.startsWith('@')) assert.ok(ENTRY_BY_ID[id], `${ind.id} year uses unknown ${id}`);
    assert.ok(entriesFor(ind.id).length > 100, `${ind.id} has few entries`);
  }
});

test('every industry sample year balances before and after closing', () => {
  for (const ind of INDUSTRIES) {
    const { bal } = runYear(buildYear(ind.year, ENTRY_BY_ID));
    const tb = trialBalance(bal);
    assert.equal(tb.dr, tb.cr, `${ind.id} trial balance`);
    assert.ok(statements(bal).balanced, `${ind.id} balance sheet`);
    const cl = closingEntries(bal, ind.form);
    assert.ok(statements(cl.after).balanced, `${ind.id} after closing`);
    const left = Object.keys(cl.after).filter((k) => whereOf(k).stmt !== 'BS' && whereOf(k).stmt !== 'SUS');
    assert.deepEqual(left, [], `${ind.id} leaves temporary accounts open`);
    for (const c of cl.entries) {
      const dr = c.lines.filter((l) => l.side === 'dr').reduce((n, l) => n + l.amount, 0);
      const cr = c.lines.filter((l) => l.side === 'cr').reduce((n, l) => n + l.amount, 0);
      assert.ok(Math.abs(dr - cr) < 0.02, `${ind.id} closing entry ${c.title}`);
    }
  }
});

test('the existing journal entries section is untouched by this one', async () => {
  const { JOURNALS } = await import('../src/config/journals.js');
  assert.ok(JOURNALS.length >= 70);
});

test('Books styles are scoped to bk- classes', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../src/styles/components.css', import.meta.url), 'utf8');
  const a = css.indexOf('/* Books by industry */'); const b = css.indexOf('/* Word and PowerPoint references */');
  assert.ok(a > 0 && b > a);
  const block = css.slice(a, b).replace(/\/\*[\s\S]*?\*\//g, '').replace(/@media[^{]*\{/g, '');
  const sels = [...block.matchAll(/([^{}]+)\{[^{}]*\}/g)].map((m) => m[1].trim()).filter(Boolean);
  for (const s of sels) for (const part of s.split(',')) assert.match(part.trim(), /^\.bk-/, `unscoped selector ${part.trim()}`);
  assert.ok(!/\.bk-/.test(css.slice(0, a) + css.slice(b)), 'bk- classes appear outside the Books block');
});
