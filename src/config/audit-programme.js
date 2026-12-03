// Audit programme for the Audit file screen (#/audit). Areas run in order from acceptance to archive.
// Each procedure has a stable id: never renumber, because ticks, assignees and notes are stored against it.
// Sector procedures are added to the file when that sector is chosen. NSA references follow the ISA numbering
// adopted by ICAN. Wording is original; regulator specific points that change often are kept general.

export const AUDIT_PHASES = [
  ['accept', 'Acceptance'],
  ['plan', 'Planning'],
  ['field', 'Fieldwork'],
  ['finish', 'Completion and report'],
  ['close', 'Archive and after the audit'],
];

export const AUDIT_AREAS = [
  { id: 'acc', phase: 'accept', title: 'Acceptance and engagement terms', nsa: 'NSA 210, 220; Code of Ethics', article: 'audit/engagement/04-client-acceptance-and-previous-auditor', procs: [
    ['acc1', 'Check independence of the firm and every team member; collect signed declarations'],
    ['acc2', 'Check the audit ceiling under ICAN rules and the partner\'s current count of audits'],
    ['acc3', 'Obtain the appointment: AGM or board minute, or the regulator\'s or donor\'s letter'],
    ['acc4', 'Write to the previous auditor and obtain professional clearance before accepting'],
    ['acc5', 'Know your client: registration, PAN, directors and owners, source of funds; AML risk rating'],
    ['acc6', 'Agree the engagement letter: framework, scope, deadlines, fee, management\'s responsibilities'],
    ['acc7', 'Give written consent to the client and file the acceptance where the law requires it'],
  ] },
  { id: 'pln', phase: 'plan', title: 'Understanding the entity and planning', nsa: 'NSA 300, 315, 320', article: 'audit/standards/02-acceptance-planning-risk-materiality', procs: [
    ['pln1', 'Read last year\'s file, management letter and unresolved points'],
    ['pln2', 'Meet the owner or finance head: business changes, new products, borrowings, disputes'],
    ['pln3', 'List the laws and regulators that apply (Companies Act, tax, labour, sector regulator)'],
    ['pln4', 'Document the accounting system, software, users and how the books are closed'],
    ['pln5', 'Run preliminary analytics on the draft trial balance against last year and the VAT returns'],
    ['pln6', 'Set overall and performance materiality and the clearly trivial threshold; record the basis'],
    ['pln7', 'Identify significant risks, including revenue recognition and management override'],
    ['pln8', 'Fraud brainstorming with the team; record who attended and what was discussed'],
    ['pln9', 'Write the audit strategy and plan: timing, areas, sample approach, use of experts'],
    ['pln10', 'Send the list of documents required (PBC list) with a date'],
    ['pln11', 'Budget hours by area and assign each area to a team member'],
    ['pln12', 'Brief the team: risks, materiality, deadlines, file referencing and review routine'],
  ] },
  { id: 'ctl', phase: 'plan', title: 'Internal controls and IT', nsa: 'NSA 315, 330, 265', article: 'other/it-audit/01-it-controls-and-audit', procs: [
    ['ctl1', 'Walk through sales to collection: order, invoice, e-billing, receipt, ledger'],
    ['ctl2', 'Walk through purchases to payment: requisition, approval, goods received, invoice, payment'],
    ['ctl3', 'Walk through payroll: joining, attendance, salary sheet, TDS and SSF, bank transfer'],
    ['ctl4', 'Review IT general controls: user access, passwords, back up, changes to software'],
    ['ctl5', 'Check segregation of duties over cash, bank signatories and the ledger'],
    ['ctl6', 'Test controls you plan to rely on; record deviations'],
    ['ctl7', 'Note control weaknesses for the management letter as you go'],
  ] },
  { id: 'csh', phase: 'field', title: 'Cash and bank', nsa: 'NSA 500, 505', procs: [
    ['csh1', 'Send bank confirmations directly from the firm for every account, including closed and loan accounts'],
    ['csh2', 'Agree year end balances to statements and confirmations'],
    ['csh3', 'Test bank reconciliations: uncleared cheques cleared after year end, old items investigated'],
    ['csh4', 'Count cash at year end or test the count sheet and cash book'],
    ['csh5', 'Check cash payments above the tax law limit and large round sum withdrawals'],
    ['csh6', 'Check fixed deposits, margin and lien, and interest accrued'],
  ] },
  { id: 'rec', phase: 'field', title: 'Receivables and advances', nsa: 'NSA 505, 540', procs: [
    ['rec1', 'Obtain the ageing and agree the total to the ledger'],
    ['rec2', 'Send balance confirmations to a sample; follow up non replies with alternative procedures'],
    ['rec3', 'Test receipts after year end against the year end balance'],
    ['rec4', 'Review impairment or expected credit loss: old balances, disputes, customers in difficulty'],
    ['rec5', 'Review staff and supplier advances: purpose, approval, adjustment after year end'],
    ['rec6', 'Check credit balances in receivables and reclassify where needed'],
  ] },
  { id: 'inv', phase: 'field', title: 'Inventory', nsa: 'NSA 501', procs: [
    ['inv1', 'Attend the physical count; record test counts both ways (floor to sheet, sheet to floor)'],
    ['inv2', 'Check cut off: last goods received and despatch notes before and after the year end'],
    ['inv3', 'Test the cost method (FIFO or weighted average) and recompute a sample of unit costs'],
    ['inv4', 'Test net realisable value: slow moving, expired and damaged items, sales after year end'],
    ['inv5', 'Confirm stock held by third parties and stock of others held by the entity'],
    ['inv6', 'Agree the stock statement given to the bank with the books; explain differences'],
  ] },
  { id: 'ppe', phase: 'field', title: 'Property, plant, equipment and intangibles', nsa: 'NSA 500, 540', procs: [
    ['ppe1', 'Agree the fixed asset register to the ledger; roll forward cost and depreciation'],
    ['ppe2', 'Vouch additions to invoices, customs papers and approval; check capital versus repair'],
    ['ppe3', 'Inspect title: land ownership certificates (lalpurja), vehicle blue books, lease deeds'],
    ['ppe4', 'Physically verify a sample of major assets'],
    ['ppe5', 'Recompute depreciation under the framework and separately the tax pools'],
    ['ppe6', 'Review disposals, gain or loss, and VAT on sale of assets'],
    ['ppe7', 'Consider impairment indicators; review capital work in progress and borrowing cost capitalised'],
  ] },
  { id: 'ivt', phase: 'field', title: 'Investments', nsa: 'NSA 500, 540', procs: [
    ['ivt1', 'Agree holdings to the demat statement, share certificates or confirmations'],
    ['ivt2', 'Check classification and measurement under the framework (cost, fair value, amortised cost)'],
    ['ivt3', 'Check dividends and interest received and TDS on them'],
    ['ivt4', 'Review investments in subsidiaries and associates for consolidation and impairment'],
  ] },
  { id: 'pay', phase: 'field', title: 'Payables, accruals and provisions', nsa: 'NSA 500, 501, 540', procs: [
    ['pay1', 'Agree the creditor list to the ledger; reconcile major suppliers to their statements'],
    ['pay2', 'Search for unrecorded liabilities: payments and invoices after year end'],
    ['pay3', 'Check accruals: audit fee, utilities, interest, bonus, leave and gratuity'],
    ['pay4', 'Review provisions and contingent liabilities: legal cases, guarantees, tax disputes'],
    ['pay5', 'Check debit balances in payables and old unpaid balances'],
    ['pay6', 'Check TDS deducted on payments to suppliers and deposited on time'],
  ] },
  { id: 'brw', phase: 'field', title: 'Borrowings', nsa: 'NSA 505', procs: [
    ['brw1', 'Confirm loan balances, limits, rates and security with lenders'],
    ['brw2', 'Recompute interest and agree to bank charges; check accrual at year end'],
    ['brw3', 'Check covenants and any breach; classification as current or non current'],
    ['brw4', 'Check loans from directors and shareholders: approval, terms, Companies Act limits'],
  ] },
  { id: 'eqt', phase: 'field', title: 'Equity and reserves', nsa: 'NSA 500', procs: [
    ['eqt1', 'Agree share capital to the OCR record, memorandum and share register'],
    ['eqt2', 'Vouch new issues, calls in advance and share premium'],
    ['eqt3', 'Check dividend and bonus share approvals and dividend tax'],
    ['eqt4', 'Check transfers to statutory reserves required by the sector law'],
  ] },
  { id: 'rev', phase: 'field', title: 'Revenue', nsa: 'NSA 240, 520', procs: [
    ['rev1', 'Reconcile sales in the books with VAT returns and the e-billing or CBMS record by month'],
    ['rev2', 'Analytics: monthly trend, gross margin by product, customer concentration'],
    ['rev3', 'Vouch a sample of sales to invoice, delivery and receipt'],
    ['rev4', 'Test cut off around year end, both sales and returns'],
    ['rev5', 'Check revenue recognition against contract terms (NFRS 15 or the applicable framework)'],
    ['rev6', 'Check other income: interest, rent, commission, foreign exchange gains'],
  ] },
  { id: 'exp', phase: 'field', title: 'Purchases and expenses', nsa: 'NSA 500, 520', procs: [
    ['exp1', 'Reconcile purchases with VAT returns and supplier statements'],
    ['exp2', 'Vouch a sample of expenses: bill in the entity\'s name and PAN, approval, business purpose'],
    ['exp3', 'Check expense analytics by month and against last year; investigate unusual items'],
    ['exp4', 'Check TDS on rent, service, commission, contract and interest'],
    ['exp5', 'Identify expenses disallowed for tax: personal, without bill, cash above the limit, fines'],
  ] },
  { id: 'prl', phase: 'field', title: 'Payroll and employee benefits', nsa: 'NSA 500, 540', procs: [
    ['prl1', 'Agree salary expense to the salary sheets and the bank transfers'],
    ['prl2', 'Reconcile salary TDS and SSF contributions with returns and deposits'],
    ['prl3', 'Check a sample of employees exist: appointment letter, attendance, PAN'],
    ['prl4', 'Check minimum wage, festival allowance, bonus under the Bonus Act where applicable'],
    ['prl5', 'Check gratuity, leave encashment and other benefit provisions (actuarial if under NAS 19)'],
  ] },
  { id: 'tax', phase: 'field', title: 'Taxes', nsa: 'NSA 250, 540', article: 'tax/direct-tax/22-worked-computations', procs: [
    ['tax1', 'Review the income tax computation: disallowances, depreciation pools, losses brought forward'],
    ['tax2', 'Agree advance tax paid and TDS credits with the IRD portal'],
    ['tax3', 'Compute deferred tax where the framework requires it'],
    ['tax4', 'Reconcile VAT payable or receivable with the last return and the ledger'],
    ['tax5', 'List open assessments, appeals and notices; consider provisions or disclosure'],
  ] },
  { id: 'rpt', phase: 'field', title: 'Related parties', nsa: 'NSA 550', procs: [
    ['rpt1', 'Obtain the list of related parties from management and compare with minutes and registers'],
    ['rpt2', 'Identify transactions and balances with them; check approval and terms'],
    ['rpt3', 'Check Companies Act restrictions on transactions with directors and their relatives'],
    ['rpt4', 'Check disclosure under the framework'],
  ] },
  { id: 'law', phase: 'field', title: 'Laws, regulations and fraud', nsa: 'NSA 240, 250', procs: [
    ['law1', 'Check OCR filings, AGM held on time and registers maintained'],
    ['law2', 'Check licences, renewals and sector regulator returns'],
    ['law3', 'Check labour, SSF and other employer obligations'],
    ['law4', 'Journal entry testing: entries after year end, round sums, unusual users, weekends'],
    ['law5', 'Inquire of management and those charged with governance about fraud and non compliance'],
  ] },
  { id: 'est', phase: 'field', title: 'Estimates, going concern and opening balances', nsa: 'NSA 510, 540, 570', procs: [
    ['est1', 'List significant estimates and test the method, data and assumptions'],
    ['est2', 'Assess going concern: losses, negative net worth, loan defaults, cash forecast'],
    ['est3', 'First year audit: test opening balances and consistency of policies'],
  ] },
  { id: 'cmp', phase: 'finish', title: 'Completion', nsa: 'NSA 450, 560, 580, 260, 265', article: 'audit/standards/09-practical-audit-checklists', procs: [
    ['cmp1', 'Review events after the reporting date up to the report date'],
    ['cmp2', 'Summarise misstatements; discuss adjustments with management; evaluate unadjusted items'],
    ['cmp3', 'Final analytical review of the adjusted statements'],
    ['cmp4', 'Agree the statements to the adjusted trial balance; check casts and cross references'],
    ['cmp5', 'Complete the disclosure checklist for the framework'],
    ['cmp6', 'Obtain the management representation letter dated at the report date'],
    ['cmp7', 'Communicate with those charged with governance and send the management letter'],
    ['cmp8', 'Manager review of every area; clear all review points'],
    ['cmp9', 'Engagement quality review where the firm\'s policy requires it'],
    ['cmp10', 'Partner review and sign off of the file'],
  ] },
  { id: 'rpo', phase: 'finish', title: 'Audit report', nsa: 'NSA 700, 701, 705, 706, 720', article: 'audit/standards/04-audit-reports', procs: [
    ['rpo1', 'Decide the opinion and any key audit matters, emphasis or other matter paragraphs'],
    ['rpo2', 'Draft the report with the Companies Act section 115 matters and any regulator formats'],
    ['rpo3', 'Read the other information (directors\' report) for consistency'],
    ['rpo4', 'Sign and date the report, and the statements initialled by the board, on the same date'],
    ['rpo5', 'Register the report with ICAN\'s document identification system where it applies'],
  ] },
  { id: 'arc', phase: 'close', title: 'Archive and follow through', nsa: 'NSA 230, NSQM 1', procs: [
    ['arc1', 'Assemble and lock the final file within 60 days of the report date'],
    ['arc2', 'Record actual hours against the budget and note reasons for overruns'],
    ['arc3', 'Raise the fee bill and follow up collection'],
    ['arc4', 'Write points for next year\'s audit'],
    ['arc5', 'Remind the client of OCR, tax return and AGM filings that use this report'],
  ] },
];

