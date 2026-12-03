// Every rate used by a tool lives here, with its source and the date it was checked.
// FY 2083/84 (income year from 1 Shrawan 2083 to 32 Ashadh 2084, 17 July 2026 to 16 July 2027; Ashadh 2084 has 32 days).
// verify: true means the figure is not yet confirmed against the official text and is listed in PROGRESS.md.

const FA2083 = 'Income Tax Act 2058 as amended by Finance Act 2083, Schedule 1';
const CHECKED = '2026-12-02';

export const RATES = {
  fy: '2083/84',
  checked: CHECKED,

  // Schedule 1, section 1(1). From FY 2083/84 one table applies to a single natural person and to a couple.
  // Source: Finance Act 2083 (Act No. 10 of 2083, gazetted 30 Asar 2083, 14 July 2026), section 57(26); IRD rate sheet for natural persons FY 2083/84
  // (ird.gov.np/content/13609). IRD's worked example of 60 lakh gives tax of 12,45,000, which confirms 29% on the excess above 40 lakh. Checked 2 Dec 2026.
  slabs: {
    source: `${FA2083}, section 1(1)`,
    verify: false,
    bands: [
      { upto: 1000000, rate: 0.01, label: 'First 10,00,000', ssTax: true },
      { upto: 1500000, rate: 0.10, label: 'Next 5,00,000' },
      { upto: 2500000, rate: 0.20, label: 'Next 10,00,000' },
      { upto: 4000000, rate: 0.27, label: 'Next 15,00,000' },
      { upto: Infinity, rate: 0.29, label: 'Above 40,00,000 (27% plus 2% additional)' },
    ],
    // The 1% band is social security tax on employment income. It does not apply to a registered
    // sole proprietor, pension income, or contributors to a pension fund or contribution based SSF.
    ssTaxWaivedFor: ['Sole proprietorship firm', 'Pension income', 'Contributor to SSF or pension fund'],
  },

  // Reductions and credits for resident natural persons. Source: Schedule 1 and sections 51, 63. Checked 2 Dec 2026.
  personal: {
    retirementContribution: { capAmount: 500000, capFraction: 1 / 3, source: 'Section 63 and Rule 21', verify: false },
    lifeInsurance: { cap: 40000, source: 'Schedule 1, section 1(14); IRD rate sheet 2083/84', verify: false },
    healthInsurance: { cap: 20000, source: 'Schedule 1, section 1(14Ka); IRD rate sheet 2083/84', verify: false },
    houseInsurance: { cap: 10000, source: 'Schedule 1, section 1(16Ka), raised from 5,000 by Finance Act 2083', verify: false },
    childEducation: { fraction: 0.25, cap: 25000, source: 'Schedule 1, section 1(16Kha), added by Finance Act 2083', verify: false },
    pensionReduction: { fractionOfFirstBand: 0.25, source: 'Schedule 1, section 1(9Ka)', verify: false },
    disabilityReduction: { fractionOfFirstBand: 0.5, source: 'Schedule 1, section 1(10)', verify: false },
    // Applied to tax other than the 1% social security tax, as in the owner's payroll practice. Not stated expressly in the Act text read so far.
    femaleRebate: { rate: 0.10, excludesSsTax: true, source: 'Schedule 1, section 1(5): 10% rebate for a resident woman with only employment income; IRD rate sheet 2083/84', verify: true },
    // IRD rate sheet states 15% or 750, whichever is lower. The ICAN Sixth Edition shows 1,500. Kept at 750 until Rule 17 is read.
    medicalCredit: { rate: 0.15, cap: 750, source: 'Section 51 and Rule 17; IRD rate sheet 2083/84', verify: true },
    remoteArea: {
      source: 'Schedule 1, section 1(7) and Rule 6; IRD rate sheet 2083/84',
      verify: false,
      classes: { A: 50000, B: 40000, C: 30000, D: 20000, E: 10000 },
    },
  },

  // Capital gains on disposal by a resident natural person. Schedule 1, section 1(4). Checked 2 Dec 2026.
  capitalGains: {
    source: `${FA2083}, section 1(4) and section 95Ka`,
    verify: false,
    landBuildingOver5: 0.075,
    landBuildingUnder5: 0.10,
    compulsoryAcquisition: 0.025,
    listedOver365: 0.075,
    listedUpto365: 0.10,
    listedEntity: 0.10,
    unlistedIndividual: 0.10,
    unlistedEntity: 0.15,
    // Listed or unlisted shares sold by a person other than a resident individual or resident entity (for example a non resident).
    others: 0.25,
    // Section 95Ka(6): land or building disposed of by a person other than a resident individual; an advance, adjusted in the return.
    otherPersons95Ka6: 0.015,
    dwellingYears: 10,
    dwellingSaleBelow: 1000000,
  },

  // Corporate rates. Schedule 1, section 2, not amended in 2083. IRD entity rate sheet FY 2083/84 (ird.gov.np/content/13608). Checked 2 Dec 2026.
  corporate: {
    source: `${FA2083}, section 2; IRD entity rate sheet 2083/84`,
    verify: false,
    general: 0.25,
    banksAndFinance: 0.30,
    telecomInternet: 0.30,
    tobaccoAlcohol: 0.30,
    specialIndustry: 0.20,
    cooperative: { savingsCredit: [0.10, 0.15, 0.20], other: [0.05, 0.07, 0.10], note: 'Rural municipality, municipality, sub metropolitan or metropolitan city' },
    insuranceGeneral: 0.30,
    petroleum: 0.30,
    capitalMarket: 0.30,
    guthiSchool: 0.20,
    nrRepatriation: 0.05,
  },

  // Advance tax instalments under section 94 and interest under section 118. Sections 94, 118 and 2 not amended by Finance Act 2083.
  // Normal interest rate of 15% a year under section 2. Checked 2 Dec 2026 against IRD rate sheet and the consolidated Act text.
  advanceTax: {
    source: 'Income Tax Act 2058, sections 94 and 118; interest rate per Finance Act 2083',
    verify: false,
    instalments: [
      { by: 'Poush', bsMonth: 9, cumulative: 0.40 },
      { by: 'Chaitra', bsMonth: 12, cumulative: 0.70 },
      { by: 'Ashadh', bsMonth: 3, cumulative: 1.00 },
    ],
    thresholdNoAdvance: 7500,
    interestRate: 0.15,
    // Income Tax Directive: a shortfall is ignored when 90% of the instalment due was paid.
    tolerance: 0.90,
  },

  // Withholding (sections 87 to 89) and collection rates. IRD TDS rate sheet FY 2083/84 (ird.gov.np/content/13607). Checked 2 Dec 2026.
  tds: {
    source: 'Income Tax Act 2058, sections 87, 88, 88Ka, 89 and 95Ka, as amended by Finance Act 2083; IRD TDS rate sheet 2083/84',
    verify: false,
    items: [
      { id: 'service-vat', label: 'Service fee, payee VAT registered (section 88)', rate: 0.015 },
      { id: 'service-other', label: 'Service fee, payee not VAT registered (section 88)', rate: 0.15 },
      { id: 'rent', label: 'House or land rent paid by a business (section 88)', rate: 0.10 },
      { id: 'vehicle-rent', label: 'Vehicle rent to a VAT registered person', rate: 0.015 },
      { id: 'transport-vat', label: 'Transport service, VAT registered', rate: 0.015 },
      { id: 'transport', label: 'Transport service, not VAT registered', rate: 0.025 },
      { id: 'insurance-agent', label: 'Commission to an insurance agent (final, new in 2083)', rate: 0.20 },
      { id: 'contract', label: 'Contract payment above 50,000 (section 89)', rate: 0.015 },
      { id: 'contract-nr', label: 'Contract payment to a non resident (section 89)', rate: 0.05 },
      { id: 'interest-bfi-np', label: 'Interest to a natural person by a BFI (final)', rate: 0.06 },
      { id: 'interest-other', label: 'Other interest (section 88)', rate: 0.15 },
      { id: 'royalty', label: 'Royalty (section 88)', rate: 0.15 },
      { id: 'dividend', label: 'Dividend (section 88, final)', rate: 0.05 },
      { id: 'meeting', label: 'Meeting fee or part time teaching (final)', rate: 0.15 },
      { id: 'commission', label: 'Commission to a resident (section 88)', rate: 0.15 },
      { id: 'windfall', label: 'Windfall gain (section 88Ka)', rate: 0.25 },
      { id: 'retirement', label: 'Retirement payment by an approved fund (section 88)', rate: 0.05 },
      { id: 'ecommerce', label: 'E-commerce or ride sharing payout (section 95Ka, final)', rate: 0.01 },
      { id: 'fx-digital', label: 'Foreign currency receipt for software, consultancy or content (final)', rate: 0.05 },
    ],
  },

  // VAT Act 2052 and Rules 2053. Checked 2 Dec 2026.
  vat: {
    source: 'Value Added Tax Act 2052, section 7, as amended by Finance Act 2083',
    verify: false,
    standard: 0.13,
    // Finance Act 2083: 5% on ride sharing transport and freight (collected by the platform) and on electricity to final consumers.
    reduced: 0.05,
    registration: { goods: 5000000, services: 3000000, verify: true },
    // Government bodies and entities owned by government deposit part of the VAT on a contract or supply payment in the
    // supplier's name. ICAN 2083 update shows 30% under Rule 6Ga (Rule 6C) after the 28th amendment 2083; earlier text and
    // IRD's 2019 notice say 50%. Verify against the current Rules.
    withholdingShare: 0.30,
    withholdingVerify: true,
    withholdingSource: 'VAT Rules 2053, Rule 6Ga, as amended 2083 (previously 50%)',
  },

  // IRD revenue codes for salary withholding deposits. From the owner's payroll workbook and IRD practice.
  revenueCodes: { socialSecurityTax: '11111', remunerationTax: '11211' },

  // Payments to non residents and tax on a foreign branch. Income Tax Act 2058 sections 88, 89, 92 and Schedule 1
  // section 2(6) (5% on income repatriated by a foreign permanent establishment); VAT Act section 8(2) reverse charge.
  // Treaty interest caps from ICAN CAP III Advanced Taxation, Sixth Edition (August 2026), chapter 10, read with
  // section 73. Checked 3 Dec 2026. Treaty texts not read directly, hence verify on the caps.
  nonResident: {
    source: 'Income Tax Act 2058, sections 73, 88, 89, 92; Schedule 1 section 2(6); VAT Act 2052 section 8(2)',
    verify: false,
    service: 0.15,
    royalty: 0.15,
    interest: 0.15,
    dividend: 0.05,
    contract: 0.05,
    branchRepatriation: 0.05,
    vatReverseCharge: 0.13,
    treatyInterestCap: 0.10,
    treatyInterestCapVerify: true,
    // Interest cap of 10% for any recipient resident in these treaty countries.
    treatyInterestAll: ['china', 'korea', 'qatar', 'thailand'],
    // Interest cap of 10% only where the recipient carries on a bona fide banking business.
    treatyInterestBanks: ['austria', 'india', 'mauritius', 'norway', 'pakistan', 'srilanka'],
  },

  // Business deduction limits used by the business tax computation. Income Tax Act 2058 sections 12, 12Gha and 21
  // as amended by Finance Act 2083 (cash limit lowered from 50,000 to 25,000 where turnover exceeds 20 lakh).
  // Same figures as the business income article; checked 3 Dec 2026.
  business: {
    source: 'Income Tax Act 2058, sections 12, 12Gha and 21; Finance Act 2083',
    verify: false,
    donationCap: 300000,
    donationFraction: 0.05,
    csrFraction: 0.01,
    cashPaymentLimit: 25000,
    cashTurnoverThreshold: 2000000,
  },

  // Depreciation, Schedule 2. Checked 2 Dec 2026.
  depreciation: {
    source: 'Income Tax Act 2058, section 19 and Schedule 2',
    verify: false,
    repairLimit: 0.07,
    pools: {
      A: { label: 'Buildings and structures', rate: 0.05 },
      B: { label: 'Computers, office equipment, furniture', rate: 0.25 },
      C: { label: 'Automobiles, buses, minibuses', rate: 0.20 },
      D: { label: 'Plant, machinery and other tangible assets', rate: 0.15 },
    },
  },

  // Labour Act 2074 (Law Commission text) and SSF Operating Procedure 2075 (5th amendment). Checked 2 Dec 2026.
  labour: {
    source: 'Labour Act 2074, sections 43, 44, 49, 52 and 53; Contribution Based Social Security Act 2074; SSF Operating Procedure 2075',
    verify: false,
    gratuityRate: 0.0833,
    pfRate: 0.10,
    // Employer 20% = 10% provident fund + 8.33% gratuity + 1.67%. Employee 11% = 10% + 1%. Old age scheme 28.33%; other schemes 2.67%.
    ssf: { employer: 0.20, employee: 0.11, total: 0.31 },
    // Minimum wage from 1 Shrawan 2082 (17 Jul 2025): basic 12,170 + dearness allowance 7,380 = 19,550 a month. Labour Act s.106, revised every two years.
    minimumBasic: 12170,
    minimumDearness: 7380,
    minimumMonthly: 19550,
    homeLeave: { workDaysPerLeaveDay: 20, maxAccumulate: 90 },
    // Labour Act 2074 section 37: festival allowance of one month's basic salary a year.
    festivalAllowanceMonths: 1,
    // Employer 20% under SSF = 10% provident fund + 8.33% gratuity + 1.67% other schemes; employee 11% = 10% + 1%.
    ssfSplit: { employerPf: 0.10, employerGratuity: 0.0833, employerOther: 0.0167, employeePf: 0.10, employeeOther: 0.01 },
    sickLeave: { perYear: 12, maxAccumulate: 45 },
  },

  // Company registration fee by authorised capital. OCR revenue page (ocr.gov.np/pages/revenue), fee schedule
  // in Nepal Gazette Vol 57 No 7, 2064/02/14, no later revision shown. Checked 2 Dec 2026.
  // The rate above the top slab is treated as added to the top slab fee; that reading is marked Verify.
  ocr: {
    source: 'Companies Act 2063 and the OCR fee schedule (Nepal Gazette, 2064/02/14), ocr.gov.np',
    verify: false,
    verifyAbove: true,
    private: [
      { upto: 100000, fee: 1000 },
      { upto: 500000, fee: 4500 },
      { upto: 2500000, fee: 9500 },
      { upto: 10000000, fee: 16000 },
      { upto: 20000000, fee: 19000 },
      { upto: 30000000, fee: 22000 },
      { upto: 40000000, fee: 25000 },
      { upto: 50000000, fee: 28000 },
      { upto: 60000000, fee: 31000 },
      { upto: 70000000, fee: 34000 },
      { upto: 80000000, fee: 37000 },
      { upto: 90000000, fee: 40000 },
      { upto: 100000000, fee: 43000 },
    ],
    privateAbovePerCrore: 3000,
    public: [
      { upto: 10000000, fee: 15000 },
      { upto: 100000000, fee: 40000 },
      { upto: 200000000, fee: 70000 },
      { upto: 300000000, fee: 100000 },
      { upto: 400000000, fee: 130000 },
      { upto: 500000000, fee: 160000 },
    ],
    publicAbovePerCrore: 3000,
    notForProfit: 15000,
    conversionShare: 0.5,
    nameChange: { share: 0.25, cap: 5000 },
    // Companies Act section 81(2): late filing fines by paid up capital.
    lateFiling: {
      bands: [
        { upto: 2500000, steps: [1000, 1500, 2500, 5000] },
        { upto: 10000000, steps: [2000, 3000, 5000, 10000] },
        { upto: Infinity, steps: [5000, 7000, 10000, 20000] },
      ],
      notForProfit: [2000, 3000, 5000, 10000],
      stepsLabel: ['First 3 months', 'Next 3 months', 'Next 6 months', 'Each year after'],
    },
  },
};
