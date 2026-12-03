// Document checklists for opening, changing and closing a business in Nepal. Each list is what offices
// usually ask for, written from the lifecycle articles and practice. Offices add or drop items and forms
// change, so every list says so and the uncertain ones carry verify. Ids inside a list must stay stable,
// because ticks saved for a client point at them.

export const DOC_GROUPS = [
  ['open', 'Open a business'],
  ['reg', 'Registrations after opening'],
  ['change', 'Changes during the life'],
  ['annual', 'Yearly and clearance'],
  ['close', 'Close a business'],
];

const KYC = [
  ['kyc1', 'Citizenship certificate of each owner, front and back (passport for a foreigner)'],
  ['kyc2', 'Recent passport size photos of each owner'],
];
const PLACE = [
  ['pl1', 'Rental or lease agreement for the business place (or own land ownership certificate, lalpurja)'],
  ['pl2', 'Landlord\'s land ownership certificate and citizenship copy'],
  ['pl3', 'Current year land and house tax receipt of the landlord (often asked by the ward)'],
];

export const DOC_LISTS = [
  {
    id: 'pvt-co', group: 'open', title: 'Register a private company', office: 'Office of the Company Registrar (OCR), online',
    article: 'law/lifecycle/01-registering-entities',
    docs: [
      ['name', 'Name approval from OCR (reserve the name online first)'],
      ['moa', 'Memorandum and articles of association signed by every promoter (OCR template accepted)'],
      ...KYC,
      ['cons', 'Consent and declaration of each promoter and first director'],
      ['corp', 'For a corporate promoter: its registration certificate, MoA and AoA, board resolution to invest and name the representative'],
      ['addr', 'Registered office address details (province, district, local level, ward, tole)'],
      ['cap', 'Authorised, issued and paid up capital and each promoter\'s shares'],
      ['fee', 'Registration fee paid for the authorised capital (see the OCR fee tool)'],
      ['auth', 'Authority letter if a representative or consultant files on behalf of the promoters'],
      ['lic', 'Prior approval of the regulator if the business needs it before registration (bank, insurance, securities, some tourism and education)'],
    ],
    tips: ['Set authorised capital with the OCR fee bands in mind; raising it later costs the difference plus a fresh filing.', 'The first auditor is appointed by the board within one month of incorporation.'],
  },
  {
    id: 'pub-co', group: 'open', title: 'Register a public company', office: 'OCR, online', article: 'law/lifecycle/01-registering-entities',
    docs: [
      ['name', 'Name approval with "Limited" in the name'],
      ['moa', 'Memorandum and articles signed by at least seven promoters'],
      ...KYC,
      ['cap', 'Capital plan meeting the minimum paid up capital (Rs 1 crore for a public company, higher where the regulator sets it)'],
      ['cons', 'Consent of directors and promoters\' declaration'],
      ['corp', 'Corporate promoter documents and board resolutions'],
      ['lic', 'Letter of intent or prior approval from the regulator (NRB, NIA, SEBON and so on) where required'],
      ['fee', 'Registration fee for the authorised capital'],
    ],
    tips: ['A public company holds its first general meeting (statutory meeting) within the period the Companies Act sets after commencement of business.'],
  },
  {
    id: 'sole', group: 'open', title: 'Register a sole proprietorship (private firm)', office: 'Department of Commerce, Cottage and Small Industries office, or the local level, by type and capital',
    article: 'law/lifecycle/01-registering-entities',
    docs: [
      ['form', 'Application in the office\'s format, with the firm name, objective, capital and address'],
      ...KYC,
      ...PLACE,
      ['ward', 'Ward recommendation, where the office asks for it'],
      ['fee', 'Registration fee for the capital stated'],
    ],
    tips: ['Income is taxed in the owner\'s hands at individual slab rates; the 1 percent social security band does not apply to a sole proprietor.'],
  },
  {
    id: 'partner', group: 'open', title: 'Register a partnership firm', office: 'Department of Commerce or the local level', article: 'law/lifecycle/01-registering-entities',
    docs: [
      ['deed', 'Partnership deed signed by every partner: capital, profit sharing, duties, admission and retirement rules'],
      ['form', 'Application in the office\'s format'],
      ...KYC.map(([id, t]) => [id, t.replace('owner', 'partner')]),
      ...PLACE,
      ['fee', 'Registration fee'],
    ],
    tips: ['The deed on stamp paper with witnesses avoids disputes later; keep profit sharing and drawings clear.'],
  },
  {
    id: 'fdi-co', group: 'open', title: 'Company with foreign investment', office: 'Department of Industry or Investment Board (approval), OCR, NRB', article: 'law/lifecycle/03-foreign-investment', verify: true,
    docs: [
      ['appr', 'Foreign investment approval under FITTA, or acknowledgement on the automatic route'],
      ['inv', 'Investor\'s passport or registration certificate, charter and board resolution, notarised and attested as required'],
      ['fin', 'Investor\'s financial standing: bank certificate or audited accounts'],
      ['poa', 'Power of attorney for the person acting in Nepal'],
      ['moa', 'MoA and AoA matching the approved investment'],
      ['ocr', 'OCR registration after approval'],
      ['nrb', 'Inflow of capital through a bank and NRB recording of the investment'],
      ['pan', 'PAN and other registrations as for any company'],
    ],
    tips: ['Register with OCR only after approval, because the memorandum must match the approved investment.', 'Keep the NRB recording; repatriation of dividends and capital depends on it.'],
  },
  {
    id: 'branch', group: 'open', title: 'Branch or liaison office of a foreign company', office: 'Approving body, then OCR (Companies Act sections 154 to 157)', article: 'law/lifecycle/03-foreign-investment', verify: true,
    docs: [
      ['cert', 'Parent company\'s registration certificate and charter, notarised and attested'],
      ['res', 'Parent board resolution to open the office in Nepal and appoint its representative'],
      ['acc', 'Parent\'s latest audited financial statements'],
      ['rep', 'Authorisation, passport or citizenship, and address of the representative in Nepal'],
      ['appr', 'Approval of the relevant body where the business needs a licence'],
      ['tr', 'Nepali or English translation of documents in another language'],
      ['fee', 'OCR fee'],
    ],
    tips: ['A liaison office cannot earn income in Nepal; a branch that does is taxed on its Nepal income, with tax on repatriated profit.'],
  },
  {
    id: 'ngo', group: 'open', title: 'Register an NGO (association)', office: 'District Administration Office, then Social Welfare Council', verify: true,
    docs: [
      ['con', 'Constitution (bidhan) of the organisation signed by the founding members'],
      ['mem', 'List of at least seven founding members with addresses'],
      ...KYC.map(([id, t]) => [id, t.replace('owner', 'founding member')]),
      ['ward', 'Ward recommendation for the office address'],
      ['min', 'Minute of the founders\' meeting that adopted the constitution and chose the committee'],
      ['fee', 'Registration fee'],
      ['swc', 'After registration: affiliation with the Social Welfare Council'],
    ],
    tips: ['Renew the registration every year with audited accounts and the progress report; PAN and tax exemption follow separately.'],
  },

  {
    id: 'fx-kyc', group: 'open', title: 'Onboard a foreign client (KYC)', office: 'Our firm, before accepting the engagement', article: 'inbound/serve/01-running-foreign-client-engagements',
    docs: [
      ['inc', 'Certificate of incorporation and current extract from the home registry'],
      ['moa', 'Memorandum and articles, or the equivalent constitution'],
      ['own', 'Shareholding chart up to the ultimate beneficial owners'],
      ['ubo', 'Passports and addresses of beneficial owners and directors'],
      ['sign', 'Passport and authority of the person who will sign in Nepal'],
      ['funds', 'Source of funds for the Nepal set up'],
      ['acc', 'Latest audited financial statements of the parent'],
      ['trc', 'Tax residence certificate, if treaty relief will be claimed'],
      ['eng', 'Signed engagement letter with scope, fees and who bears taxes'],
    ],
    tips: ['Screen the owners and directors against sanctions lists before accepting.', 'Use the Foreign clients desk to send the client brief with this list.'],
  },
  {
    id: 'fx-staff', group: 'reg', title: 'Work permit and visa for foreign staff', office: 'Department of Labour, then Department of Immigration', article: 'inbound/law/02-foreign-staff-work-permit-visa-and-tax', verify: true,
    docs: [
      ['reg', 'Branch or company registration certificate and PAN'],
      ['pass', 'Employee passport and photos'],
      ['qual', 'Qualification and experience certificates'],
      ['cont', 'Employment contract or assignment letter with pay'],
      ['need', 'Letter explaining why the skill is needed and not available locally'],
      ['tax', 'Tax clearance or TDS record for renewals'],
      ['visa', 'Non tourist visa application after the work permit'],
    ],
    tips: ['Track each permit and visa expiry in Deadlines.', 'Count days in Nepal for the 183 day residence test.'],
  },
  {
    id: 'pan', group: 'reg', title: 'PAN registration (company or firm)', office: 'IRD taxpayer portal, then the tax office', article: 'law/lifecycle/02-registrations-ocr-pan-vat-ward-industry-ssf',
    docs: [
      ['cert', 'Registration certificate (OCR or firm)'],
      ['moa', 'MoA and AoA, or the partnership deed'],
      ['sh', 'Share register or list of shareholders or partners'],
      ['kyc', 'Citizenship copies and photos of directors or proprietor'],
      ['place', 'Rental agreement or ownership papers for the business place, with a location map'],
      ['res', 'Board resolution or authority letter for the person applying'],
      ['online', 'Online application printout with the submission number'],
    ],
    tips: ['Choose income tax only or income tax with VAT at the start; you can add VAT later.'],
  },
  {
    id: 'vat', group: 'reg', title: 'VAT registration', office: 'IRD, tax office', article: 'tax/indirect-tax/01-vat-scheme-and-registration',
    docs: [
      ['pan', 'PAN certificate'],
      ['cert', 'Registration certificate (OCR, firm, industry)'],
      ['place', 'Rental agreement or ownership papers for every business place'],
      ['photo', 'Photos of the premises with the signboard'],
      ['kyc', 'Citizenship copies of the proprietor or directors'],
      ['online', 'Online VAT registration printout'],
    ],
    tips: ['Register before taxable supplies cross the threshold (Rs 50 lakh for goods, Rs 30 lakh for services or mixed).', 'File VAT returns from the first month, even when nil.'],
  },
  {
    id: 'ward', group: 'reg', title: 'Ward registration (business registration with the local level)', office: 'Ward office of the municipality or rural municipality', article: 'tax/indirect-tax/07-hst-and-local-taxes',
    docs: [
      ['cert', 'Registration certificate (OCR or firm)'],
      ['pan', 'PAN certificate'],
      ...PLACE,
      ['kyc', 'Citizenship copy and photos of the proprietor or a director'],
      ['form', 'Ward application form'],
      ['tax', 'Business tax for the year (and signboard tax where charged)'],
    ],
    tips: ['Renew every year when paying business tax; banks and IRD ask for the current ward registration.'],
  },
  {
    id: 'industry', group: 'reg', title: 'Industry registration', office: 'Department of Industry, or provincial or local industry office by size', article: 'law/lifecycle/02-registrations-ocr-pan-vat-ward-industry-ssf',
    docs: [
      ['form', 'Application in the prescribed format'],
      ['cert', 'OCR or firm registration certificate and MoA and AoA'],
      ['proj', 'Project report: products, capacity, investment, power, employment'],
      ['land', 'Land ownership or lease deed for the factory site'],
      ['env', 'Initial environmental examination or EIA where the project needs one'],
      ['res', 'Board resolution and KYC of directors'],
      ['fee', 'Registration fee for the fixed capital'],
    ],
    tips: ['Report commercial production within the time the industry office sets; incentives depend on registration.'],
  },
  {
    id: 'ssf', group: 'reg', title: 'SSF employer and staff enrolment', office: 'Social Security Fund portal', article: 'tax/direct-tax/20-payroll-ssf-and-non-ssf',
    docs: [
      ['pan', 'PAN certificate'],
      ['cert', 'Registration certificate'],
      ['bank', 'Employer bank account details'],
      ['list', 'Staff list with citizenship, date of joining, basic salary and bank account'],
      ['nom', 'Each employee\'s nominee details'],
    ],
    tips: ['Enrol each employee within three months of joining; contributions are due within 15 days of the month end.'],
  },

  {
    id: 'cap-inc', group: 'change', title: 'Increase capital (company)', office: 'OCR', article: 'law/lifecycle/04-annual-and-event-compliance',
    docs: [
      ['res', 'Board resolution proposing the increase'],
      ['gm', 'General meeting resolution (special resolution where the memorandum changes)'],
      ['moa', 'Amended MoA and AoA with the new capital clause'],
      ['allot', 'Allotment details: who gets the new shares, number, price'],
      ['bank', 'Bank deposit evidence for paid up capital'],
      ['fee', 'OCR fee on the increase in authorised capital'],
      ['reg', 'Updated share register'],
    ],
    tips: ['A bonus issue is taxed as a dividend; withhold 5 percent on the bonus value.'],
  },
  {
    id: 'share-tr', group: 'change', title: 'Transfer shares (private company)', office: 'OCR, with capital gains tax to IRD', article: 'tax/direct-tax/09-capital-gains-and-investment', verify: true,
    docs: [
      ['deed', 'Share transfer deed signed by transferor and transferee, with witnesses'],
      ['board', 'Board resolution approving the transfer'],
      ['kyc', 'Citizenship copies of transferor and transferee'],
      ['val', 'Working of the sale price and cost, for capital gains tax'],
      ['cgt', 'Capital gains tax payment voucher or proof of tax collected at source'],
      ['cert', 'Original share certificate for cancellation and reissue'],
      ['reg', 'Updated share register'],
      ['own', 'If control changes above 50 percent: note the effect on loss carry forward (Section 57)'],
    ],
    tips: ['Check the articles for pre emption rights before the deal; OCR will not record a transfer that breaks them.'],
  },
  {
    id: 'director', group: 'change', title: 'Change of director or chief executive', office: 'OCR, and IRD and the bank as needed', article: 'law/lifecycle/04-annual-and-event-compliance',
    docs: [
      ['res', 'Board or general meeting resolution appointing or removing the director'],
      ['cons', 'Written consent of the new director'],
      ['resign', 'Resignation letter of the outgoing director, if resigning'],
      ['kyc', 'Citizenship copy and photo of the new director'],
      ['form', 'OCR online form for the change'],
      ['bank', 'Bank mandate change for signatories'],
    ],
    tips: ['File the change promptly; late filing attracts OCR fines.'],
  },
  {
    id: 'address', group: 'change', title: 'Change of registered address', office: 'OCR, IRD, ward, bank', article: 'law/lifecycle/04-annual-and-event-compliance',
    docs: [
      ['res', 'Board or general meeting resolution (special resolution if the memorandum names the district)'],
      ['place', 'New rental agreement and the landlord\'s papers'],
      ['ocr', 'OCR amendment filing'],
      ['ird', 'Address change request with IRD and VAT certificate update'],
      ['ward', 'New ward registration, and closure at the old ward'],
    ],
    tips: ['Change the address on invoices only after IRD records it.'],
  },

  {
    id: 'agm', group: 'annual', title: 'Annual OCR filing after the AGM', office: 'OCR', article: 'law/lifecycle/04-annual-and-event-compliance',
    docs: [
      ['fs', 'Audited financial statements with the auditor\'s report'],
      ['min', 'AGM minutes (or the private company\'s written decision where allowed)'],
      ['aud', 'Appointment of the auditor for the next year and the auditor\'s consent'],
      ['sh', 'Updated list of shareholders and directors'],
      ['ret', 'Annual return in the OCR format'],
      ['tax', 'Proof of the income tax return filed, where OCR asks'],
    ],
    tips: ['Due within six months of year end (end of Poush for an Ashadh year end).'],
  },
  {
    id: 'tcc', group: 'annual', title: 'Tax clearance certificate', office: 'IRD, tax office', article: 'tax/direct-tax/15-returns-and-assessment', verify: true,
    docs: [
      ['ret', 'Income tax return (D-03 or the applicable form) filed for the year'],
      ['fs', 'Audited financial statements and the auditor\'s report'],
      ['pay', 'Tax payment vouchers, including advance tax'],
      ['vat', 'VAT returns filed up to date (for a VAT registrant)'],
      ['tds', 'TDS returns filed up to date'],
      ['app', 'Application letter stating why the certificate is needed'],
      ['pan', 'PAN certificate'],
    ],
    tips: ['Banks, contract bids, licence renewals, foreign remittance and closure all ask for it; apply as soon as the return is filed.'],
  },
  {
    id: 'audit-req', group: 'annual', title: 'Documents to request for a statutory audit', office: 'Client, before fieldwork', article: 'audit/practice/01-running-an-audit-end-to-end',
    docs: [
      ['tb', 'Trial balance and general ledger for the year, closed and final'],
      ['fs', 'Draft financial statements with notes'],
      ['bank', 'Bank statements, reconciliations and balance confirmations for every account'],
      ['far', 'Fixed asset register with additions, disposals and invoices'],
      ['stock', 'Stock count sheets and valuation at year end'],
      ['ar', 'Receivables and payables lists with ageing, and confirmations'],
      ['loan', 'Loan agreements, repayment schedules and lender statements'],
      ['vat', 'VAT returns, sales and purchase books, and IRD ledger'],
      ['tds', 'TDS returns, deposit vouchers and the salary sheet'],
      ['tax', 'Advance tax vouchers and last year\'s tax return and assessment'],
      ['min', 'Board and general meeting minutes for the year'],
      ['reg', 'Share register and OCR filings'],
      ['cont', 'Major contracts, leases and legal case details'],
      ['rep', 'Signed management representation letter at the end'],
    ],
    tips: ['Send this list with the engagement letter and agree a date for each item.', 'Track items in the client\'s audit file in Audit files.'],
  },
  {
    id: 'repat', group: 'annual', title: 'Repatriate profit or dividend abroad', office: 'Bank (and NRB where required)', article: 'inbound/books/02-repatriating-money', verify: true,
    docs: [
      ['fs', 'Audited financial statements for the year'],
      ['res', 'AGM resolution (dividend) or head office request (branch profit)'],
      ['ret', 'Income tax return and tax clearance certificate'],
      ['tax', 'Voucher for 5% dividend or repatriation tax'],
      ['nrb', 'NRB record of the foreign investment (subsidiary)'],
      ['appr', 'FITTA approval letter and OCR record of foreign shareholding'],
      ['inflow', 'Bank inflow certificates for the original investment'],
      ['app', 'Bank application form for the remittance'],
    ],
    tips: ['Use the Foreign branch tax calculator for the amounts.', 'Keep every inflow and approval paper in one file from day one.'],
  },
  {
    id: 'itr-ind', group: 'annual', title: 'Individual income tax return (D-01 or D-02)', office: 'IRD taxpayer portal', article: 'tax/online-filing/03-income-tax-return',
    docs: [
      ['pan', 'Personal PAN and IRD portal login'],
      ['sal', 'Salary certificates and TDS certificates from every employer'],
      ['biz', 'Income and expense records, or accounts, for business or profession'],
      ['rent', 'Rent agreements and rent received, with TDS deducted by tenants'],
      ['int', 'Bank interest and dividend statements (final withholding, for disclosure)'],
      ['ret', 'CIT, SSF and provident fund contribution statements'],
      ['ins', 'Life, health and house insurance premium receipts'],
      ['edu', 'Children\'s tuition fee receipts'],
      ['adv', 'Advance tax payment vouchers'],
      ['prev', 'Last year\'s return and any assessment order'],
    ],
    tips: ['An employee with only one employer\'s salary and TDS deducted need not file; anyone with other income should.', 'File by Ashwin end, or apply for extension before the due date.'],
  },
  {
    id: 'loan', group: 'annual', title: 'Bank loan application (business)', office: 'Bank or financial institution', verify: true,
    docs: [
      ['app', 'Loan application in the bank\'s format'],
      ['reg', 'Registration certificate, MoA and AoA or firm certificate, PAN and VAT certificates'],
      ['fs', 'Audited financial statements for the last three years with tax returns'],
      ['tcc', 'Tax clearance certificate for the latest year'],
      ['proj', 'Projected financial statements, cash flow and DSCR'],
      ['res', 'Board resolution to borrow and to mortgage assets'],
      ['kyc', 'KYC of directors, shareholders above the bank\'s threshold and guarantors'],
      ['col', 'Collateral papers: lalpurja, blueprint, tax receipt, valuation report'],
      ['ward', 'Current ward registration and business licence renewals'],
      ['bank', 'Bank statements of existing accounts for 6 to 12 months'],
    ],
    tips: ['Use the Projection and DSCR tool for the projections.', 'Check the Credit Information Bureau record of the business and directors before applying.'],
  },
  {
    id: 'itr-co', group: 'annual', title: 'Company or firm income tax return (D-03)', office: 'IRD taxpayer portal', article: 'tax/online-filing/03-income-tax-return',
    docs: [
      ['fs', 'Audited financial statements with the auditor\'s report'],
      ['comp', 'Tax computation with add backs and Schedule 2 depreciation (use the Business income tax tool)'],
      ['dep', 'Depreciation pool schedule'],
      ['adv', 'Advance tax vouchers and TDS suffered from the IRD ledger'],
      ['vat', 'VAT returns reconciled to sales in the accounts'],
      ['tds', 'TDS returns filed and reconciled to expense ledgers'],
      ['loss', 'Loss carry forward schedule, if any'],
      ['tp', 'Related party transactions schedule'],
    ],
    tips: ['Due by Ashwin end; apply for extension before the due date if the audit is late.'],
  },
  {
    id: 'pan-ind', group: 'reg', title: 'Personal PAN for an individual', office: 'IRD taxpayer portal, then the tax office', verify: true,
    docs: [
      ['cit', 'Citizenship certificate, front and back'],
      ['photo', 'Recent passport size photo'],
      ['addr', 'Permanent and current address details'],
      ['emp', 'Employer letter, if applying for salary purposes'],
      ['online', 'Online application printout with the submission number'],
    ],
    tips: ['Employers can register PAN for staff in bulk through the portal.'],
  },
  {
    id: 'new-client', group: 'open', title: 'Onboard a new Nepali client', office: 'Our firm, at the first meeting',
    docs: [
      ['reg', 'Registration certificate, MoA and AoA or firm certificate'],
      ['pan', 'PAN and VAT certificates, and IRD portal access'],
      ['ward', 'Current ward registration'],
      ['kyc', 'Citizenship copies of owners and directors'],
      ['prev', 'Last year\'s audited accounts, tax return and assessment orders'],
      ['ledger', 'IRD ledger showing VAT, TDS and advance tax paid'],
      ['ssf', 'SSF registration and staff list'],
      ['bank', 'List of bank accounts and loans'],
      ['soft', 'Accounting software access or books in hand'],
      ['eng', 'Signed engagement letter with scope and fees'],
    ],
    tips: ['Run the Compliance finder at this meeting and add the client with the right deadlines.', 'Ask for written clearance from the previous auditor or accountant where ICAN rules require it.'],
  },
  {
    id: 'month-end', group: 'annual', title: 'Monthly documents from a bookkeeping client', office: 'Client, by the 7th of each month',
    docs: [
      ['sales', 'Sales invoices or the e-billing export for the month'],
      ['purch', 'Purchase invoices with supplier PAN and VAT shown'],
      ['bank', 'Bank statements for every account'],
      ['cash', 'Cash book or petty cash vouchers'],
      ['pay', 'Attendance and salary changes for payroll'],
      ['exp', 'Bills for expenses, with payment proof above 25,000 by bank'],
      ['stock', 'Stock movements or month end stock figure'],
      ['other', 'New loans, assets bought or sold, and contracts signed'],
    ],
    tips: ['A fixed date each month keeps VAT and TDS filings on time by the 25th.'],
  },
  {
    id: 'ird-notice', group: 'annual', title: 'Reply to an IRD notice or assessment', office: 'IRD tax office',
    docs: [
      ['notice', 'Copy of the notice with the date received and the reply deadline'],
      ['ret', 'Returns for the year in question (income tax, VAT, TDS)'],
      ['fs', 'Audited financial statements and tax computation'],
      ['ledger', 'Ledgers and invoices for the items the notice questions'],
      ['bank', 'Bank statements supporting the payments'],
      ['auth', 'Authority letter for the person replying'],
      ['reply', 'Written reply with each point answered and evidence indexed'],
    ],
    tips: ['Diary the deadline the day the notice arrives; ask for more time in writing before it lapses.', 'For an assessment you disagree with, check the time limit for administrative review.'],
  },
  {
    id: 'vat-refund', group: 'annual', title: 'VAT refund claim', office: 'IRD tax office', article: 'tax/indirect-tax/03-credit-returns-refunds', verify: true,
    docs: [
      ['app', 'Refund application in the IRD format'],
      ['ret', 'VAT returns for the periods showing the excess credit'],
      ['books', 'Sales and purchase books for those periods'],
      ['inv', 'Purchase tax invoices supporting the credit'],
      ['exp', 'Export documents (customs declaration, bank proof of receipt) for export refunds'],
      ['bank', 'Bank account details for the refund'],
      ['tcc', 'Proof that other returns are filed up to date'],
    ],
    tips: ['Check the conditions and waiting period for a refund in the VAT Act and Rules before applying.'],
  },
  {
    id: 'ssf-claim', group: 'annual', title: 'SSF claim for an employee', office: 'Social Security Fund portal', article: 'tax/online-filing/05-ssf', verify: true,
    docs: [
      ['id', 'Employee SSF number and citizenship copy'],
      ['form', 'Claim form for the benefit (medical, maternity, accident, retirement)'],
      ['bills', 'Original bills, prescriptions or medical reports'],
      ['emp', 'Employer letter confirming employment and contribution record'],
      ['bank', 'Employee bank account details'],
    ],
    tips: ['Confirm the claim time limit and benefit ceilings on the SSF portal before submitting.'],
  },
  {
    id: 'renew', group: 'annual', title: 'Yearly renewals', office: 'Various', article: 'law/lifecycle/04-annual-and-event-compliance',
    docs: [
      ['ward', 'Ward registration renewal with business tax'],
      ['firm', 'Firm registration renewal (sole proprietorship or partnership) where the office requires it'],
      ['ind', 'Industry registration renewal where required'],
      ['lic', 'Sector licences (excise, tourism, education, health and so on)'],
      ['ngo', 'NGO renewal at the District Administration Office with audited accounts'],
      ['ican', 'ICAN membership and certificate of practice for the engagement team'],
    ],
    tips: ['Put each renewal in Deadlines with the due date and the responsible person.'],
  },

  {
    id: 'liq', group: 'close', title: 'Close a company by voluntary liquidation', office: 'OCR, liquidator, IRD', article: 'law/lifecycle/06-closing-down',
    docs: [
      ['solv', 'Directors\' declaration of solvency'],
      ['gm', 'Special resolution of the general meeting to wind up and appoint a licensed liquidator'],
      ['file', 'Filing of the resolution and declaration with OCR within 7 days, and public notice'],
      ['tcc', 'Final income tax return and tax clearance certificate'],
      ['vat', 'VAT deregistration and VAT on stock and assets held'],
      ['staff', 'Settlement of salary, gratuity, leave and SSF dues'],
      ['dist', 'Distribution plan approved by shareholders holding 75 percent'],
      ['final', 'Audited final account and liquidator\'s final report to OCR'],
      ['pan', 'PAN cancellation'],
      ['ward', 'Ward and licence cancellation; bank accounts closed after final payments'],
    ],
    tips: ['Collect tax clearance and VAT deregistration before paying shareholders; the liquidator is personally exposed otherwise.'],
  },
  {
    id: 'dereg', group: 'close', title: 'Special deregistration of a company (Section 136Ka)', office: 'OCR', article: 'law/lifecycle/06-closing-down', verify: true,
    docs: [
      ['gm', 'General meeting resolution to deregister'],
      ['fs', 'Pending financial statements and returns filed, or as the scheme allows'],
      ['fine', 'Payment of the amount the scheme sets (lower of the Section 81 fine and 0.5 percent of paid up capital)'],
      ['tcc', 'Tax clearance or IRD letter'],
      ['dec', 'Directors\' declaration on liabilities'],
    ],
    tips: ['Check whether a deregistration window is open now before advising the client.'],
  },
  {
    id: 'firm-close', group: 'close', title: 'Close a sole proprietorship or partnership firm', office: 'Registering office, IRD, ward',
    docs: [
      ['app', 'Application to cancel the registration'],
      ['cert', 'Original registration certificate'],
      ['deed', 'For a partnership: dissolution deed signed by all partners'],
      ['tcc', 'Tax clearance from IRD up to the closing date'],
      ['vat', 'VAT deregistration, if registered'],
      ['pan', 'PAN cancellation'],
      ['ward', 'Ward registration closure with business tax paid up to date'],
    ],
    tips: ['Renewal fees and fines can build up on a firm that stopped trading but was never cancelled.'],
  },
  {
    id: 'vat-dereg', group: 'close', title: 'VAT deregistration', office: 'IRD, tax office', article: 'law/lifecycle/06-closing-down', verify: true,
    docs: [
      ['app', 'Deregistration application with reasons'],
      ['ret', 'All VAT returns filed up to the date'],
      ['stock', 'List of stock and assets held, with VAT on them as the Act requires'],
      ['pay', 'Payment of tax due'],
      ['cert', 'Original VAT certificate'],
      ['bills', 'Unused invoice books or the e-billing closure'],
    ],
    tips: ['Turnover falling below the threshold is not enough by itself; apply and keep filing until IRD approves.'],
  },
];

export const docListById = Object.fromEntries(DOC_LISTS.map((x) => [x.id, x]));

/** Progress of one client checklist record { list, ticks: [docId] }. */
export function docProgress(rec) {
  const l = docListById[rec.list];
  if (!l) return { done: 0, total: 0, pct: 0 };
  const ids = new Set(l.docs.map(([id]) => id));
  const done = (rec.ticks || []).filter((t) => ids.has(t)).length;
  return { done, total: ids.size, pct: ids.size ? Math.round((done / ids.size) * 100) : 0 };
}

/** Message to a client listing what is still needed. */
export function docMessage(list, ticks = [], client = '') {
  const need = list.docs.filter(([id]) => !ticks.includes(id));
  return [`${client ? `Dear ${client},` : 'Dear Sir or Madam,'}`, '', `For ${list.title.toLowerCase()} (${list.office}), please send us the following:`, ...need.map(([, t], i) => `${i + 1}. ${t}`), '', 'Clear scans or photos are fine for now; we will ask for originals where the office needs them.', '', 'Thank you.'].join('\n');
}
