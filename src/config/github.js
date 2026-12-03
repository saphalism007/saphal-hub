// The owner's public GitHub projects, gathered in one place as learning material.
// Each has its source on GitHub and, where it has one, a live site on GitHub Pages.
// Checked 3 Dec 2026 against github.com/saphalism007 (public repositories only).

export const GH_USER = 'saphalism007';
export const GH_PROFILE = `https://github.com/${GH_USER}`;
const repo = (name) => `https://github.com/${GH_USER}/${name}`;
const pages = (name) => `https://${GH_USER}.github.io/${name}/`;

export const LEARN_GROUPS = [
  {
    title: 'Accounting, tax and practice',
    items: [
      { name: 'Saphal Hub', repo: 'saphal-hub', live: true, note: 'This app. Library of Nepal tax, company law, audit and NFRS, with tools, deadlines and a work hub for a CA practice.', tags: 'ca tax audit nfrs practice library' },
      { name: 'Saphal Financials', repo: 'nepal-fs-compiler', live: true, note: 'Trial balance to Nepali financial statements under NFRS, NFRS for SMEs, NAS for MEs and NAS for NPOs, with schedules, a tax computation and Excel export.', tags: 'financial statements trial balance nfrs sme npo excel' },
      { name: 'Saphal Manifest', repo: 'manifest', live: true, note: 'Planning and personal manifest app.', tags: 'plan goals' },
    ],
  },
  {
    title: 'Markets and economics',
    items: [
      { name: 'Saphal Stocks', repo: 'saphal-stocks', live: true, note: 'NEPSE study tool: company data, analysis notes, a portfolio tracker and a wealth planner.', tags: 'nepse shares stock market portfolio investment' },
      { name: 'Saphal Economics PhD', repo: 'saphal-economics-phd', live: true, note: 'Roadmap for a PhD in economics: programmes, funding, an encyclopedia of ideas and a research workspace.', tags: 'economics phd research study abroad' },
      { name: 'Saphal Econ Feed', repo: 'saphal-econ-feed', live: false, note: 'Daily economics news feed data used by the economics app. Source only, no site.', tags: 'news feed economics data' },
    ],
  },
  {
    title: 'Languages, reading and music',
    items: [
      { name: 'Saphal Book', repo: 'saphal-book', live: true, note: 'Reading and book notes.', tags: 'books reading notes' },
      { name: "Saphal's Dictionary", repo: 'saphalism007.github.io', live: true, url: `https://${GH_USER}.github.io/`, note: 'Dictionary and word study site.', tags: 'dictionary words english vocabulary' },
      { name: 'Saphal French', repo: 'saphal-french', live: true, note: 'French course with pronunciation written in Devanagari for Nepali speakers.', tags: 'french language course' },
      { name: 'Saphal Russian', repo: 'saphal-russian', live: true, note: 'Russian language course.', tags: 'russian language course' },
      { name: 'Saphal Music', repo: 'saphal-music', live: true, note: 'Guitar and piano lessons and practice.', tags: 'music guitar piano' },
    ],
  },
];

export const LEARN_ITEMS = LEARN_GROUPS.flatMap((g) => g.items.map((x) => ({
  ...x,
  group: g.title,
  site: x.live ? (x.url || pages(x.repo)) : '',
  source: repo(x.repo),
})));
