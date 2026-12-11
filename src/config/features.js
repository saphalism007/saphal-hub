// Every screen in the app, grouped by what you are trying to do. The sidebar, the All features page and
// search read this list, so a new screen added here shows up everywhere. `side: true` puts it in the sidebar.

export const FEATURE_GROUPS = [
  {
    id: 'know', title: 'Look something up', blurb: 'The library and the reference tables.',
    items: [
      { href: '#/library', icon: 'Library', label: 'Library', blurb: 'Every article by module: tax, law, audit, NFRS, practice and more.', side: true },
      { href: '#/standards', icon: 'BookOpenCheck', label: 'NFRS and NAS', blurb: 'Each standard: key rules, preparing statements, audit checks, disclosures.', side: true },
      { href: '#/acts', icon: 'Scale', label: 'Acts and laws index', blurb: 'Every Act the library covers, with the articles and sections.', side: true },
      { href: '#/fines', icon: 'Table', label: 'Penalties and fines', blurb: 'Every fine, fee and interest provision in one table.', side: true },
      { href: '#/tools/rates', icon: 'Percent', label: 'All rates', blurb: 'Slabs, TDS, entity rates, capital gains, VAT, depreciation, payroll.' },
      { href: '#/a/tax/direct-tax/23-inclusions-and-deductions-allowed-and-not-allowed', icon: 'ListChecks', label: 'Deductions allowed and not allowed', blurb: 'Inclusions, full deductions, limited deductions and blocked items with sections.' },
      { href: '#/excel', icon: 'FileSpreadsheet', label: 'Excel reference', blurb: 'All 532 functions with examples, Windows and Mac shortcuts, pivots and automation.', side: true },
      { href: '#/word', icon: 'FileType', label: 'Word reference', blurb: 'Every ribbon feature with steps, field codes with live results, mail merge and report recipes, shortcuts.', side: true },
      { href: '#/powerpoint', icon: 'Presentation', label: 'PowerPoint reference', blurb: 'Every ribbon feature, animations and transitions with previews, presentation recipes, shortcuts.', side: true },
      { href: '#/glossary', icon: 'Languages', label: 'Glossary', blurb: 'Nepali and English terms used in practice.', side: true },
      { href: '#/links', icon: 'Link', label: 'Important links', blurb: 'IRD, OCR, NRB, SEBON, SSF and other portals.', side: true },
      { href: '#/saved', icon: 'Bookmark', label: 'Bookmarks and notes', blurb: 'Articles you saved, your notes and highlights.', side: true },
    ],
  },
  {
    id: 'calc', title: 'Calculate', blurb: 'Nepal calculators with the working shown.',
    items: [
      { href: '#/tools', icon: 'Wrench', label: 'All tools', blurb: 'Every calculator grouped by topic.', side: true },
      { href: '#/tools/calc?tab=calc', icon: 'Calculator', label: 'Calculator', blurb: 'Calculator with VAT and TDS keys and history.', side: true },
      { href: '#/tools/date', icon: 'ArrowLeftRight', label: 'Date converter', blurb: 'BS and AD either way, days between dates.', side: true },
      { href: '#/tools/calendar', icon: 'CalendarDays', label: 'Nepali calendar', blurb: 'BS months with AD dates, like Hamro Patro.', side: true },
      { href: '#/tools/calc?tab=units', icon: 'Ruler', label: 'Unit converter', blurb: 'Land, weight, length and more.', side: true },
      { href: '#/tools/calc?tab=fx', icon: 'Banknote', label: 'Currency converter', blurb: 'Every currency at NRB rates.', side: true },
      { href: '#/tools/business-tax', icon: 'FileSpreadsheet', label: 'Business income tax', blurb: 'Profit to tax payable with add backs and limits.' },
      { href: '#/tools/salary-tds', icon: 'Receipt', label: 'Salary TDS', blurb: 'Annual tax and monthly TDS for an employee.' },
      { href: '#/tools/capital-gains', icon: 'Landmark', label: 'Capital gains tax', blurb: 'Land, buildings and shares.' },
      { href: '#/tools/tax-saver', icon: 'HandCoins', label: 'Tax saver', blurb: 'CIT, SSF and insurance room and the tax saved.' },
      { href: '#/tools/vat-tds', icon: 'Percent', label: 'VAT and TDS', blurb: 'Inclusive, exclusive and every TDS type.' },
      { href: '#/tools/advance-tax', icon: 'Calculator', label: 'Advance tax', blurb: 'Instalments and interest on shortfall.' },
      { href: '#/tools/penalty', icon: 'Gavel', label: 'Penalty and interest', blurb: 'Any provision, amount and dates.' },
      { href: '#/tools/payroll', icon: 'Users', label: 'Payroll', blurb: 'SSF and non SSF salary sheet.' },
      { href: '#/journal', icon: 'BookText', label: 'Journal entries', blurb: 'Over 70 Nepal entries that balance.', side: true },
      { href: '#/books', icon: 'BookMarked', label: 'Books by industry', blurb: 'Every entry for 31 industries, opening to closing, with where each line goes.', side: true },
    ],
  },
  {
    id: 'clients', title: 'Serve clients', blurb: 'Registrations, compliance and what to ask for.',
    items: [
      { href: '#/checklists', icon: 'ClipboardList', label: 'Document checklists', blurb: 'Open, change or close a business: what to collect, ticked per client.', side: true },
      { href: '#/comply', icon: 'Route', label: 'Compliance finder', blurb: 'Answer a few questions, get every registration and filing that applies.', side: true },
      { href: '#/deadlines', icon: 'CalendarClock', label: 'Deadlines', blurb: 'Statutory due dates and your own, by client.', side: true },
      { href: '#/messages', icon: 'MessageSquareText', label: 'Client messages', blurb: 'Reminders, document requests and fee texts in English or Nepali.', side: true },
      { href: '#/drafts', icon: 'FileText', label: 'Drafts and letters', blurb: 'Engagement and representation letters, board minutes, AGM notices.', side: true },
      { href: '#/foreign', icon: 'Handshake', label: 'Foreign clients desk', blurb: 'Branch, liaison or subsidiary, country profiles, treaties and a client brief.', side: true },
      { href: '#/tools/foreign-payment', icon: 'Globe', label: 'Paying a foreign party', blurb: 'TDS, treaty cap, reverse charge VAT and gross up.' },
      { href: '#/tools/branch-tax', icon: 'Building2', label: 'Foreign branch tax', blurb: 'Branch profit tax and 5% on repatriation.' },
      { href: '#/services', icon: 'BriefcaseBusiness', label: 'Our services', blurb: 'What the firm offers, ready to share.', side: true },
    ],
  },
  {
    id: 'practice', title: 'Run the practice', blurb: 'Work, audits, time and billing.',
    items: [
      { href: '#/work', icon: 'ListTodo', label: 'Work', blurb: 'Tasks, clients and checklists for recurring work.', side: true },
      { href: '#/portfolio', icon: 'Briefcase', label: 'Client portfolio', blurb: 'Every client by service and year, with status.', side: true },
      { href: '#/audit', icon: 'ClipboardCheck', label: 'Audit files', blurb: 'Full audit programme by area and sector, assigned to the team.', side: true },
      { href: '#/routine', icon: 'ListChecks', label: 'Routines', blurb: 'Daily, weekly and monthly habits.', side: true },
      { href: '#/time', icon: 'Clock', label: 'Time', blurb: 'Timer and time log by client.', side: true },
      { href: '#/bills', icon: 'Receipt', label: 'Fee bills', blurb: 'Fee notes with VAT and TDS, paid status.', side: true },
      { href: '#/notebook', icon: 'NotebookPen', label: 'Diary and notebook', blurb: 'Daily diary, notes and folders.', side: true },
      { href: '#/firm', icon: 'Building2', label: 'My Firm', blurb: 'Firm registrations, renewals, profile and contacts.', side: true },
    ],
  },
  {
    id: 'grow', title: 'Learn and grow', blurb: 'Skills, AI and new work.',
    items: [
      { href: '#/learn', icon: 'GraduationCap', label: 'Learning hub', blurb: 'Public projects kept as study material, with live sites and source.', side: true },
      { href: '#/obsidian', icon: 'Gem', label: 'Obsidian vaults', blurb: 'Open, search and capture notes in your three vaults.', side: true },
      { href: '#/ai', icon: 'MessageSquareText', label: 'AI assistants', blurb: 'Open Claude, ChatGPT, Gemini or NotebookLM in one tap.', side: true },
      { href: '#/m/global', icon: 'Globe', label: 'International outsourcing', blurb: 'Find, win and deliver bookkeeping work for overseas clients.' },
    ],
  },
];

export const FEATURES = FEATURE_GROUPS.flatMap((g) => g.items.map((x) => ({ ...x, group: g.title })));
