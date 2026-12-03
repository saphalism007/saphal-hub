import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AUDIT_AREAS, AUDIT_SECTORS, auditProcs, auditProgress } from '../src/config/audit-programme.js';

test('audit procedure ids are unique across areas and sectors', () => {
  const ids = [...AUDIT_AREAS.flatMap((a) => a.procs), ...AUDIT_SECTORS.flatMap((s) => s.procs)].map(([id]) => id);
  assert.equal(new Set(ids).size, ids.length);
});

test('audit progress counts done, reviewed, not applicable and people', () => {
  const f = { sectors: ['bank'], items: { acc1: { st: 'done', by: 'Sita' }, acc2: { st: 'rev', by: 'Sita' }, acc3: { st: 'na' }, bfi1: { by: 'Ram' } } };
  const all = auditProcs(f.sectors).length;
  const p = auditProgress(f);
  assert.equal(p.total, all - 1);
  assert.equal(p.done, 2);
  assert.equal(p.rev, 1);
  assert.deepEqual(p.by.Sita, { total: 2, done: 2 });
  assert.equal(p.by.Ram.total, 1);
});
