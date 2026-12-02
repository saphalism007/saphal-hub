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
];

export const penaltyById = (id) => PENALTIES.find((p) => p.id === id);
