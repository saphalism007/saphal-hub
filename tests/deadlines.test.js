import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildDeadlines, itemsFor, statusOf, fyStartOf } from '../src/lib/deadlines.js';
import { complianceById } from '../src/config/compliance.js';

const iso = (d) => `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;

test('monthly TDS falls on the 25th of the following month, inside the FY', () => {
  const items = itemsFor(complianceById('tds'), 2083);
  assert.equal(items.length, 12);
  assert.equal(iso(items[0].due), '2083-04-25'); // Ashadh 2083 TDS due 25 Shrawan 2083
  assert.equal(iso(items[11].due), '2084-03-25'); // Jestha 2084 TDS due 25 Ashadh 2084
});

test('annual and instalment dates use the last day of the BS month', () => {
  assert.equal(iso(itemsFor(complianceById('itr'), 2083)[0].due), '2083-06-31'); // Ashwin end
  assert.equal(iso(itemsFor(complianceById('agm'), 2083)[0].due), '2083-09-30'); // Poush end
  const adv = itemsFor(complianceById('advance'), 2083).map((i) => iso(i.due));
  assert.deepEqual(adv, ['2083-09-30', '2083-12-30', '2084-03-32']);
});

test('status, start date and done ticks', () => {
  const today = new Date(2026, 11, 2); // 16 Mangsir 2083
  assert.equal(fyStartOf({ y: 2083, m: 8 }), 2083);
  const s = {
    clients: [{ id: 'a', name: 'A Pvt Ltd', ticks: ['ssf', 'tds'], startBs: '2083-08-01' }],
    deadlines: [{ id: 'x', clientId: 'a', title: 'Licence renewal', due: '2083-08-20' }],
    deadlineDone: { 'a|tds|2083-07': 1 },
  };
  const list = buildDeadlines(s, 2083, today);
  assert.ok(list.every((d) => d.dueIso >= '2083-08-01'));
  const ssfKartik = list.find((d) => d.key === 'a|ssf|2083-07'); // due 15 Mangsir = 1 Dec 2026
  assert.equal(ssfKartik.status, 'overdue');
  assert.equal(list.find((d) => d.key === 'a|tds|2083-07').status, 'done');
  assert.equal(list.find((d) => d.key === 'custom|x').status, 'soon');
  assert.equal(statusOf(new Date(2026, 11, 30), false, today), 'upcoming');
});
