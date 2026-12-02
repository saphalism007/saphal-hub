// Regenerates the act tables in the Penalty Master Table article from src/config/penalties.js.
// Run: node scripts/penalty-table.mjs
import fs from 'node:fs';
import { PENALTIES } from '../src/config/penalties.js';

const file = 'content/penalties/master-table/01-penalty-master-table.md';
const src = fs.readFileSync(file, 'utf8');
const start = src.indexOf('\n## Income Tax Act 2058');
const end = src.indexOf('\n## Practical tips');
const acts = [...new Set(PENALTIES.map((p) => p.act))];
const body = acts.map((act) => {
  const rows = PENALTIES.filter((p) => p.act === act).map((p) =>
    `| ${p.section} | ${p.title} | ${p.basis}${p.verify ? ' {{verify}}' : ''} | [Compute](#/tools/penalty?id=${p.id}) |`);
  return `\n## ${act}\n\n| Section | Default | Penalty, fine or interest | Calculator |\n|---|---|---|---|\n${rows.join('\n')}\n`;
}).join('');
fs.writeFileSync(file, src.slice(0, start) + body + src.slice(end));
console.log(`${PENALTIES.length} provisions across ${acts.length} Acts written.`);
