import test from 'node:test';
import assert from 'node:assert/strict';
import { VAULTS, openVault, searchVault, newNote, safeName, TEMPLATES, vaultById } from '../src/config/obsidian.js';
import { formatBoth } from '../src/lib/nepali-date.js';

test('three vaults with obsidian links', () => {
  assert.equal(VAULTS.length, 3);
  assert.equal(openVault(VAULTS[0]), 'obsidian://open?vault=Saphal%20CA%20Intelligence');
  assert.match(searchVault(VAULTS[1], 'NEPSE today'), /vault=Saphal%20Market%20Intelligence&query=NEPSE%20today$/);
});

test('new note names are safe and placed in the folder', () => {
  assert.equal(safeName('A/B: c?'), 'A B c');
  const u = newNote(VAULTS[2], 'Idea', 'Body', 'Inbox');
  assert.match(u, /^obsidian:\/\/new\?vault=Saphal%20Knowledge%20Universe&file=Inbox%2FIdea&content=Body$/);
  TEMPLATES.forEach((t) => assert.ok(vaultById[t.vault], t.id));
});

test('dates show BS first with AD after', () => {
  assert.equal(formatBoth('2026-12-02'), '16 Mangsir 2083 (2 December 2026)');
});
