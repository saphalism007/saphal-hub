// The owner's three Obsidian vaults (iCloud, so the same vaults open on Mac, iPhone and iPad) and the
// obsidian:// addresses that open them. Obsidian must be installed on the device for the links to work.
export const VAULTS = [
  { id: 'ca', name: 'Saphal CA Intelligence', icon: 'Landmark', blurb: 'Practice knowledge: tax, law, audit and NFRS notes, client learnings, notices and how they were handled.' },
  { id: 'market', name: 'Saphal Market Intelligence', icon: 'ChartLine', blurb: 'Markets and business: NEPSE, sectors, companies, budgets and economic notes.' },
  { id: 'universe', name: 'Saphal Knowledge Universe', icon: 'Globe', blurb: 'Everything else worth keeping: books, ideas, learning, plans and personal notes.' },
];

export const vaultById = Object.fromEntries(VAULTS.map((v) => [v.id, v]));

const enc = encodeURIComponent;
export const openVault = (v) => `obsidian://open?vault=${enc(v.name)}`;
export const openNote = (v, file) => `obsidian://open?vault=${enc(v.name)}&file=${enc(file)}`;
export const searchVault = (v, q) => `obsidian://search?vault=${enc(v.name)}${q ? `&query=${enc(q)}` : ''}`;
// A note name may not contain \ / : * ? " < > | in Obsidian, so those are replaced.
export const safeName = (s) => String(s || 'Untitled').replace(/[\\/:*?"<>|#^[\]]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'Untitled';
export const newNote = (v, name, content = '', folder = '') =>
  `obsidian://new?vault=${enc(v.name)}&file=${enc((folder ? `${folder}/` : '') + safeName(name))}${content ? `&content=${enc(content)}` : ''}`;

// Ready note shapes for daily practice. {date} is today's BS date with AD.
export const TEMPLATES = [
  { id: 'meeting', vault: 'ca', folder: 'Clients', label: 'Client meeting', name: 'Meeting {date}', body: '## Client\n\n## Attendees\n\n## Points discussed\n- \n\n## Decisions\n- \n\n## Action items and due dates (BS)\n- [ ] \n\n## Fees discussed\n' },
  { id: 'notice', vault: 'ca', folder: 'IRD notices', label: 'IRD notice log', name: 'Notice {date}', body: '## Client and PAN\n\n## Notice type, section and date received (BS)\n\n## Reply due (BS)\n\n## Issues raised\n- \n\n## Documents to collect\n- [ ] \n\n## Reply filed and outcome\n' },
  { id: 'learning', vault: 'ca', folder: 'Learnings', label: 'Practice learning', name: 'Learning {date}', body: '## What happened\n\n## The rule (Act, section, circular)\n\n## What to do next time\n' },
  { id: 'market', vault: 'market', folder: 'Daily', label: 'Market note', name: 'Market {date}', body: '## NEPSE today\n\n## Sectors and stocks to watch\n- \n\n## News that matters\n- \n\n## Ideas\n' },
  { id: 'idea', vault: 'universe', folder: 'Inbox', label: 'Idea or reading', name: 'Note {date}', body: '## Idea\n\n## Why it matters\n\n## Next step\n' },
];
