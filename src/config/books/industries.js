// Industries for the Books by industry section. Each has key accounting points, the common entries that do not apply
// (skip), the business form used for closing, and a sample year from opening to closing (see buildYear in lib/books.js).
// Points are original wording; anything not confirmed carries {{verify}}.

const OWNER_ONLY = ['open-capital-cash', 'open-capital-assets', 'drawings-cash', 'drawings-goods', 'partner-interest-capital', 'partner-salary', 'partner-share', 'close-profit-proprietor', 'close-drawings', 'owner-loan'];
const COMPANY_ONLY = ['open-share-capital', 'open-share-premium', 'open-share-app', 'open-share-allot', 'open-calls-arrear', 'dividend-declare', 'dividend-pay', 'bonus-share', 'debenture-issue', 'close-profit-company', 'close-dividend', 'close-general-reserve'];
const TAX_ONLY = ['tax-provision', 'advance-tax-pay', 'tax-setoff', 'tax-balance-pay', 'tax-interest-advance', 'dt-liability', 'dt-asset', 'tax-presumptive', 'tax-prior-under', 'tax-assessment', 'csr-provide', 'csr-spend', 'bonus-provide', 'bonus-pay'];

// Common closing tail used by most sample years.
const TAIL = (rate = 25, depn = 10) => [['@depn', depn], ['@vat'], ['@settle', 'vatpay'], ['@settle', 'tdspay'], ['@settle', 'ssfpay'], ['@settle', 'salpay'], ['@tax', rate], ['@taxset']];
const PAYROLL = (g, b, x) => [['salary-ssf', { g, b, x }]];

