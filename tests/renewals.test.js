import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renewals, renewalAlerts } from '../src/lib/renewals.js';

const now = new Date('2026-12-03T10:00:00');
const base = { profile: { private: null, items: [], done: {} } };

test('firm renewals have future due dates, sorted', () => {
  const list = renewals(base, now);
  assert.ok(list.length >= 4);
  for (let i = 1; i < list.length; i++) assert.ok(list[i].due >= list[i - 1].due);
  const firm = list.find((r) => r.key === 'ican-firm');
  assert.ok(firm.dueBs.includes('2084'), 'firm already renewed for 2083/84, next is Ashadh 2084');
});

test('passport from the private profile shows as an alert when close', () => {
  const s = { profile: { ...base.profile, private: { passport: { number: 'X', expiryAd: '2026-12-08' } } } };
  const a = renewalAlerts(s, now).find((r) => r.key === 'passport');
  assert.equal(a.left, 5);
  assert.equal(a.status, 'soon');
});

test('marking an own item done removes it from alerts', () => {
  const s = { profile: { private: null, items: [{ id: 'a1', title: 'Insurance', due: '2026-12-20' }], done: {} } };
  assert.ok(renewalAlerts(s, now).some((r) => r.key === 'own-a1'));
  s.profile.done['own-a1|2026-12-20'] = 1;
  assert.ok(!renewalAlerts(s, now).some((r) => r.key === 'own-a1'));
});