// Sector procedures, added to the file when the sector is chosen.
export const AUDIT_SECTORS = [
  { id: 'company', title: 'Private or public company (general)', procs: [] },
  { id: 'bank', title: 'Bank or financial institution', article: 'audit/sectors/01-banks-and-financial-institutions', procs: [
    ['bfi1', 'Read the NRB Unified Directives in force at year end and the last NRB inspection report'],
    ['bfi2', 'Test loan classification and loss provisioning on a risk based sample of credit files'],
    ['bfi3', 'Check impairment under NFRS 9 as modified for Nepal against the regulatory provision; higher of the two'],
    ['bfi4', 'Test interest income recognition, interest suspense and accrual on non performing loans'],
    ['bfi5', 'Check single obligor, sector and related party lending limits'],
    ['bfi6', 'Recompute capital adequacy, liquidity and other regulatory ratios'],
    ['bfi7', 'Review core banking IT controls and data used for reports'],
    ['bfi8', 'Check AML and KYC compliance on a sample of accounts'],
    ['bfi9', 'Prepare the long form audit report in NRB format'],
  ] },
  { id: 'mfi', title: 'Microfinance', article: 'audit/sectors/01-banks-and-financial-institutions', procs: [
    ['mfi1', 'Visit a sample of branches and centres; confirm loans directly with borrowers'],
    ['mfi2', 'Check group lending records, collection sheets and cash handling at centres'],
    ['mfi3', 'Check interest rate caps, spread and provisioning under NRB directives for class D institutions'],
    ['mfi4', 'Check multiple borrowing checks and credit information bureau use'],
  ] },
  { id: 'ins', title: 'Insurance company', article: 'audit/sectors/02-insurance', procs: [
    ['ins1', 'Read Nepal Insurance Authority directives and formats in force'],
    ['ins2', 'Evaluate the actuary\'s work on insurance contract liabilities (NSA 620)'],
    ['ins3', 'Test claims: intimation, survey report, approval, outstanding claims and IBNR'],
    ['ins4', 'Reconcile premium with policies issued and reinsurance ceded; confirm reinsurer balances'],
    ['ins5', 'Check investments against the Authority\'s investment directive'],
    ['ins6', 'Recompute the solvency margin'],
  ] },
  { id: 'coop', title: 'Cooperative', article: 'audit/sectors/03-cooperatives', procs: [
    ['coo1', 'Confirm a sample of member deposits and loans directly with members'],
    ['coo2', 'Check loan files: collateral, valuation, approval limits, related member loans'],
    ['coo3', 'Test loan loss provision and interest income on overdue loans per the regulator\'s directive'],
    ['coo4', 'Check transactions only with members and within the working area'],
    ['coo5', 'Check statutory funds from surplus (reserve, cooperative promotion and others)'],
    ['coo6', 'Check liquidity and the share of deposits used for lending'],
    ['coo7', 'Prepare the report in the format of the registrar or regulating authority'],
  ] },
  { id: 'ngo', title: 'NGO, INGO or donor project', article: 'audit/sectors/04-ngos-ingos-and-projects', procs: [
    ['ngo1', 'Read project agreements and donor audit terms; note special reporting required'],
    ['ngo2', 'Prepare fund wise income and expenditure; trace grants received to bank'],
    ['ngo3', 'Compare budget and actual by line; check donor approval for variances'],
    ['ngo4', 'Test procurement against the donor or organisation policy'],
    ['ngo5', 'Check staff advances, per diems and travel against policy'],
    ['ngo6', 'Check Social Welfare Council project approval and renewal with the CDO'],
    ['ngo7', 'Check TDS on salaries, consultants and rent; check tax exemption status'],
  ] },
  { id: 'school', title: 'School or college', article: 'audit/sectors/05-schools-and-hospitals', procs: [
    ['sch1', 'Reconcile student registers by class with fee billing and receipts'],
    ['sch2', 'Check scholarships required by law and those granted, with approval'],
    ['sch3', 'Check fee structure approval and refunds'],
    ['sch4', 'Check teachers\' salaries, provident fund and TDS'],
    ['sch5', 'Check hostel and transport income completeness'],
  ] },
  { id: 'hosp', title: 'Hospital or clinic', article: 'audit/sectors/05-schools-and-hospitals', procs: [
    ['hos1', 'Reconcile daily billing with cash, card and wallet collections'],
    ['hos2', 'Check insurance and health insurance board claims: submitted, received, rejected'],
    ['hos3', 'Count pharmacy stock; check expiry and controlled drugs register'],
    ['hos4', 'Check doctors\' fee payments and TDS'],
    ['hos5', 'Check Health Service Tax collected and deposited'],
  ] },
  { id: 'hydro', title: 'Hydropower', article: 'firm/guides/02-hydropower-sector-guide', procs: [
    ['hyd1', 'Check the power purchase agreement terms, tariff and NEA billing reconciliation'],
    ['hyd2', 'Test capital work in progress: contracts, certifications, borrowing cost capitalised'],
    ['hyd3', 'Check the commercial operation date and when capitalisation stops'],
    ['hyd4', 'Check generation and survey licence validity and royalty payments'],
    ['hyd5', 'Check loan covenants and the debt service reserve'],
    ['hyd6', 'Check the income tax holiday and concession conditions'],
  ] },
  { id: 'cons', title: 'Construction contractor', article: 'desk/industry/01-construction-contractors', procs: [
    ['con1', 'List contracts with value, percentage complete, billing and retention'],
    ['con2', 'Test percentage of completion and estimated total costs; check for loss making contracts'],
    ['con3', 'Agree running bills to engineer certificates'],
    ['con4', 'Check mobilisation advances, retention receivable and guarantees'],
    ['con5', 'Reconcile TDS and VAT deposited by clients with the portal'],
  ] },
  { id: 'mfg', title: 'Manufacturing', article: 'desk/industry/02-manufacturing', procs: [
    ['mfg1', 'Review the cost sheet and overhead absorption at normal capacity'],
    ['mfg2', 'Check production records against raw material consumption and the bill of materials'],
    ['mfg3', 'Check excise registration, records and returns where products are excisable'],
    ['mfg4', 'Check work in progress count and valuation'],
  ] },
  { id: 'trade', title: 'Trading and import', article: 'desk/industry/03-import-based-trading', procs: [
    ['trd1', 'Check customs declarations against purchases and landed cost'],
    ['trd2', 'Check goods in transit and LC balances by shipment'],
    ['trd3', 'Check foreign exchange differences and supplier balances at year end rates'],
  ] },
  { id: 'hotel', title: 'Hotel, travel or trekking', article: 'audit/sectors/07-hotels-travel-real-estate-and-other-sectors', procs: [
    ['htl1', 'Reconcile room nights, occupancy and room revenue with guest registers'],
    ['htl2', 'Check restaurant and bar sales with point of sale reports'],
    ['htl3', 'Check foreign currency receipts, conversion and any export of service treatment'],
    ['htl4', 'Check service charge collected and distributed to staff under the Labour Act'],
    ['htl5', 'Check tourism licence and permits renewal'],
  ] },
  { id: 'realty', title: 'Real estate and housing', article: 'audit/sectors/07-hotels-travel-real-estate-and-other-sectors', procs: [
    ['rea1', 'Agree plot and apartment sales to sale agreements, handover and registration (rajinama)'],
    ['rea2', 'Check land cost allocated per plot or unit and the cost of unsold stock'],
    ['rea3', 'Check advances from buyers and when revenue is recognised'],
    ['rea4', 'Check land registration fees, capital gains tax and TDS on land transactions'],
  ] },
  { id: 'remit', title: 'Remittance company', article: 'audit/sectors/07-hotels-travel-real-estate-and-other-sectors', procs: [
    ['rem1', 'Confirm agent and sub agent balances'],
    ['rem2', 'Reconcile settlements with foreign partners and the foreign currency accounts'],
    ['rem3', 'Check NRB licence conditions and reporting'],
    ['rem4', 'Test KYC and AML on a sample of payouts'],
  ] },
  { id: 'it', title: 'IT and service exporter', article: 'law/corporate-laws/16-freelancers-and-it-exporters', procs: [
    ['its1', 'Check foreign receipts came through banks and agree to invoices'],
    ['its2', 'Check tax concession conditions for export of services'],
    ['its3', 'Check revenue recognition on subscriptions and milestones'],
    ['its4', 'Check capitalised software development cost'],
  ] },
  { id: 'public', title: 'Government owned entity', article: 'audit/sectors/06-public-entities-and-listed-companies', procs: [
    ['pub1', 'Read the Office of the Auditor General\'s appointment terms and formats'],
    ['pub2', 'Test procurement against the Public Procurement Act and Rules'],
    ['pub3', 'Follow up last year\'s irregularities (beruju)'],
    ['pub4', 'Check government grants, capital and budget releases'],
  ] },
  { id: 'listed', title: 'Listed company', article: 'audit/sectors/06-public-entities-and-listed-companies', procs: [
    ['lst1', 'Check SEBON reporting and disclosure requirements, including quarterly reports'],
    ['lst2', 'Check corporate governance requirements and the audit committee'],
    ['lst3', 'Plan key audit matters for the report'],
    ['lst4', 'Check use of IPO or right share proceeds against the prospectus'],
  ] },
];