export const INDUSTRIES = [
  { id: 'all', name: 'Every business', short: 'All', icon: 'BookText', form: 'company', blurb: 'Entries common to every business, from opening the books to closing them.',
    points: [
      'Every entry has two sides that are equal: debits equal credits. Assets and expenses rise with a debit; liabilities, equity and income rise with a credit.',
      'Balance sheet accounts (assets, liabilities, equity) carry forward every year. Profit and loss accounts (income and expenses) are closed each year and start again at nil.',
      'VAT collected and TDS withheld belong to the government. They are liabilities, never income, and are cleared by the 25th of the next month.',
      'Fines and penalties for breaking any law, income tax itself and personal expenses are never deductible for income tax (section 21), even though they are recorded as expenses in the books.',
      'Use the accrual basis: record income when earned and expenses when incurred, not when cash moves. Adjust at month and year end.',
    ],
    year: [['open-share-capital', { a: 3000000 }], ['loan-received', { a: 1000000 }], ['purchase-credit', { a: 2400000 }], ['sale-credit', { a: 3600000 }], ['customer-receipt', { a: 3500000 }], ['supplier-pay', { a: 2500000 }], ['rent-pay', { a: 360000 }], ['utilities', { a: 80000 }], ...PAYROLL(720000, 480000, 30000), ['asset-buy', { a: 600000 }], ['loan-interest', { a: 110000 }], ['advance-tax-pay', { a: 50000 }], ['donation-approved', { a: 20000 }], ['fine-traffic', { a: 3000 }], ['@stock', 500000], ['@settle', 'creditors'], ...TAIL()] },

  { id: 'trading', name: 'Trading: wholesale and retail', short: 'Trading', icon: 'Store', form: 'proprietor', blurb: 'Shops, distributors, wholesalers and dealers.',
    points: [
      'Profit comes from the margin between buying and selling price, so stock records and stock counts matter most.',
      'Choose a periodic system (purchases expensed, stock adjusted at year end) or a perpetual system (stock updated on every sale). Supermarkets and large dealers use perpetual through billing software.',
      'Supplier schemes, rebates and free goods reduce the cost of purchases (NAS 2); they are not other income.',
      'Stock is valued at the lower of cost and net realisable value. Expired or damaged goods are written down.',
      'Sales must be billed through an approved billing system; large taxpayers use electronic billing linked to IRD.',
      'Cash payments above NPR 25,000 to one person in a day are not deductible where turnover exceeds NPR 20 lakh.',
    ],
    year: [['open-capital-cash', { a: 2500000 }], ['purchase-credit', { a: 6000000 }], ['tr-volume-rebate', { a: 60000 }], ['sale-cash', { a: 3000000 }], ['cash-deposit', { a: 3200000 }], ['sale-credit', { a: 4500000 }], ['tr-pos-card', { a: 800000 }], ['@settle', 'gatewayrec'], ['customer-receipt', { a: 4600000 }], ['sales-return', { a: 50000 }], ['freight-in', { a: 90000 }], ['rent-pay', { a: 480000 }], ['utilities', { a: 90000 }], ...PAYROLL(900000, 600000, 20000), ['asset-buy', { a: 300000 }], ['drawings-cash', { a: 360000 }], ['tr-expiry', { a: 20000 }], ['@stock', 900000], ['@settle', 'creditors'], ['@settle', 'debtors'], ...TAIL(25, 10).filter((s) => s[0] !== '@tax' && s[0] !== '@taxset')] },

  { id: 'manufacturing', name: 'Manufacturing and industries', short: 'Manufacturing', icon: 'Factory', form: 'company', blurb: 'Factories, food processing, garments, plastics, cement, pharmaceuticals.',
    points: [
      'Cost flows from raw materials to work in progress to finished goods to cost of sales. Keep a stores ledger and production records.',
      'Fixed production overheads are absorbed on normal capacity; unabsorbed overhead from low output is expensed, not added to stock (NAS 2).',
      'Normal process losses are part of the cost of good units; abnormal losses are written off.',
      'Excisable products: excise collected is a liability. VAT is charged on the price including excise.',
      'Industries covered by the Industrial Enterprise Act set aside 1% of net profit for CSR. Covered employers also pay staff bonus of 10% of profit under the Bonus Act.',
      'Special industries may enjoy concessional tax rates under section 11; check the current Finance Act. {{verify}}',
    ],
    year: [['open-share-capital', { a: 10000000 }], ['loan-received', { a: 5000000 }], ['asset-buy', { a: 8000000 }], ['mf-rm-buy', { a: 6000000 }], ['mf-rm-issue', { a: 5500000 }], ['mf-wages-apply', { a: 1500000 }], ['salary-pay', { a: 1500000 }], ['mf-overhead', { a: 1200000 }], ['mf-overhead-absorb', { a: 1100000 }], ['mf-underabsorbed', { a: 100000 }], ['mf-fg', { a: 8000000 }], ['mf-sale-excise', { a: 11000000 }], ['mf-cogs', { a: 7000000 }], ['customer-receipt', { a: 13000000 }], ['loan-interest', { a: 550000 }], ['utilities', { a: 150000 }], ...PAYROLL(1200000, 800000, 50000), ['@settle', 'excisepay'], ['@settle', 'creditors'], ['@bonus', 10], ...TAIL(20, 10)] },

  { id: 'construction', name: 'Construction and contractors', short: 'Construction', icon: 'HardHat', form: 'company', blurb: 'Road, building, bridge and civil works contractors, government and private.',
    points: [
      'Revenue is recognised over time as the work progresses (NFRS 15). Long term contracts are taxed on percentage of completion (section 26).',
      'Each running bill has several deductions: retention, mobilisation recovery, TDS of 1.5% and, from government offices, part of the VAT. Book every deduction; none is an expense.',
      'Work done but not certified is a contract asset; billing ahead of work is a contract liability.',
      'A loss making contract is provided in full as soon as the loss is expected.',
      'Mobilisation advances and performance bonds need bank guarantees; margins are assets, commissions are bank charges.',
      'Labour paid in cash through labour contractors needs PAN bills and bank payment to stay deductible.',
    ],
    year: [['open-share-capital', { a: 5000000 }], ['cn-mob-receive', { a: 3000000, c: 30000 }], ['cn-equipment', { a: 4000000 }], ['cn-site-material', { a: 6000000 }], ['cn-material-used', { a: 5500000 }], ['cn-subcontract', { a: 4000000 }], ['cn-labour-naike', { a: 2000000 }], ['cn-ipc', { a: 20000000 }], ['cn-unbilled', { a: 2000000 }], ...PAYROLL(1800000, 1200000, 60000), ['rent-pay', { a: 240000 }], ['@settle', 'creditors'], ...TAIL(25, 15)] },

  { id: 'hydropower', name: 'Hydropower and energy', short: 'Hydropower', icon: 'Zap', form: 'company', blurb: 'Run of river and storage hydro, solar plants, energy developers.',
    points: [
      'During construction almost every cost goes to capital work in progress, including interest on project loans (NAS 23). Profit or loss starts at the commercial operation date.',
      'Electricity sales to NEA follow the power purchase agreement; NEA payment delays make receivable ageing important.',
      'Royalty is charged on installed capacity and on energy revenue, at higher rates after the first 15 years. {{verify}}',
      'The plant is handed to the government at the end of the licence, so depreciation runs over the shorter of useful life and the licence period.',
      'Income tax holidays apply from commercial operation under section 11 for qualifying projects. {{verify}}',
      'Shares are usually issued to project affected locals and then to the public through an IPO approved by SEBON.',
    ],
    year: [['hp-promoter', { a: 300000000 }], ['loan-received', { a: 600000000 }], ['hp-licence', { a: 10000000 }], ['hp-land', { a: 40000000 }], ['hp-civil', { a: 400000000 }], ['hp-em-import', { g: 300000000, d: 1 }], ['hp-idc', { a: 50000000 }], ['@settle', 'interestpay'], ['@settle', 'creditors'], ['@settle', 'tdspay'], ['hp-cod', { a: 815000000 }], ['hp-energy-bill', { a: 120000000 }], ['hp-nea-receipt', { a: 100000000 }], ['hp-royalty', { k: 20000, c: 100, e: 120000000, r: 2 }], ['@settle', 'royaltypay'], ['loan-interest', { a: 30000000 }], ...PAYROLL(6000000, 4000000, 300000), ['hp-depn', { a: 25000000 }], ['@settle', 'ssfpay'], ['@settle', 'salpay'], ['@settle', 'tdspay']] },

  { id: 'services', name: 'Consulting and general services', short: 'Services', icon: 'BriefcaseBusiness', form: 'company', blurb: 'Consultancies, agencies, repair services, salons, gyms, security and cleaning firms.',
    points: [
      'Revenue is recognised as the service is performed. Unbilled work at year end is a contract asset; retainers received in advance are a liability.',
      'The main costs are people. Payroll, SSF and salary tax drive most of the monthly entries.',
      'Customers deduct 1.5% TDS on your fees if you are VAT registered (15% if not). Track it as advance tax and match it with the IRD portal.',
      'Pure reimbursements are receivables, not revenue, when the firm acts only as an agent.',
    ],
    year: [['open-share-capital', { a: 1000000 }], ['sv-invoice', { a: 4800000 }], ['tds-received-fee', { a: 4500000 }], ['sv-retainer', { a: 600000 }], ['sv-retainer-earn', { a: 400000 }], ['sv-subconsultant', { a: 400000 }], ['sv-unbilled', { a: 300000 }], ['rent-pay', { a: 600000 }], ['utilities', { a: 120000 }], ...PAYROLL(2400000, 1600000, 90000), ['asset-buy', { a: 400000 }], ...TAIL(25, 20)] },

  { id: 'professional', name: 'CA, engineering and other professional firms', short: 'Professional', icon: 'Scale', form: 'partnership', blurb: 'Audit and accounting firms, engineers, architects, valuers.',
    points: [
      'Most firms are proprietorships or partnerships; partners\' salaries and interest on capital are appropriations of profit, not expenses.',
      'Fee notes are usually raised at stages of an engagement. Work in progress at year end is valued at cost or recoverable amount.',
      'Clients deduct TDS on fees; reconcile the TDS credit with the IRD portal before filing.',
      'Membership and practising certificate renewals (ICAN, NEC) are ordinary expenses.',
    ],
    year: [['open-capital-cash', { a: 1500000 }], ['sv-invoice', { a: 6000000 }], ['tds-received-fee', { a: 5800000 }], ['rent-pay', { a: 720000 }], ...PAYROLL(2400000, 1600000, 60000), ['legal-fee', { a: 100000 }], ['asset-buy', { a: 500000 }], ['partner-salary', { a: 1200000 }], ['partner-interest-capital', { a: 150000 }], ...TAIL(25, 20).filter((s) => s[0] !== '@tax' && s[0] !== '@taxset')] },

  { id: 'it', name: 'IT, software and digital exports', short: 'IT', icon: 'Laptop', form: 'company', blurb: 'Software houses, SaaS, IT outsourcing, digital agencies, BPO.',
    points: [
      'Subscriptions are earned evenly over the subscription period; projects follow progress or milestones.',
      'Exports of IT services are zero rated for VAT. Banks withhold tax on foreign currency receipts for software and IT services. {{verify}}',
      'Cloud and software bought from abroad carries reverse charge VAT, claimable in the same return.',
      'Development costs are capitalised only when the NAS 38 criteria are met; research is always expensed.',
      'Concessional tax rates for IT exports apply under section 11 when the conditions are met. {{verify}}',
    ],
    year: [['open-share-capital', { a: 2000000 }], ['it-export', { a: 8000000 }], ['it-saas-advance', { a: 1200000 }], ['it-saas-earn', { a: 800000 }], ['it-milestone', { a: 1500000 }], ['customer-receipt', { a: 1500000 }], ['it-cloud', { a: 600000 }], ['it-freelancer', { a: 500000 }], ['it-dev-capitalise', { a: 600000 }], ...PAYROLL(4800000, 3200000, 250000), ['rent-pay', { a: 600000 }], ['asset-buy', { a: 800000 }], ...TAIL(15, 20)] },

  { id: 'lawyer', name: 'Law firms and lawyers', short: 'Lawyers', icon: 'Gavel', form: 'proprietor', blurb: 'Advocates, law firms and legal consultants.',
    points: [
      'Client money must be kept in a separate trust account. It is an asset and an equal liability, and never income.',
      'Retainers are unearned until the work is done; success fees are recognised only when the outcome is known.',
      'Court fees paid for clients are recoverable disbursements, not expenses.',
      'Clients deduct TDS on legal fees; match the credits with the IRD portal.',
      'Bar Council renewal and professional insurance are ordinary expenses.',
    ],
    year: [['open-capital-cash', { a: 500000 }], ['lw-retainer', { a: 1000000 }], ['lw-fee-note', { a: 3000000 }], ['tds-received-fee', { a: 2800000 }], ['lw-trust-in', { a: 5000000 }], ['lw-trust-out', { a: 4500000 }], ['lw-court-fee', { a: 60000 }], ['lw-disb-bill', { a: 60000 }], ['rent-pay', { a: 360000 }], ...PAYROLL(900000, 600000, 15000), ['lw-bar-renewal', { a: 5000 }], ['drawings-cash', { a: 600000 }], ...TAIL(25, 20).filter((s) => s[0] !== '@tax' && s[0] !== '@taxset')] },

  { id: 'school', name: 'Schools and colleges', short: 'Schools', icon: 'GraduationCap', form: 'company', blurb: 'Private schools, colleges, training institutes, coaching centres.',
    points: [
      'Education services are exempt from VAT, so no output VAT is charged and input VAT on costs is not recoverable.',
      'Fees are earned over the months of teaching; fees for future terms are a liability.',
      'Scholarships and waivers reduce revenue. Schools must provide a share of scholarships under education law. {{verify}}',
      'Caution money is refundable and stays a liability until refunded or forfeited.',
      'Tax depends on the legal form: a company pays the normal rate, a public guthi school a lower rate. {{verify}}',
    ],
    skip: [],
    year: [['open-share-capital', { a: 5000000 }], ['sc-fee-bill', { a: 18000000 }], ['sc-admission', { a: 2000000 }], ['sc-scholarship', { a: 1500000 }], ['customer-receipt', { a: 16000000 }], ['sc-caution', { a: 600000 }], ['sc-fee-advance', { a: 1500000 }], ['sc-teacher-salary', { g: 9600000, b: 6400000, x: 300000 }], ['sc-part-time', { a: 400000 }], ['rent-pay', { a: 2400000 }], ['utilities', { a: 400000 }], ['asset-buy', { a: 2000000 }], ...TAIL(25, 10)] },

  { id: 'hospital', name: 'Hospitals, clinics and labs', short: 'Hospitals', icon: 'Stethoscope', form: 'company', blurb: 'Hospitals, polyclinics, diagnostic labs, dental and eye clinics.',
    points: [
      'Medical treatment is exempt from VAT, so VAT paid on equipment and supplies is part of cost.',
      'Patient deposits are liabilities until the final bill. Insurance claims are receivables; rejected claims reduce revenue.',
      'Visiting doctors\' fees are a direct cost and carry TDS.',
      'Medicines used in treatment are cost of service; pharmacy sales are a separate revenue line.',
      'Free bed and free treatment obligations reduce revenue; track them for compliance. {{verify}}',
    ],
    year: [['open-share-capital', { a: 20000000 }], ['loan-received', { a: 10000000 }], ['hs-equipment', { a: 15000000 }], ['hs-opd', { a: 12000000 }], ['hs-deposit', { a: 3000000 }], ['hs-ipd', { a: 9000000, d: 3000000 }], ['hs-insurance-claim', { a: 4000000 }], ['customer-receipt', { a: 8000000 }], ['hs-pharmacy', { a: 5000000 }], ['purchase-novat', { a: 4500000 }], ['hs-doctor-fee', { a: 6000000 }], ...PAYROLL(9000000, 6000000, 400000), ['loan-interest', { a: 1000000 }], ['@settle', 'creditors'], ...TAIL(25, 15)] },

  { id: 'hotel', name: 'Hotels and restaurants', short: 'Hotels', icon: 'BedDouble', form: 'company', blurb: 'Hotels, resorts, homestays, restaurants, cafes and bars.',
    points: [
      'Service charge collected from guests belongs to staff and is a liability, distributed under the labour law. VAT is charged on the bill including service charge.',
      'Food cost is the key control: cost of food consumed against food revenue, from kitchen issues and stock counts.',
      'Advance bookings are liabilities until the stay. Online travel agency commissions are selling expenses.',
      'VAT on beverages and alcohol bought for own consumption is not claimable, but a hotel whose business is selling them can claim it. {{verify}}',
    ],
    year: [['open-share-capital', { a: 15000000 }], ['loan-received', { a: 10000000 }], ['asset-buy', { a: 12000000 }], ['ht-room', { r: 10000000, f: 6000000, s: 10 }], ['ht-advance-booking', { a: 800000 }], ['ht-svc-distribute', { a: 1500000, x: 0 }], ['purchase-credit', { a: 2500000 }], ...PAYROLL(4800000, 3200000, 150000), ['utilities', { a: 900000 }], ['loan-interest', { a: 1100000 }], ['@stock', 300000], ['@settle', 'creditors'], ...TAIL(25, 10)] },

  { id: 'travel', name: 'Travel, tours and trekking', short: 'Travel', icon: 'Plane', form: 'company', blurb: 'Ticketing agents, tour operators, trekking and mountaineering companies.',
    points: [
      'As a ticketing agent you are an agent: only commission and service fees are revenue; the fare belongs to the airline.',
      'As a tour or trekking operator that controls the whole trip you are principal: the full package price is revenue when the trip is delivered.',
      'Permits, TIMS and other government fees collected from tourists are pass through liabilities.',
      'Foreign currency receipts are recorded at the bank rate on the day; check VAT on tourism services. {{verify}}',
    ],
    year: [['open-share-capital', { a: 2000000 }], ['tv-ticket', { f: 10000000, c: 400000, s: 200000 }], ['customer-receipt', { a: 10200000 }], ['tv-bsp-pay', { a: 9600000 }], ['tv-package', { a: 8000000 }], ['tv-package-earn', { a: 8000000 }], ['tv-package-cost', { h: 2000000, g: 1200000, t: 800000 }], ['tv-permits', { a: 400000 }], ['tv-permits-pay', { a: 400000 }], ['tv-guide-insurance', { a: 100000 }], ...PAYROLL(1800000, 1200000, 60000), ['rent-pay', { a: 480000 }], ...TAIL(25, 20)] },

  { id: 'ngo', name: 'NGO and INGO', short: 'NGO', icon: 'HandHeart', form: 'ngo', blurb: 'Non governmental organisations, INGOs, trusts, clubs and associations.',
    points: [
      'An NGO has funds, not owners: general (unrestricted) funds, restricted funds from donors, and a capital fund for assets bought from grants.',
      'Restricted grants are deferred and recognised as income as they are spent; unspent money is a liability.',
      'Programme expenses are shown apart from administration so donors see how much reaches beneficiaries.',
      'Foreign grants need Social Welfare Council approval. An NGO exempt from income tax must still deduct TDS and deposit SSF. {{verify}}',
      'The profit and loss statement is called the income and expenditure account; surplus goes to the general fund.',
    ],
    skip: [...OWNER_ONLY, ...COMPANY_ONLY, ...TAX_ONLY],
    year: [['ng-general-fund', { a: 500000 }], ['ng-grant-receive', { a: 10000000 }], ['ng-programme', { a: 6000000, s: 400000 }], ['ng-grant-recognise', { a: 7500000 }], ['ng-asset-grant', { a: 2000000 }], ['ng-capfund-release', { d: 400000 }], ['ng-donation', { a: 300000 }], ['ng-membership', { a: 50000 }], ['rent-pay', { a: 360000 }], ...PAYROLL(1200000, 800000, 30000), ['@settle', 'tdspay'], ['@settle', 'ssfpay'], ['@settle', 'salpay']] },

  { id: 'coop', name: 'Saving and credit cooperatives', short: 'Cooperatives', icon: 'Users', form: 'coop', blurb: 'Saving and credit, multipurpose, agricultural and dairy cooperatives.',
    points: [
      'Member savings are liabilities; loans to members are the main asset and interest on them the main income.',
      'Interest on bad loans is not accrued; loan loss provision follows the ageing rules of the Department of Cooperatives. {{verify}}',
      'Net surplus must go first to the statutory reserve and other funds the Cooperative Act requires before any distribution. {{verify}}',
      'Income tax rates for cooperatives depend on where they operate (rural municipality to metropolitan city).',
    ],
    skip: [...OWNER_ONLY, ...COMPANY_ONLY.filter((x) => x !== 'dividend-pay')],
    year: [['cp-share', { a: 2000000 }], ['cp-saving', { a: 20000000 }], ['cp-loan', { a: 18000000, s: 1 }], ['cp-loan-interest', { p: 3000000, i: 2400000 }], ['cp-interest-accrue', { a: 200000 }], ['cp-saving-interest', { a: 1200000 }], ['cp-loan-loss', { a: 180000 }], ...PAYROLL(600000, 400000, 10000), ['rent-pay', { a: 240000 }], ...TAIL(10, 20)] },

  { id: 'bank', name: 'Banks, finance companies and microfinance', short: 'Banks', icon: 'Landmark', form: 'company', blurb: 'Commercial banks, development banks, finance companies and microfinance institutions.',
    points: [
      'Deposits are liabilities and loans are assets, both measured at amortised cost under NFRS 9.',
      'Interest on non performing loans is kept in interest suspense until received, as NRB directives require.',
      'Loan loss provision is the higher of the NRB regulatory provision and the NFRS 9 expected credit loss. {{verify}}',
      'Part of each year\'s profit goes to the general reserve, and a regulatory reserve is set aside as NRB directs; neither is distributable.',
      'Banks pay income tax at 30%.',
    ],
    skip: OWNER_ONLY,
    year: [['open-share-capital', { a: 100000000 }], ['bk-deposit', { a: 500000000 }], ['bk-loan', { a: 450000000 }], ['bk-interest-accrue', { a: 62000000 }], ['bk-interest-suspense', { a: 2000000 }], ['bk-deposit-interest', { a: 25000000 }], ['bk-llp', { a: 5000000 }], ...PAYROLL(15000000, 10000000, 1500000), ['rent-pay', { a: 3000000 }], ['@settle', 'tdspay'], ['@settle', 'ssfpay'], ['@settle', 'salpay'], ['@tax', 30]] },

  { id: 'investment', name: 'Investment and holding companies', short: 'Investment', icon: 'ChartLine', form: 'company', blurb: 'Investment companies, holding companies, portfolio investors and mutual fund investors.',
    points: [
      'For an investment company, dividends, gains and fair value changes are its main revenue, so they are shown as revenue, not other income.',
      'Classify every holding on purchase (NFRS 9): trading shares at fair value through profit or loss; strategic shares at fair value through OCI, a choice that cannot be reversed; debentures held to collect interest at amortised cost.',
      'Subsidiaries are consolidated in group statements (NFRS 10). Associates (usually 20% to 50%) use the equity method (NAS 28). In separate statements they may be carried at cost.',
      'Keep a tax cost register beside the book register. Book gains use the last fair value; capital gains tax uses original cost including brokerage.',
      'Capital gains tax on listed shares sold by a resident entity is 10%, withheld at sale as advance tax; unlisted shares 15% (section 95Ka, Finance Act 2083). Dividends carry a 5% final tax, and so do bonus shares issued from profit.',
      'Bonus shares need no entry beyond the tax: the same total cost is spread over more shares.',
      'Unrealised fair value gains create a deferred tax liability (NAS 12).',
    ],
    year: [['open-share-capital', { a: 100000000 }], ['iv-buy-trading', { p: 30000000, c: 120000 }], ['iv-buy-strategic', { p: 40000000, c: 150000 }], ['iv-associate-buy', { a: 20000000 }], ['iv-ipo-allot', { u: 20000, p: 100 }], ['iv-dividend', { a: 3000000 }], ['iv-bonus-tax', { a: 1000000 }], ['iv-sell-trading', { k: 12000000, b: 10040000, s: 13500000 }], ['iv-fv-trading', { a: 2500000 }], ['iv-fv-strategic', { a: 4000000 }], ['iv-associate-profit', { p: 15000000, h: 30 }], ['iv-associate-dividend', { a: 1000000 }], ['iv-debenture-interest', { a: 800000 }], ['iv-dp-fee', { a: 25000 }], ...PAYROLL(2400000, 1600000, 80000), ['rent-pay', { a: 600000 }], ['iv-deferred-tax', { a: 2500000, r: 25 }], ['@settle', 'tdspay'], ['@settle', 'ssfpay'], ['@settle', 'salpay'], ['@tax', 25], ['@taxset']] },

  { id: 'pe', name: 'Private equity, venture capital and fund managers', short: 'Private equity', icon: 'Briefcase', form: 'company', blurb: 'Specialized investment funds (private equity, venture capital, hedge funds) and the companies that manage them.',
    points: [
      'In Nepal private equity and venture capital funds are specialized investment funds run by a SEBON licensed fund manager under the Specialized Investment Fund Regulation 2075. {{verify}}',
      'A fund that meets the investment entity test (raises money to manage investments, invests only for returns, judges everything on fair value) does not consolidate its portfolio companies: it measures them at fair value through profit or loss (NFRS 10). Venture capital funds may also measure associates this way (NAS 28 para 18).',
      'Book only capital actually called. Uncalled commitments are disclosed, not recorded.',
      'Deal costs are expensed, because the investments are at fair value through profit or loss. Unlisted holdings are valued with level 3 methods (NFRS 13), with full disclosure of inputs.',
      'The manager earns a management fee (typically about 2% a year) and carried interest (typically 20% of profit above a hurdle). For the manager, carry is variable consideration, recognised only when a reversal is unlikely.',
      'Exits of unlisted stakes carry 15% advance tax for a resident entity (section 95Ka). Whether the fund or only its unit holders bear tax, and the tax on distributions, need confirming. {{verify}}',
      'Section 57 change of control does not apply when new capital comes into a startup, venture capital or private equity fund while existing holders keep their shares.',
    ],
    year: [['pe-first-close', { a: 200000000 }], ['pe-capital-call', { a: 100000000 }], ['pe-call-receipt', { a: 100000000 }], ['pe-invest', { a: 150000000 }], ['pe-invest', { a: 80000000 }], ['pe-deal-cost', { a: 3000000 }], ['pe-mgmt-fee', { c: 300000000, r: 2, q: 12 }], ['pe-mgmt-fee-pay', { a: 6000000 }], ['pe-portfolio-dividend', { a: 5000000 }], ['pe-exit', { k: 80000000, b: 80000000, s: 120000000 }], ['pe-fv-gain', { a: 30000000 }], ['pe-carry', { p: 50000000, r: 20 }], ['pe-sebon-fee', { a: 500000 }], ['pe-distribution', { a: 60000000 }], ['pe-distribution-pay', { a: 60000000 }], ['@settle', 'tdspay']] },

  { id: 'realestate', name: 'Real estate and housing', short: 'Real estate', icon: 'Building2', form: 'company', blurb: 'Land plotting, housing and apartment developers, land brokers.',
    points: [
      'Land and buildings a developer holds to sell are inventory, not fixed assets.',
      'Revenue is usually recognised on transfer of ownership; booking money is a liability until then.',
      'Land and buildings are in the VAT exempt group.',
      'For individuals, gains on land are capital gains taxed at transfer; for a real estate business they are business income.',
    ],
    year: [['open-share-capital', { a: 10000000 }], ['loan-received', { a: 15000000 }], ['re-land-buy', { a: 20000000, r: 800000 }], ['re-development', { a: 3000000 }], ['re-booking', { a: 5000000 }], ['re-registration-sale', { p: 18000000, b: 5000000 }], ['re-cost-of-plot', { a: 12000000 }], ...PAYROLL(1200000, 800000, 50000), ['loan-interest', { a: 1500000 }], ['advert', { a: 300000 }], ...TAIL(25, 10)] },

  { id: 'transport', name: 'Transport and logistics', short: 'Transport', icon: 'Truck', form: 'company', blurb: 'Trucking, bus and taxi operators, courier and cargo, freight forwarders.',
    points: [
      'Transport of passengers and goods is in the VAT exempt group. {{verify}}',
      'Customers withhold 2.5% TDS on transport services (1.5% if VAT registered).',
      'Fleet running costs are the cost of service; vehicle tax and route permits are deductible taxes.',
      'Vehicles are tax pool C at 20%.',
    ],
    year: [['open-share-capital', { a: 5000000 }], ['asset-vehicle-loan', { c: 12000000, d: 3000000 }], ['tp-freight', { a: 9000000 }], ['tp-fares', { a: 2000000 }], ['tp-vehicle-run', { f: 3500000, t: 800000, d: 600000 }], ['tp-vehicle-tax', { a: 200000 }], ...PAYROLL(1800000, 1200000, 40000), ['loan-interest', { a: 900000 }], ...TAIL(25, 20)] },

  { id: 'agriculture', name: 'Agriculture, poultry and dairy', short: 'Agriculture', icon: 'Sprout', form: 'company', blurb: 'Farms, poultry, dairy, fishery, nurseries and agro processing.',
    points: [
      'Living animals and plants are biological assets measured at fair value less costs to sell (NAS 41).',
      'Agricultural inputs and basic agricultural products are VAT exempt.',
      'Agricultural income of individuals is exempt from income tax; companies, firms and cooperatives are taxed. {{verify}}',
      'Government subsidies are grants under NAS 20.',
    ],
    year: [['open-share-capital', { a: 3000000 }], ['asset-buy', { a: 1500000 }], ['ag-chicks', { a: 1200000 }], ['ag-feed', { a: 2400000 }], ['ag-fv', { a: 600000 }], ['ag-sale', { a: 5200000, c: 1600000 }], ['ag-mortality', { a: 100000 }], ['ag-subsidy', { a: 300000 }], ...PAYROLL(600000, 400000, 0), ['utilities', { a: 150000 }], ['@settle', 'creditors'], ...TAIL(25, 15)] },

  { id: 'pharmacy', name: 'Pharmacy and medical distribution', short: 'Pharmacy', icon: 'Pill', form: 'proprietor', blurb: 'Retail pharmacies, medical wholesalers and distributors.',
    points: [
      'Most medicines are exempt from VAT; cosmetics and some health products are taxable. {{verify}}',
      'Expiry management drives profit: return near expiry stock to distributors and destroy what cannot be returned.',
      'Licence renewals with the Department of Drug Administration are ordinary expenses.',
    ],
    year: [['open-capital-cash', { a: 1500000 }], ['purchase-novat', { a: 4000000 }], ['ph-sale', { a: 5200000 }], ['cash-deposit', { a: 5000000 }], ['ph-expiry-return', { a: 60000 }], ['ph-expiry-destroy', { a: 30000 }], ['rent-pay', { a: 300000 }], ...PAYROLL(480000, 320000, 0), ['ph-licence', { a: 5000 }], ['drawings-cash', { a: 300000 }], ['@stock', 600000], ...TAIL(25, 20).filter((s) => s[0] !== '@tax' && s[0] !== '@taxset')] },

  { id: 'petrol', name: 'Petrol pumps and LPG dealers', short: 'Petrol pumps', icon: 'Fuel', form: 'proprietor', blurb: 'Fuel stations and LPG cylinder dealers.',
    points: [
      'A fuel dealer\'s main business is selling fuel, so input VAT on fuel is fully claimable (Rule 41 blocks it only for others).',
      'Sales come from meter readings and must agree with tank dips; evaporation within the allowance is part of cost.',
      'Margins are fixed by the oil corporation, so volume and loss control drive profit.',
      'Cylinder deposits from customers are refundable liabilities.',
    ],
    year: [['open-capital-cash', { a: 3000000 }], ['pp-fuel-buy', { a: 40000000 }], ['pp-fuel-sale', { a: 41500000 }], ['cash-deposit', { a: 46500000 }], ['pp-cogs', { a: 39500000 }], ['pp-evaporation', { n: 150000, x: 30000 }], ['pp-lpg-deposit', { a: 175000 }], ...PAYROLL(1200000, 800000, 0), ['utilities', { a: 200000 }], ['drawings-cash', { a: 500000 }], ...TAIL(25, 10).filter((s) => s[0] !== '@tax' && s[0] !== '@taxset')] },

  { id: 'ecommerce', name: 'E-commerce and online sellers', short: 'E-commerce', icon: 'ShoppingCart', form: 'company', blurb: 'Online stores, marketplace sellers, social media businesses.',
    points: [
      'Cash on delivery money sits with couriers until settled; gateway money sits with the gateway. Both are receivables.',
      'Expected returns reduce revenue; keep a returns estimate at month end.',
      'Advertising bought from foreign platforms carries reverse charge VAT.',
      'Payouts to sellers through platforms can carry a 1% withholding under section 95Ka. {{verify}}',
    ],
    year: [['open-share-capital', { a: 2000000 }], ['purchase-perpetual', { a: 5000000 }], ['ec-cod-sale', { a: 5000000 }], ['ec-cod-settle', { a: 5400000, d: 250000 }], ['ec-gateway-sale', { a: 4000000 }], ['ec-return', { a: 200000 }], ['@settle', 'gatewayrec'], ['@settle', 'codrec'], ['cogs-perpetual', { a: 4400000 }], ['ec-ads', { a: 600000 }], ...PAYROLL(1200000, 800000, 30000), ['rent-pay', { a: 360000 }], ['@settle', 'creditors'], ...TAIL(25, 20)] },

  { id: 'import', name: 'Import and export trade', short: 'Import, export', icon: 'Ship', form: 'company', blurb: 'Importers, exporters, indenting agents, carpet, handicraft and garment exporters.',
    points: [
      'Landed cost includes the invoice value, customs duty and clearing charges; VAT at customs is input tax on the customs declaration.',
      'Foreign currency payables and receivables are retranslated at the closing rate; advances are not.',
      'Exports are zero rated: no output VAT, but input VAT is still recoverable, often as a refund.',
      'LC margins are assets; LC commissions are bank charges or part of cost.',
    ],
    year: [['open-share-capital', { a: 5000000 }], ['lc-margin', { m: 1000000, c: 30000 }], ['ix-advance-payment', { a: 2000000 }], ['ix-git', { a: 2000000 }], ['ix-customs', { g: 2000000, d: 300000, c: 60000 }], ['import-goods', { g: 3000000, d: 450000, m: 1000000 }], ['sale-credit', { a: 7000000 }], ['customer-receipt', { a: 7000000 }], ['ix-export-invoice', { a: 1500000 }], ['export-receipt', { b: 1500000, r: 1530000 }], ...PAYROLL(1200000, 800000, 40000), ['@stock', 800000], ['@settle', 'creditors'], ...TAIL(25, 10)] },

  { id: 'media', name: 'Media, advertising and events', short: 'Media', icon: 'Megaphone', form: 'company', blurb: 'Advertising agencies, newspapers, TV and FM, event managers, production houses.',
    points: [
      'An agency that buys media in its own name and bears the risk is a principal and shows gross billing as revenue.',
      'Event revenue is recognised when the event takes place; advances are liabilities until then.',
      'Fees to individual artists and freelancers carry TDS.',
    ],
    year: [['open-share-capital', { a: 1500000 }], ['md-campaign', { a: 8500000 }], ['md-media-cost', { a: 5000000 }], ['customer-receipt', { a: 9000000 }], ['md-event-advance', { a: 1000000 }], ['md-artist-fee', { a: 400000 }], ...PAYROLL(1500000, 1000000, 40000), ['rent-pay', { a: 480000 }], ['@settle', 'creditors'], ...TAIL(25, 20)] },

  { id: 'remittance', name: 'Remittance and money changers', short: 'Remittance', icon: 'Send', form: 'company', blurb: 'Remittance companies, sub agents and licensed money changers.',
    points: [
      'Remitted money is never income: only commission and exchange margin are revenue.',
      'Balances with foreign principals are reconciled daily; cash in hand is high, so cash controls matter.',
      'Licences and limits are set by Nepal Rastra Bank. {{verify}}',
    ],
    year: [['open-share-capital', { a: 5000000 }], ['rm-fund', { a: 50000000 }], ['rm-payout', { a: 48000000 }], ['rm-commission', { a: 2000000 }], ['rm-fx-margin', { b: 10000000, s: 10120000 }], ...PAYROLL(1200000, 800000, 30000), ['rent-pay', { a: 360000 }], ...TAIL(25, 20)] },

  { id: 'manpower', name: 'Foreign employment agencies', short: 'Manpower', icon: 'Users', form: 'company', blurb: 'Licensed manpower companies sending workers abroad.',
    points: [
      'The licence deposit with the Department of Foreign Employment is a refundable asset. {{verify}}',
      'Fees charged to workers are capped by government rules; collect and bill only what is allowed.',
      'Amounts collected for government funds are pass through liabilities.',
    ],
    year: [['open-share-capital', { a: 6000000 }], ['mp-licence-deposit', { a: 5000000 }], ['mp-service-fee', { a: 3000000 }], ['mp-employer-fee', { a: 2000000 }], ['mp-agent-commission', { a: 400000 }], ['mp-welfare-fund', { a: 300000 }], ...PAYROLL(1200000, 800000, 30000), ['rent-pay', { a: 480000 }], ...TAIL(25, 20)] },

  { id: 'broker', name: 'Stock brokers', short: 'Brokers', icon: 'ChartCandlestick', form: 'company', blurb: 'Securities brokers and depository participants.',
    points: [
      'Client money and clearing house balances are not the broker\'s money; only commission is revenue.',
      'Brokers withhold capital gains tax on clients\' sales and deposit it.',
      'SEBON and exchange fees are regulatory costs or recovered from clients.',
    ],
    year: [['open-share-capital', { a: 20000000 }], ['bk2-buy-client', { a: 300000000, c: 1500000 }], ['customer-receipt', { a: 301500000 }], ['bk2-pay-clearing', { a: 300000000 }], ['bk2-sell-client', { s: 240000000, c: 1200000, g: 1500000 }], ['bk2-buy-client', { a: 100000000, c: 500000 }], ['customer-receipt', { a: 100500000 }], ['bk2-pay-clearing', { a: 100000000 }], ['@settle', 'clearingrec'], ['@settle', 'clientpay'], ...PAYROLL(2400000, 1600000, 60000), ['bk2-sebon-fee', { a: 100000 }], ...TAIL(25, 20)] },

  { id: 'rental', name: 'Landlords and property rental', short: 'Rental', icon: 'KeyRound', form: 'proprietor', blurb: 'Individuals and companies renting houses, shops, offices and land.',
    points: [
      'For an individual landlord, the 10% TDS on rent from a business tenant is a final tax.',
      'Security deposits from tenants are liabilities; rent received in advance is unearned.',
      'Repairs, local taxes and depreciation are deductible for a landlord taxed on business income.',
    ],
    year: [['open-capital-cash', { a: 500000 }], ['rt-deposit', { a: 600000 }], ['rt-rent-company', { a: 2400000 }], ['rt-rent-advance', { a: 600000 }], ['rt-local-tax', { a: 50000 }], ['repairs', { a: 150000 }], ['drawings-cash', { a: 1500000 }], ['@vat'], ['@settle', 'vatpay']] },

  { id: 'individual', name: 'Individuals and sole proprietors', short: 'Individuals', icon: 'User', form: 'proprietor', blurb: 'Small shops, freelancers and family businesses run by one owner.',
    points: [
      'The business is a separate accounting unit even though, in law, the owner and the business are the same person.',
      'Money taken out is drawings; household bills paid from the business are drawings, never expenses.',
      'A proprietor\'s income is taxed in the owner\'s personal return; the business pays no separate company tax. Sole proprietors are not charged the 1% social security tax.',
      'Small taxpayers may use the presumptive scheme instead of keeping full books. {{verify}}',
    ],
    skip: COMPANY_ONLY,
    year: [['open-capital-cash', { a: 800000 }], ['purchase-cash', { a: 1500000 }], ['sale-cash', { a: 2200000 }], ['cash-deposit', { a: 2300000 }], ['rent-pay', { a: 180000 }], ['in-family-salary', { a: 240000 }], ['in-personal-bill', { a: 60000 }], ['in-own-salary', { a: 600000 }], ['@stock', 200000], ['@vat'], ['@settle', 'vatpay'], ['@settle', 'tdspay']] },

  { id: 'mining', name: 'Mining, quarry and crusher', short: 'Mining', icon: 'Pickaxe', form: 'company', blurb: 'Crusher plants, sand and stone quarries, mines.',
    points: [
      'Royalties and local taxes on extraction are production costs.',
      'An obligation to restore the site is provided and added to the asset cost.',
      'Plant and machinery is tax pool D at 15%.',
    ],
    year: [['open-share-capital', { a: 8000000 }], ['asset-buy', { a: 6000000 }], ['mn-restoration', { a: 500000 }], ['mn-sale', { a: 9000000 }], ['customer-receipt', { a: 9000000 }], ['mn-royalty', { a: 450000 }], ['@settle', 'royaltypay'], ['tp-vehicle-run', { f: 1500000, t: 300000, d: 200000 }], ...PAYROLL(1800000, 1200000, 40000), ['@settle', 'creditors'], ...TAIL(25, 15)] },
];

// Add the default skip lists by business form.
for (const ind of INDUSTRIES) {
  if (!ind.skip) ind.skip = ind.form === 'company' ? OWNER_ONLY : ind.form === 'proprietor' || ind.form === 'partnership' ? COMPANY_ONLY : [];
}

export const industryById = (id) => INDUSTRIES.find((x) => x.id === id);
