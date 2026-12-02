// Scans the project for banned items: dashes, emoji, decorative arrows and AI style phrases.
// Run: npm run check. Must pass before every commit (see CLAUDE.md).
import fs from 'node:fs';
import fg from 'fast-glob';

const files = fg.sync(['**/*.{js,mjs,css,html,md,json,yml,yaml,webmanifest}'], {
  ignore: ['node_modules/**', 'dist/**', 'dev-dist/**', '.reference/**', 'ICAN CAP III Study Material/**', 'package-lock.json', 'CLAUDE.md', 'scripts/check-style.mjs'],
  dot: true,
});

const RULES = [
  { name: 'em or en dash', re: /[–—]/g },
  { name: 'emoji', re: /\p{Extended_Pictographic}/gu },
  { name: 'decorative arrow', re: /[←-⇿➡⟵-⟿⬅-⬇]/g },
  { name: 'banned phrase', re: /\b(delve|delving|unlock(s|ed|ing)?|seamless(ly)?|game[ -]changer|in today's fast[ -]paced world|elevate(s|d)?|empower(s|ed|ing)?|leverag(e|es|ed|ing) (the|our|your|this|these|it|its))\b/gi },
];

let problems = 0;
for (const f of files) {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const r of RULES) {
      r.re.lastIndex = 0;
      const m = line.match(r.re);
      if (m) { problems++; console.log(`${f}:${i + 1}  ${r.name}: ${JSON.stringify(m[0])}`); }
    }
  });
}
if (problems) { console.log(`\n${problems} problem(s) found.`); process.exit(1); }
console.log(`Style check passed: ${files.length} files, no dashes, emoji, arrows or banned phrases.`);
