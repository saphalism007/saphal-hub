import { test } from 'node:test';
import assert from 'node:assert/strict';
import { portfolio, periodKey, routineNow, nextStatus, engId, ENG_STATUS } from '../src/lib/portfolio.js';
import { mergeState } from '../src/lib/work.js';

const base = () => ({ clients: [{ id: 'c1', name: 'Alpha Traders', fee: '1,20,000', ticks: [] }, { id: 'c2', name: 'Beta Pvt. Ltd.', ticks: [] }], tasks: [], bills: [], timelogs: [], deadlines: [], deadlineDone: {}, engagements: [], routines: [], routineDone: {}, tombstones: {} });

test('portfolio totals fees, billing, hours and engagement progress', () => {
  const s = base();
  s.bills.push({ id: 'b1', clientId: 'c1', date: '2026-10-01', items: [{ amount: '80000' }], vat: true, tdsRate: 0.015, paid: 40000 });
  s.timelogs.push({ id: 't1', clientId: 'c1', start: new Date('2026-11-01T10:00:00').getTime(), minutes: 150 });
  s.engagements.push({ id: engId('c1', '2083/84', 'audit'), status: 'done' }, { id: engId('c1', '2083/84', 'itr'), status: 'doing' });
  const p = portfolio(s, 2083, new Date('2026-12-03T10:00:00'));
  const a = p.rows.find((r) => r.c.id === 'c1');
  assert.equal(a.fee, 120000); assert.equal(a.billed, 80000); assert.equal(a.received, 40000);
  assert.equal(a.hours, 2.5); assert.equal(a.progress, 0.5);
  assert.equal(p.totals.clients, 2); assert.equal(p.totals.perHour, 32000);
});

test('status cycles through every stage and back to the start', () => {
  let st = '';
  for (let i = 0; i < ENG_STATUS.length; i++) st = nextStatus(st);
  assert.equal(st, '');
});

test('routine periods: day, week from Sunday, BS month', () => {
  const d = new Date('2026-12-03T10:00:00'); // a Thursday
  assert.equal(periodKey('day', d), 'd2026-12-03');
  assert.equal(periodKey('week', d), 'w2026-11-29');
  assert.equal(periodKey('month', d), 'm2083-08');
  const s = { routines: [{ id: 'r1', title: 'Bank', every: 'day' }], routineDone: { 'r1|d2026-12-03': 1 } };
  assert.equal(routineNow(s, d)[0].done, true);
  assert.equal(routineNow(s, new Date('2026-12-04T10:00:00'))[0].done, false);
});

test('merging keeps engagements and honours unticked routines', () => {
  const a = { ...base(), engagements: [{ id: 'x', status: 'done', updatedAt: 2 }], routineDone: {}, tombstones: { 'rd|r1|d1': 5 } };
  const b = { ...base(), engagements: [{ id: 'x', status: 'doing', updatedAt: 1 }], routineDone: { 'r1|d1': 3, 'r1|d2': 3 } };
  const m = mergeState(a, b);
  assert.equal(m.engagements[0].status, 'done');
  assert.deepEqual(Object.keys(m.routineDone), ['r1|d2']);
});
