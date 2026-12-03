// The firm and the proprietor: public, professional details only, taken from the firm's ICAN certificates,
// the 2083/84 renewal proof, the letterhead, the ward business registration and the CV (3 Dec 2026).
// Identity numbers (citizenship, national ID, passport), family names and the date of birth are NOT kept here,
// because this file is published. They stay in a private file on the owner's devices (see My Firm, Private details).

export const FIRM = {
  name: 'Saphal & Associates, Chartered Accountants',
  nameNp: 'सफल एण्ड एसोसिएट्स, चार्टर्ड एकाउन्टेन्ट्स',
  type: 'Sole proprietorship accounting firm registered with ICAN',
  city: 'Lalitpur',
  address: 'Patan, Lalitpur, Nepal',
  businessPlace: 'Subahal, Ward 8, Lalitpur Metropolitan City, Bagmati Province',
  phone: '+977-9861117529',
  email: 'saphalandassociates@gmail.com',
  website: 'https://casaphalmaharjan.com.np',
  websiteLabel: 'casaphalmaharjan.com.np',
  pan: '114643830',
  practice: 'Audit and accounting (as registered with the ward)',
};

// Registration numbers as printed on the letterhead and certificates.
export const REGISTRATIONS = [
  { label: 'ICAN membership', value: 'No. 2358', detail: 'Chartered Accountant member from 17 January 2025 (4 Magh 2081).', by: 'The Institute of Chartered Accountants of Nepal' },
  { label: 'Certificate of Practice (COP)', value: 'No. 1596', detail: 'Issued 4 August 2025 (19 Shrawan 2082). Valid to Ashadh end each year and renewed yearly; the 2083/84 firm renewal proof lists COP 1596.', by: 'ICAN' },
  { label: 'Firm registration', value: 'No. 1421', detail: 'Sole proprietorship accounting firm registered 4 August 2025 (19 Shrawan 2082). Renewed for FY 2083/84 up to 16 July 2027 under Rule 59 of the Nepal Chartered Accountants Regulation (renewal proof dated 16 August 2026).', by: 'ICAN' },
  { label: 'PAN', value: '114643830', detail: 'Permanent Account Number of the firm, as on the letterhead.', by: 'Inland Revenue Department' },
  { label: 'Ward business registration', value: 'Lalitpur Metropolitan City, Ward 8', detail: 'Registered 26 Shrawan 2082 for FY 2082/83 as audit and accounting. Business tax is renewed each fiscal year between Shrawan and Ashadh end; late renewal attracts a 15% fine on the tax, as printed on the certificate.', by: 'Lalitpur Metropolitan City' },
];

export const PROPRIETOR = {
  name: 'CA Saphal Maharjan',
  nameNp: 'सफल महर्जन',
  title: 'Proprietor, Saphal & Associates, Chartered Accountants',
  summary: 'Accounting and audit professional with over eight years of experience across NGOs and INGOs, hydropower, manufacturing, trading, banking and financial institutions, insurance, hospitality and education. Founder of Saphal Consulting Services and of Saphal & Associates, Chartered Accountants, serving clients in audit, accounting, tax, legal compliance and bookkeeping.',
  qualifications: [
    'Chartered Accountant, The Institute of Chartered Accountants of India (ICAI), 2022',
    'Member No. 2358, The Institute of Chartered Accountants of Nepal (ICAN), 2025',
    'Bachelor of Business Studies (BBS), Tribhuvan University, 2022',
    "Master's degree in Economics, in progress (2025 to 2027)",
    'Higher secondary, St. Xavier\'s College; school, HVP Nepal School',
  ],
  experience: [
    { from: 'April 2025', to: 'Present', role: 'Proprietor', org: 'Saphal & Associates, Chartered Accountants', place: 'Lalitpur',
      points: ['Statutory, internal and donor audits and advisory for NGOs and INGOs, hydropower, manufacturing, trading, banks and financial institutions, insurance, hospitality, education and services.', 'Reporting under NAS for NPOs, NFRS and IFRS with donor and regulatory requirements.', 'Reviews of internal control over procurement, payroll, cash and bank, fixed assets and project spending; audit reports and management letters for boards, donors and regulators.'] },
    { from: 'November 2023', to: 'April 2025', role: 'Senior Accounting and Financial Analyst', org: 'Infomerics Credit Rating Nepal Limited', place: 'Kathmandu',
      points: ['Financial analysis for credit ratings across hydropower, manufacturing, trading, banking, insurance, hospitality and education.', 'Assessment of business models, industry and regulatory risk, ratios and cash flows; rating reports for stakeholders.'] },
    { from: 'January 2022', to: 'November 2023', role: 'Senior Accountant', org: 'Ashok S and Associates', place: 'Kathmandu',
      points: ['Preparation and review of financial statements, audits, month end and year end closing, internal controls, budgets and tax returns.'] },
    { from: 'November 2018', to: 'November 2021', role: 'Article Assistant', org: 'Ashish Bansal and Associates', place: 'Siliguri, India',
      points: ['Statutory and internal audits in education, events, hospitality, microfinance, construction and internet service providers; revenue leakage and mystery audits in hospitality.'] },
    { from: 'Earlier', to: '', role: 'Founder and Principal Accountant', org: 'Saphal Consulting Services', place: '',
      points: ['Bookkeeping, payables and receivables, bank reconciliations, reporting and payroll for clients in several industries.'] },
  ],
  achievements: [
    'Academic excellence award for SLC from Jyapu Samaj, presented by the Deputy Prime Minister.',
    'Student of the Year, grade 10.',
    'First prize, English on the spot speech competition, ICAI Siliguri Branch.',
    'College leadership programme, earthquake relief distribution, St. Xavier\'s College.',
  ],
  languages: ['English', 'Nepali', 'Newari', 'Hindi', 'French'],
};

// Yearly renewals that keep the firm in practice. due(fyEndYear) gives the BS date the current cycle ends.
export const FIRM_RENEWALS = [
  { key: 'ican-cop', title: 'ICAN membership and Certificate of Practice renewal', note: 'Valid to Ashadh end each year. Renew before Shrawan to keep signing audit reports.', link: 'https://www.ican.org.np/' },
  { key: 'ican-firm', title: 'ICAN firm renewal (Firm No. 1421)', note: 'Renewed for 2083/84 up to 16 July 2027 (Ashadh end 2084). Renew each year under Rule 59 of the Regulation.', link: 'https://www.ican.org.np/' },
  { key: 'ward-tax', title: 'Ward business tax renewal, Lalitpur Metropolitan City Ward 8', note: 'Pay between Shrawan and Ashadh end each year. After Ashadh end a 15% fine on the tax applies.', link: 'https://lalitpurmun.gov.np/' },
  { key: 'firm-itr', title: "Firm's own income tax return (PAN 114643830)", note: 'By Ashwin end for the previous year. File the firm\'s own VAT and TDS returns monthly if registered.', link: 'https://ird.gov.np/', annualMonth: 6 },
];
