// Every link inside the library must point at an article that exists: related lists in frontmatter,
// article links in the audit programme, and section ids that match the module registry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODULES } from '../src/config/modules.js';
import { AUDIT_AREAS, AUDIT_SECTORS } from '../src/config/audit-programme.js';

const root = fileURLToPath(new URL('../content/', import.meta.url));
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.md')) files.push(p); } };
walk(root);
const ids = new Set(files.map((f) => f.slice(root.length).replace(/\.md$/, '')));

test('every related id points at an existing article', () => {
  const bad = [];
  for (const f of files) {
    const m = readFileSync(f, 'utf8').match(/^related:\s*\[(.*)\]/m);
    if (!m) continue;
    for (const r of m[1].split(',').map((x) => x.trim()).filter(Boolean)) if (!ids.has(r)) bad.push(`${f.slice(root.length)} -> ${r}`);
  }
  assert.deepEqual(bad, []);
});

test('audit programme guides exist', () => {
  const bad = [...AUDIT_AREAS, ...AUDIT_SECTORS].filter((x) => x.article && !ids.has(x.article)).map((x) => x.article);
  assert.deepEqual(bad, []);
});

test('every content folder is a registered module section', () => {
  const known = new Set(MODULES.flatMap((m) => m.sections.map((s) => `${m.id}/${s.id}`)));
  const bad = [...new Set([...ids].map((i) => i.split('/').slice(0, 2).join('/')))].filter((x) => !known.has(x));
  assert.deepEqual(bad, []);
});
