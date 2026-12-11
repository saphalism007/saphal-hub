import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// The Word and PowerPoint styles sit at the end of components.css. Every rule there
// must start with an of- or pv- class, so it cannot restyle any other screen.
test('Word and PowerPoint styles are scoped to their own screens', () => {
  const css = readFileSync(new URL('../src/styles/components.css', import.meta.url), 'utf8');
  const start = css.indexOf('/* Word and PowerPoint references */');
  assert.ok(start > 0, 'section marker present');
  const body = css.slice(start).replace(/\/\*[\s\S]*?\*\//g, '').replace(/@keyframes[^{]*\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, '');
  const bad = [];
  for (const m of body.matchAll(/([^{}]+)\{/g)) {
    for (const part of m[1].split(',')) {
      const sel = part.trim();
      if (!sel || sel.startsWith('@')) continue;
      if (!/^\.(of|pv)-/.test(sel)) bad.push(sel);
    }
  }
  assert.deepEqual(bad, []);
  const before = css.slice(0, start);
  for (const cls of new Set([...body.matchAll(/\.((?:of|pv)-[\w-]+)/g)].map((x) => x[1]))) {
    assert.ok(!new RegExp(`\\.${cls}(?![\\w-])`).test(before), `${cls} already used earlier`);
  }
});
