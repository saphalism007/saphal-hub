import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextDue, completeTask, todayView, buildIcs, mergeState, isoDay, bucketOf } from '../src/lib/work.js';
import { bsToAd, adToBs } from '../src/lib/nepali-date.js';

test('monthly repeat keeps the BS day', () => {
  const from = isoDay(bsToAd(2083, 5, 25)); // 25 Bhadra 2083
  const next = nextDue(from, 'monthly');
  const bs = adToBs(new Date(next + 'T00:00:00'));
  assert.deepEqual([bs.y, bs.m, bs.d], [2083, 6, 25]);
  const yearly = adToBs(new Date(nextDue(isoDay(bsToAd(2083, 3, 32)), 'yearly') + 'T00:00:00'));
  assert.equal(yearly.y, 2084); assert.equal(yearly.m, 3); assert.ok(yearly.d >= 30);
  const q = adToBs(new Date(nextDue(isoDay(bsToAd(2083, 12, 10)), 'quarterly') + 'T00:00:00'));
  assert.deepEqual([q.y, q.m, q.d], [2084, 3, 10]);
  assert.equal(nextDue('2026-12-02', 'weekly'), '2026-12-09');
  assert.equal(nextDue('2026-12-02', 'none'), null);
});

test('completing a repeating task creates the next one with fresh steps', () => {
  const t = { id: 'a', title: 'VAT', due: '2026-12-02', status: 'todo', repeat: 'weekly', checklist: [{ id: 's', text: 'File', done: true }] };
  const next = completeTask(t, Date.now());
  assert.equal(t.status, 'done'); assert.equal(t.repeat, 'none');
  assert.equal(next.due, '2026-12-09'); assert.equal(next.repeat, 'weekly'); assert.equal(next.status, 'todo');
  assert.equal(next.checklist[0].done, false); assert.notEqual(next.id, 'a');
  assert.equal(completeTask({ id: 'b', status: 'todo', repeat: 'none', due: '2026-12-02' }), null);
});

test('today view buckets', () => {
  const now = new Date(2026, 11, 2, 10);
  const tasks = [
    { id: '1', title: 'late', due: '2026-12-01', status: 'todo' },
    { id: '2', title: 'today', due: '2026-12-02', status: 'doing' },
    { id: '3', title: 'soon', due: '2026-12-05', status: 'todo' },
    { id: '4', title: 'wait', status: 'waiting' },
    { id: '5', title: 'done', due: '2026-12-02', status: 'done', doneAt: now.getTime() },
  ];
  const v = todayView(tasks, now);
  assert.deepEqual([v.overdue.length, v.today.length, v.soon.length, v.waiting.length, v.doneToday.length, v.nodate.length], [1, 1, 1, 1, 1, 0]);
  assert.equal(bucketOf(tasks[2], now), 'soon');
});

test('calendar file has events and alerts', () => {
  const ics = buildIcs([{ uid: 'x', title: 'TDS, client; A', due: '2026-12-10' }, { uid: 'y', title: 'Meet', due: '2026-12-11', time: '14:30' }]);
  assert.match(ics, /BEGIN:VCALENDAR/); assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
  assert.match(ics, /DTSTART;VALUE=DATE:20261210/); assert.match(ics, /DTSTART:20261211T143000/);
  assert.ok(ics.includes(String.raw`SUMMARY:TDS\, client\; A`)); assert.equal((ics.match(/BEGIN:VALARM/g) || []).length, 4);
});

test('merging backups keeps newer edits and honours deletions', () => {
  const mine = { bookmarks: ['a'], clients: [{ id: 'c1', name: 'B Co', updatedAt: 5 }], tasks: [{ id: 't1', title: 'old', updatedAt: 1 }, { id: 't3', title: 'keep', updatedAt: 1 }], deadlines: [], tombstones: { t2: 10 }, settings: { team: ['Ram'] } };
  const theirs = { bookmarks: ['b'], clients: [{ id: 'c2', name: 'A Co', updatedAt: 1 }], tasks: [{ id: 't1', title: 'new', updatedAt: 2 }, { id: 't2', title: 'deleted here', updatedAt: 3 }], deadlines: [], tombstones: { t3: 0 }, settings: { team: ['Sita'] } };
  const m = mergeState(mine, theirs);
  assert.deepEqual(m.clients.map((c) => c.name), ['A Co', 'B Co']);
  assert.equal(m.tasks.find((t) => t.id === 't1').title, 'new');
  assert.ok(!m.tasks.some((t) => t.id === 't2'));
  assert.ok(m.tasks.some((t) => t.id === 't3'));
  assert.deepEqual(m.bookmarks.sort(), ['a', 'b']);
  assert.deepEqual(m.settings.team.sort(), ['Ram', 'Sita']);
});

test('an unticked deadline stays unticked after merging an older backup', () => {
  const mine = { deadlineDone: {}, tombstones: { 'dd|c1|tds|4': 20 } };
  const theirs = { deadlineDone: { 'c1|tds|4': 10, 'c1|vat|4': 5 }, tombstones: {} };
  const m = mergeState(mine, theirs);
  assert.deepEqual(Object.keys(m.deadlineDone), ['c1|vat|4']);
  const later = mergeState(m, { deadlineDone: { 'c1|tds|4': 30 }, tombstones: {} });
  assert.ok(later.deadlineDone['c1|tds|4']);
});
