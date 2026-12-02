// Statutory compliances the Deadlines tracker generates for each client.
// Due date rules, with the law behind each. Checked 2 Dec 2026 against the articles in this library.
// Where a due date falls on a public holiday, the law moves it to the next working day; the tracker shows the statutory date.
//
// kind:
//   monthly   period = each BS month; due on day `day` of the following month
//   annual    due on the last day of BS month `month` (counted from the FY), for the FY shown in `fyOffset`
//   instalments  advance tax, last day of Poush, Chaitra and Ashadh within the FY

export const COMPLIANCES = [
  {
    id: 'tds',
    label: 'TDS deposit and e-TDS return',
    short: 'TDS',
    kind: 'monthly',
    day: 25,
    law: 'Income Tax Act 2058, section 90: within 25 days of the end of the month',
    article: 'tax/direct-tax/13-tds',
  },
  {
    id: 'vat',
    label: 'VAT return and payment (monthly)',
    short: 'VAT',
    kind: 'monthly',
    day: 25,
    law: 'Value Added Tax Act 2052, section 19: within 25 days of the end of the tax period',
    article: 'tax/indirect-tax/03-credit-returns-refunds',
  },
  {
    id: 'ssf',
    label: 'SSF contribution deposit',
    short: 'SSF',
    kind: 'monthly',
    day: 15,
    law: 'Contribution Based Social Security Act 2074 and SSF Operating Procedure: within 15 days of the end of the month',
    article: 'law/corporate-laws/04-social-security-and-bonus',
  },
  {
    id: 'excise',
    label: 'Excise return (licensees)',
    short: 'Excise',
    kind: 'monthly',
    day: 25,
    law: 'Excise Duty Act 2058 and Rules 2059: duty collected under self removal is deposited, with the monthly return, by the 25th of the following month',
    article: 'tax/indirect-tax/05-excise-duty',
  },
  {
    id: 'advance',
    label: 'Advance tax instalment',
    short: 'Advance tax',
    kind: 'instalments',
    law: 'Income Tax Act 2058, section 94: 40% by Poush end, 70% by Chaitra end, 100% by Ashadh end',
    article: 'tax/direct-tax/14-advance-tax',
  },
  {
    id: 'itr',
    label: 'Income tax return for the previous FY',
    short: 'Income tax return',
    kind: 'annual',
    month: 6, // Ashwin
    law: 'Income Tax Act 2058, section 96: within three months of the year end (Ashwin end), extendable on application to Poush end',
    article: 'tax/direct-tax/15-returns-and-assessment',
  },
  {
    id: 'audit',
    label: 'Audit report signed for the previous FY (firm target)',
    short: 'Audit',
    kind: 'annual',
    month: 5, // Bhadra, so the audited accounts support the return due in Ashwin
    target: true,
    law: 'Firm target, not a statutory date: audited accounts are needed for the return and the AGM. Change it per client with a custom item if needed.',
    article: 'audit/standards/09-practical-audit-checklists',
  },
  {
    id: 'agm',
    label: 'AGM for the previous FY',
    short: 'AGM',
    kind: 'annual',
    month: 9, // Poush
    law: 'Companies Act 2063, section 76: within six months of the end of the financial year',
    article: 'law/lifecycle/04-annual-and-event-compliance',
  },
  {
    id: 'ocr',
    label: 'OCR annual return and audited accounts',
    short: 'OCR return',
    kind: 'annual',
    month: 9, // Poush
    law: 'Companies Act 2063, section 80(2): audited accounts to OCR within six months of the year end (Poush end). A public company also files its AGM return within 30 days of the AGM.',
    article: 'law/lifecycle/04-annual-and-event-compliance',
  },
];

export const complianceById = (id) => COMPLIANCES.find((c) => c.id === id);

export const CLIENT_TYPES = [
  ['private', 'Private company'],
  ['public', 'Public company'],
  ['firm', 'Partnership or proprietorship'],
  ['ngo', 'NGO or not for profit'],
  ['coop', 'Cooperative'],
  ['individual', 'Individual'],
  ['other', 'Other'],
];

// Sensible starting ticks for a new client of each type. The user can change them.
export const DEFAULT_TICKS = {
  private: ['tds', 'vat', 'ssf', 'advance', 'itr', 'audit', 'agm', 'ocr'],
  public: ['tds', 'vat', 'ssf', 'advance', 'itr', 'audit', 'agm', 'ocr'],
  firm: ['tds', 'vat', 'advance', 'itr'],
  ngo: ['tds', 'ssf', 'itr', 'audit'],
  coop: ['tds', 'ssf', 'advance', 'itr', 'audit'],
  individual: ['advance', 'itr'],
  other: ['tds', 'itr'],
};
