// Penalty and interest master data. Used by the Penalty tool and the "Related penalties" list on articles.
// Each entry: id, act, section, title, basis (plain text), calc (how the tool computes it), source, verify.
// calc types:
//   annual      { rate }                      amount x rate x months / 12 (part of a month counts as a month)
//   perDayOrMin { pctPerDay, minimum }        higher of amount x pctPerDay x days, or minimum
//   perDay      { pctPerDay }                 amount x pctPerDay x days
//   percent     { rate }                      amount x rate
//   fixed       { amount }                    fixed fine per instance
//   itLateReturn                              higher of 0.1% of turnover a year or 100 a month (1,200 a year)
//   higherOf    { pct, minimum }              higher of amount x pct, or minimum
// Checked 2 December 2026 against the Income Tax Act 2058, VAT Act 2052, Excise Duty Act 2058, Customs Act 2082,
// Companies Act 2063 as reproduced in the ICAN Sixth Edition (Aug 2026) and the consolidated texts on nepallaws.com.

const ITA = 'Income Tax Act 2058';
const VAT = 'Value Added Tax Act 2052';
const EXC = 'Excise Duty Act 2058';
const CUS = 'Customs Act 2082';
const CA = 'Companies Act 2063';
const LAB = 'Labour Act 2074';
const IEA = 'Industrial Enterprises Act 2076';
const AML = 'Asset (Money) Laundering Prevention Act 2064';
const SEC = 'Securities Act 2063';
const SSF = 'Contribution Based Social Security Act 2074';