export const areaById = Object.fromEntries(AUDIT_AREAS.map((a) => [a.id, a]));
export const sectorById = Object.fromEntries(AUDIT_SECTORS.map((s) => [s.id, s]));

/** All procedures for a file, in order: general areas then the chosen sectors. */
export function auditProcs(sectors = []) {
  const out = [];
  for (const a of AUDIT_AREAS) for (const [id, text] of a.procs) out.push({ id, text, area: a.id, phase: a.phase });
  for (const sid of sectors) { const s = sectorById[sid]; if (!s) continue; for (const [id, text] of s.procs) out.push({ id, text, area: `s:${sid}`, phase: 'field' }); }
  return out;
}

/** Progress of a file: totals, by person and by area. Status: '' open, 'done' done, 'rev' reviewed, 'na' not applicable. */
export function auditProgress(file) {
  const procs = auditProcs(file.sectors);
  const items = file.items || {};
  const by = {};
  let done = 0; let rev = 0; let total = 0;
  for (const p of procs) {
    const it = items[p.id] || {};
    if (it.st === 'na') continue;
    total += 1;
    if (it.st === 'done' || it.st === 'rev') done += 1;
    if (it.st === 'rev') rev += 1;
    const who = it.by || 'Unassigned';
    by[who] ||= { total: 0, done: 0 };
    by[who].total += 1;
    if (it.st === 'done' || it.st === 'rev') by[who].done += 1;
  }
  return { total, done, rev, pct: total ? Math.round((done / total) * 100) : 0, by };
}
