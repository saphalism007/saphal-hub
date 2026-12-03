// The calculator list, shared by the Tools page, Home and search.
export const TOOLS = [
  { id: 'rates', icon: 'Percent', title: `All rates, FY 2083/84`, blurb: 'Tax slabs, TDS, entity rates, capital gains, VAT, advance tax, depreciation, payroll and OCR fines on one page.', group: 'Rates', keys: 'tds rates slabs tax rate table corporate vat ssf minimum wage' },
  { id: 'salary-tds', icon: 'Receipt', title: 'Salary TDS, FY 2083/84', blurb: 'Individual and couple, SSF and non SSF, monthly and annual.', group: 'Tax', keys: 'salary tax remuneration slab' },
  { id: 'payroll', icon: 'Users', title: 'Payroll, SSF and non SSF', blurb: 'Salary structure, tax, 12 month salary sheet and deposit dates.', group: 'Payroll', keys: 'salary sheet ssf provident fund' },
  { id: 'advance-tax', icon: 'Calculator', title: 'Advance tax, Section 94', blurb: 'Installments with interest on shortfall.', group: 'Tax', keys: 'instalment interest 118' },
  { id: 'penalty', icon: 'Gavel', title: 'Penalty and interest', blurb: 'Pick any provision, enter amount and dates.', group: 'Tax', keys: 'fine late fee interest' },
  { id: 'vat-tds', icon: 'Percent', title: 'VAT and TDS', blurb: 'VAT inclusive and exclusive, every TDS type.', group: 'Tax', keys: 'vat inclusive exclusive withholding' },
  { id: 'import-cost', icon: 'Ship', title: 'Import landed cost', blurb: 'From the pragyapan patra: customs value, duty, excise, VAT and cost per unit.', group: 'Tax', keys: 'customs pragyapan patra declaration import duty excise landed cost' },
  { id: 'gratuity', icon: 'PiggyBank', title: 'Gratuity and leave encashment', blurb: 'Labour Act 2074, SSF and NAS 19.', group: 'Payroll', keys: 'gratuity leave' },
  { id: 'depreciation', icon: 'Layers', title: 'Depreciation by pool', blurb: 'Schedule 2 of the Income Tax Act 2058.', group: 'Tax', keys: 'pool schedule 2' },
  { id: 'ocr-fee', icon: 'Building2', title: 'Company registration and OCR fees', blurb: 'By authorised capital.', group: 'Company', keys: 'registration fee company ocr' },
  { id: 'valuation', icon: 'Scale', title: 'Business valuation', blurb: 'DCF with net asset and earnings multiple cross checks, per share value.', group: 'Advisory', keys: 'dcf valuation share value terminal' },
  { id: 'projection', icon: 'TrendingUp', title: 'Projection and DSCR', blurb: 'Five year profit and cash projection with loan repayment and DSCR.', group: 'Advisory', keys: 'projection dscr bank loan business plan dpr' },
  { id: 'loan', icon: 'Landmark', title: 'Loan instalment and schedule', blurb: 'EMI, interest and principal by period and by year.', group: 'Advisory', keys: 'emi loan amortisation interest' },
  { id: 'finance', icon: 'ChartLine', title: 'AFM and Cost calculators', blurb: 'NPV, IRR, WACC, EOQ, break even.', group: 'Advisory', keys: 'npv irr wacc eoq break even' },
  { id: 'date', icon: 'ArrowLeftRight', title: 'BS and AD date converter', blurb: 'Either way, with the weekday, days between two dates and the date after any number of days.', group: 'Dates', keys: 'convert nepali english date' },
  { id: 'calendar', icon: 'CalendarDays', title: 'Nepali calendar', blurb: 'BS months with AD dates, any year from 2000 to 2099.', group: 'Dates', keys: 'patro calendar month' },
];