export const PENALTIES = [
  // Income tax
  { id: 'it-117-records', act: ITA, section: '117(1)(Ka)', title: 'Failure to keep accounts and records', basis: 'Higher of 0.1% of turnover (gross receipts) or 1,000 a year', calc: { type: 'higherOf', pct: 0.001, minimum: 1000 }, amountLabel: 'Turnover or gross receipts for the year' },
  { id: 'it-117-estimate', act: ITA, section: '117(1)(Kha)', title: 'Estimated tax return not filed', basis: 'Higher of 0.01% of assessable income or 5,000 per return', calc: { type: 'higherOf', pct: 0.0001, minimum: 5000 }, amountLabel: 'Assessable income' },
  { id: 'it-117-late-return', act: ITA, section: '117(1)(Ga)', title: 'Late or missing annual income tax return', basis: 'Higher of 0.1% of turnover a year or 100 a month (1,200 a year). Presumptive taxpayers: 100 a month. Part month counts as a month.', calc: { type: 'itLateReturn' }, amountLabel: 'Turnover (assessable income before deductions)' },
  { id: 'it-117-tds-return', act: ITA, section: '117(3)', title: 'Late TDS return (withholding agent)', basis: '2.5% a year of the tax to be withheld, per month of delay', calc: { type: 'annual', rate: 0.025 }, amountLabel: 'Tax required to be withheld in the month' },
  { id: 'it-117-collection-return', act: ITA, section: '117(1)(Kha), 95Ka', title: 'Late advance tax collection return', basis: '1.5% a year of the tax to be collected, per month of delay', calc: { type: 'annual', rate: 0.015 }, amountLabel: 'Tax required to be collected in the month' },
  { id: 'it-118-interest', act: ITA, section: '118', title: 'Interest on short payment of advance tax installments', basis: '15% a year on the shortfall against 90% of each cumulative installment, up to 3 months each. Use the Advance tax tool for the full working.', calc: { type: 'annual', rate: 0.15 }, amountLabel: 'Shortfall' },
  { id: 'it-119-late-payment', act: ITA, section: '119', title: 'Interest on tax paid late', basis: '15% a year (normal interest rate) from the due date to payment; part month counts as a month', calc: { type: 'annual', rate: 0.15 }, amountLabel: 'Tax paid late' },
  { id: 'it-119-estimate', act: ITA, section: '119', title: 'Interest where the estimate was below 90% of final tax', basis: '15% a year on the shortfall from the installment dates', calc: { type: 'annual', rate: 0.15 }, amountLabel: 'Shortfall', verify: true },
  { id: 'it-119ka-ebilling', act: ITA, section: '119Ka', title: 'E-billing software able to alter data', basis: '5,00,000; other breaches of Section 81(4) 1,00,000', calc: { type: 'fixed', amount: 500000 } },
  { id: 'it-120-false-statement', act: ITA, section: '120', title: 'False or misleading statement', basis: '50% of the tax shortfall; 100% where knowingly or recklessly made', calc: { type: 'percent', rate: 0.5 }, amountLabel: 'Tax shortfall' },
  { id: 'it-121-aiding', act: ITA, section: '121', title: 'Aiding or abetting an offence', basis: '100% of the tax shortfall of the taxpayer', calc: { type: 'percent', rate: 1 }, amountLabel: 'Tax shortfall' },

  // VAT
  { id: 'vat-29-late-return', act: VAT, section: '29(1)', title: 'Late VAT return', basis: 'Higher of 1,000 per return or 0.05% of the tax per day', calc: { type: 'perDayOrMin', pctPerDay: 0.0005, minimum: 1000 }, amountLabel: 'Tax payable for the period' },
  { id: 'vat-19-additional-fee', act: VAT, section: '19(2)', title: 'Additional fee on late VAT payment', basis: '10% a year on the amount due', calc: { type: 'annual', rate: 0.10 }, amountLabel: 'VAT paid late' },
  { id: 'vat-26-interest', act: VAT, section: '26', title: 'Interest on unpaid VAT', basis: '15% a year on the amount due', calc: { type: 'annual', rate: 0.15 }, amountLabel: 'VAT paid late' },
  { id: 'vat-29-registration', act: VAT, section: '29(1)', title: 'Not registering when required', basis: '20,000 each time', calc: { type: 'fixed', amount: 20000 } },
  { id: 'vat-29-unregistered-trading', act: VAT, section: '29(1Gha)', title: 'Trading without registration', basis: '50% of tax assessed per consolidated text; ICAN update states 100%', calc: { type: 'percent', rate: 0.5 }, amountLabel: 'Tax assessed', verify: true },
  { id: 'vat-29-no-invoice', act: VAT, section: '29(1)', title: 'Not issuing a tax invoice', basis: '10,000 each time; buyer not taking an invoice 1,000', calc: { type: 'fixed', amount: 10000 } },
  { id: 'vat-29-records', act: VAT, section: '29(1)', title: 'Records not up to date', basis: '10,000; refusing inspection 20,000 each time', calc: { type: 'fixed', amount: 10000 } },
  { id: 'vat-29-ebilling-software', act: VAT, section: '29(1)(Chha2)', title: 'E-billing software able to alter data', basis: '5,00,000; other e-invoice breaches 1,00,000 (Finance Act 2083)', calc: { type: 'fixed', amount: 500000 } },
  { id: 'vat-29-transport', act: VAT, section: '29(1)(Dda)', title: 'Breach of goods transport directive', basis: '50,000 per instance (Finance Act 2083)', calc: { type: 'fixed', amount: 50000 } },
  { id: 'vat-29-general', act: VAT, section: '29(1)(Tta)', title: 'Any other breach of the Act or Rules', basis: '10,000 each time (raised from 1,000 by Finance Act 2083)', calc: { type: 'fixed', amount: 10000 } },
  { id: 'vat-29-evasion', act: VAT, section: '29(2)', title: 'False invoice, fraud or evasion', basis: 'Up to twice the tax, or up to 6 months imprisonment, or both', calc: { type: 'percent', rate: 2 }, amountLabel: 'Tax evaded' },

  // Excise
  { id: 'excise-16-late-return', act: EXC, section: '16(4)(Ga)', title: 'Late excise return', basis: 'Higher of 0.05% of duty per day or 1,000 per return', calc: { type: 'perDayOrMin', pctPerDay: 0.0005, minimum: 1000 }, amountLabel: 'Excise duty for the period' },
  { id: 'excise-16-no-licence', act: EXC, section: '16(4)(Kha)', title: 'Selling or storing excisable goods without licence', basis: '5,000 to 15,000', calc: { type: 'fixed', amount: 15000 } },
  { id: 'excise-16-records', act: EXC, section: '16(4)(Gha)', title: 'Excise accounts not up to date', basis: '10,000; refusing inspection 5,000 each time', calc: { type: 'fixed', amount: 10000 } },

  // Customs
  { id: 'customs-103-under-value', act: CUS, section: '103(2)', title: 'Under declaration of value found in post clearance audit', basis: 'Short duty plus 100% of the duty on the goods', calc: { type: 'percent', rate: 1 }, amountLabel: 'Customs duty on the goods' },
  { id: 'customs-103-misclass', act: CUS, section: '103(3)', title: 'Misclassification found in post clearance audit', basis: 'Short duty plus an equal penalty', calc: { type: 'percent', rate: 1 }, amountLabel: 'Short duty' },
  { id: 'customs-103-exemption', act: CUS, section: '103(5)', title: 'Exempt imports misused or sold', basis: 'Duty plus 200% of the duty', calc: { type: 'percent', rate: 2 }, amountLabel: 'Duty on the goods' },
  { id: 'customs-106-interest', act: CUS, section: '106', title: 'Interest on duty or penalty not paid within 35 days', basis: '0.042% a day from the date of the order', calc: { type: 'perDay', pctPerDay: 0.00042 }, amountLabel: 'Duty or penalty unpaid' },
  { id: 'customs-109-false-bills', act: CUS, section: '109', title: 'False bills found on re-audit', basis: 'Up to 300% of the revenue shortfall', calc: { type: 'percent', rate: 3 }, amountLabel: 'Revenue shortfall' },

  // Companies Act
  { id: 'ca-81-late-filing', act: CA, section: '81(2)', title: 'Late filing of returns with OCR', basis: 'By paid up capital: up to 25 lakh 1,000, 1,500, 2,500, then 5,000 a year; up to 1 crore 2,000, 3,000, 5,000, then 10,000; above 1 crore 5,000, 7,000, 10,000, then 20,000', calc: { type: 'ocrLate' }, amountLabel: 'Paid up capital' },

  // Labour Act 2074, Section 163 (Department and Labour Office powers) and Section 164 (Labour Court), as summarised in the ICAN Sixth Edition (Aug 2026). Checked 2 Dec 2026.
  { id: 'lab-office-underpayment', act: LAB, section: '163', title: 'Paying below minimum wage or deducting pay unlawfully', basis: 'Labour Office orders the shortfall plus damages of twice the shortfall (three times in all)', calc: { type: 'percent', rate: 3 }, amountLabel: 'Shortfall in pay' },
  { id: 'lab-office-ssf-gratuity', act: LAB, section: '163', title: 'Gratuity, provident fund or SSF contribution not paid', basis: 'Labour Office orders the amount plus damages of twice the amount (three times in all)', calc: { type: 'percent', rate: 3 }, amountLabel: 'Amount not paid or contributed' },
  { id: 'lab-dept-no-contract', act: LAB, section: '163', title: 'Employing without appointment letter or contract', basis: '10,000 per worker, up to 5,00,000', calc: { type: 'perUnitCapped', per: 10000, cap: 500000 }, amountLabel: 'Number of workers' },
  { id: 'lab-dept-foreign-worker', act: LAB, section: '163', title: 'Foreign worker without work permit', basis: 'Up to 2,00,000 by number of workers, then 5,000 per person per month while it continues', calc: { type: 'fixed', amount: 200000 } },
  { id: 'lab-dept-labour-supply', act: LAB, section: '163', title: 'Unlicensed labour supply or hiring from one', basis: 'Up to 2,00,000', calc: { type: 'fixed', amount: 200000 } },
  { id: 'lab-dept-discrimination', act: LAB, section: '163', title: 'Discrimination in hiring or employment', basis: 'Up to 1,00,000 and an order for equal treatment', calc: { type: 'fixed', amount: 100000 } },
  { id: 'lab-office-apprentice', act: LAB, section: '163', title: 'Apprentice or trainee used in breach of the Act', basis: '10,000 per person and an order to regularise', calc: { type: 'perUnitCapped', per: 10000, cap: Infinity }, amountLabel: 'Number of apprentices or trainees' },

  // Industrial Enterprises Act 2076, Section 30 (ICAN Sixth Edition). Amounts are for a large industry; see the article for other sizes.
  { id: 'iea-30-unregistered', act: IEA, section: '30', title: 'Operating an industry without registration', basis: 'Micro 5,000; cottage and small 25,000; medium 50,000; large 1,00,000; and closure', calc: { type: 'fixed', amount: 100000 } },
  { id: 'iea-30-no-intimation', act: IEA, section: '30', title: 'Commercial production not reported within 30 days', basis: 'Every six months: micro 2,000; cottage and small 10,000; medium and large 25,000', calc: { type: 'fixed', amount: 25000 } },

  // Asset (Money) Laundering Prevention Act 2064, regulator sanctions (ICAN Sixth Edition). Upper limits shown.
  { id: 'aml-regulator-fi', act: AML, section: 'Regulator sanctions', title: 'AML breach by a bank or financial institution', basis: 'Rs 10 lakh to Rs 5 crore by gravity, plus other regulatory action', calc: { type: 'fixed', amount: 50000000 }, verify: true },
  { id: 'aml-regulator-other', act: AML, section: 'Regulator sanctions', title: 'AML breach by another reporting entity (including DNFBPs)', basis: 'Rs 1 lakh to Rs 1 crore by gravity, plus other regulatory action', calc: { type: 'fixed', amount: 10000000 }, verify: true },

  // Securities Act 2063, Section 101 (ICAN Sixth Edition). Upper limits shown for ranges.
  { id: 'sec-101-insider', act: SEC, section: '101', title: 'Insider trading', basis: 'Fine equal to the amount involved, imprisonment up to 1 year, or both', calc: { type: 'percent', rate: 1 }, amountLabel: 'Amount involved' },
  { id: 'sec-101-records', act: SEC, section: '101', title: 'Required books, reports or notices not kept or filed, or false', basis: 'SEBON fine of 50,000 to 2,00,000', calc: { type: 'fixed', amount: 200000 } },
  { id: 'sec-101-general', act: SEC, section: '101', title: 'Other breach of the Act, rules, bye laws or SEBON directions', basis: 'SEBON fine of 25,000 to 75,000', calc: { type: 'fixed', amount: 75000 } },

  // SSF: secondary source (law firm summary of the Act and SSF procedure), checked 2 Dec 2026. Rate basis unclear, so Verify.
  { id: 'ssf-late-deposit', act: SSF, section: 'Contribution deposit', title: 'SSF contribution deposited late', basis: 'Interest at 10% a year on the amount due, for the delay', calc: { type: 'annual', rate: 0.10 }, amountLabel: 'Contribution due', verify: true },
];

export const penaltyById = (id) => PENALTIES.find((p) => p.id === id);
