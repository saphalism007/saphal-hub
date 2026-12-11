// Worked Excel examples for the most used functions. Each example is a small sheet: `sheet` holds the cells
// from A1, `input` the blue cells a reader may change, `f` the formulas as typed in Excel, and `calc` works the
// results out with the helpers in lib/xl.js so they recalculate live. Loaded only when a function page opens.
import * as X from '../lib/xl.js';

const { D } = X;

// Place cells by address on a copy of a base sheet.
const S = (base, cells = {}) => {
  const g = base.map((r) => r.slice());
  for (const [ref, v] of Object.entries(cells)) { const p = X.parseRef(ref); (g[p.r] ||= [])[p.c] = v; }
  for (let r = 0; r < g.length; r += 1) if (!g[r]) g[r] = [];
  return g;
};
// The same formula typed down a column: rows(from, to, 'C', '=IF(B{r}>30,...)')
const rows = (from, to, colL, tpl) => Object.fromEntries(Array.from({ length: to - from + 1 }, (_, i) => [`${colL}${from + i}`, tpl.replaceAll('{r}', from + i)]));
const each = (from, to, colL, fn) => Object.fromEntries(Array.from({ length: to - from + 1 }, (_, i) => [`${colL}${from + i}`, fn(from + i)]));

// A small sales ledger used by many examples (A1:D7).
const SALES = [
  ['Date', 'Party', 'Ledger', 'Amount'],
  [D('2026-07-20'), 'Sita Traders', 'Sales', 125000],
  [D('2026-08-05'), 'Ram Suppliers', 'Sales', 84000],
  [D('2026-08-18'), 'Sita Traders', 'Service', 45000],
  [D('2026-09-02'), 'Hari Stores', 'Sales', 230000],
  [D('2026-09-15'), 'Ram Suppliers', 'Service', 18500],
  [D('2026-10-01'), 'Sita Traders', 'Sales', 96000],
];
const SF = { 'A2:A7': 'date', 'D2:D7': 'n0' };
const SW = { A: 96, B: 110, C: 70, D: 80 };
const sales = (g) => ({ date: g.r('A2:A7'), party: g.r('B2:B7'), ledger: g.r('C2:C7'), amt: g.r('D2:D7'), table: g.t('A2:D7') });

// A party master used by lookup examples (A1:C5).
const MASTER = [
  ['PAN', 'Name', 'City'],
  ['301234567', 'Sita Traders', 'Lalitpur'],
  ['302345678', 'Ram Suppliers', 'Kathmandu'],
  ['303456789', 'Hari Stores', 'Pokhara'],
  ['304567890', 'Gita Enterprises', 'Biratnagar'],
];
const MW = { A: 88, B: 120, C: 84 };

const LOAN = [['Loan amount', 2500000], ['Annual rate', 0.11], ['Years', 5], ['', '']];
const LF = { B1: 'n0', B2: 'pct' };

const E = {};

// ---------------- Maths ----------------
E.SUM = {
  t: 'Total sales for four months', s: 'Monthly sales are in B2:B5. The total goes in B6.',
  sheet: [['Month', 'Sales'], ['Shrawan', 450000], ['Bhadra', 520000], ['Ashwin', 610000], ['Kartik', 480000], ['Total', '']],
  input: ['B2', 'B3', 'B4', 'B5'], f: { B6: '=SUM(B2:B5)' }, fmt: { 'B2:B6': 'n0' }, bold: ['A6'],
  calc: (g) => ({ B6: X.SUM(g.r('B2:B5')) }),
  use: ['Totals of any column of figures', 'Same cell across sheets: =SUM(Shrawan:Asar!D20)', 'Running balance: =SUM(B$2:B2) copied down'],
  err: ['Total too low: some figures are text (left aligned). Convert them to numbers.', 'New rows below B5 are not included. Use an Excel Table or extend the range.'],
  tip: ['Select the cell under a column and press Alt = (Cmd Shift T on a Mac) for an instant SUM.'],
};
E.SUMIF = {
  t: 'Total of one ledger', s: 'Add only the amounts where the ledger in column C matches F2.',
  sheet: S(SALES, { F1: 'Ledger', F2: 'Sales', G1: 'Total' }), input: ['F2'], widths: SW,
  f: { G2: '=SUMIF(C2:C7,F2,D2:D7)' }, fmt: { ...SF, G2: 'n0' },
  calc: (g) => { const s = sales(g); return { G2: X.SUMIF(s.ledger, g.v('F2'), s.amt) }; },
  use: ['Expense total of one ledger', 'Sales of one party', 'Amounts above a limit: =SUMIF(D2:D7,">100000")'],
  err: ['Result 0: the text in F2 has an extra space or a different spelling from the data.'],
  tip: ['Type Service in F2 to see 63,500. Wildcards work: "Sit*".'],
};
E.SUMIFS = {
  t: 'Party total from a date onwards', s: 'Add the amounts for the party in F2 dated on or after G2. Two conditions, both must be true.',
  sheet: S(SALES, { F1: 'Party', F2: 'Sita Traders', G1: 'From', G2: D('2026-08-01'), H1: 'Total' }), input: ['F2', 'G2'], widths: { ...SW, F: 104, G: 96 },
  f: { H2: '=SUMIFS(D2:D7,B2:B7,F2,A2:A7,">="&G2)' }, fmt: { ...SF, G2: 'date', H2: 'n0' },
  calc: (g) => { const s = sales(g); return { H2: X.SUMIFS(s.amt, s.party, g.v('F2'), s.date, `>=${g.v('G2')}`) }; },
  use: ['TDS of one nature for a month', 'Sales of a party between two dates (add a second date pair with "<=")', 'Monthly figures for a VAT return'],
  err: ['#VALUE!: the sum range and the criteria ranges are of different sizes.', 'Date criteria typed inside the quotes, like ">=1/8/2026", can be misread. Keep the date in a cell and join it with &.'],
  tip: ['The sum range comes first in SUMIFS but last in SUMIF. Use SUMIFS everywhere and you never mix them up.'],
};
E.SUMPRODUCT = {
  t: 'Value of stock from quantity and rate', s: 'Multiply each quantity by its rate and add the results, in one formula.',
  sheet: [['Item', 'Qty', 'Rate'], ['Pens', 120, 25], ['Files', 40, 85], ['Paper ream', 15, 650], ['', '', ''], ['Stock value', '', '']],
  input: ['B2', 'B3', 'B4', 'C2', 'C3', 'C4'], f: { B6: '=SUMPRODUCT(B2:B4,C2:C4)' }, fmt: { 'C2:C4': 'n0', B6: 'n0' }, bold: ['A6'],
  calc: (g) => ({ B6: X.SUMPRODUCT(g.r('B2:B4'), g.r('C2:C4')) }),
  use: ['Stock valuation', 'Weighted average rate: =SUMPRODUCT(B2:B4,C2:C4)/SUM(B2:B4)', 'Conditional totals in older Excel: =SUMPRODUCT((C2:C99="Sales")*D2:D99)'],
  err: ['#VALUE!: the arrays are of different sizes.'],
};
E.ROUND = {
  t: 'VAT out of a VAT inclusive amount', s: 'A bill of 11,350 includes 13% VAT. The VAT is 13/113 of the total, rounded to paisa.',
  sheet: [['Amount incl. VAT', 'VAT', 'Taxable'], [11350, '', ''], ['', '', ''], ['Rounded to hundreds', '', '']],
  input: ['A2'], f: { B2: '=ROUND(A2*13/113,2)', C2: '=A2-B2', B4: '=ROUND(A2,-2)' }, fmt: { A2: 'n2', B2: 'n2', C2: 'n2', B4: 'n0' }, widths: { A: 130 },
  calc: (g) => { const a = g.v('A2'); const v = X.ROUND(a * 13 / 113, 2); return { B2: v, C2: a - v, B4: X.ROUND(a, -2) }; },
  use: ['VAT and TDS amounts', 'Rounding to whole rupees before a return: =ROUND(x,0)', 'Rounding to hundreds or thousands with negative digits'],
  err: ['Rounding with a number format only: the value stays unrounded and totals differ by a rupee.'],
  tip: ['Excel rounds a half away from zero: 2.5 becomes 3 and minus 2.5 becomes minus 3.'],
};
E.ROUNDUP = {
  t: 'Pages needed for a list', s: '347 lines at 25 lines a page. A part page still needs a whole page.',
  sheet: [['Lines', 'Per page', 'Pages'], [347, 25, '']], input: ['A2', 'B2'], f: { C2: '=ROUNDUP(A2/B2,0)' },
  calc: (g) => ({ C2: X.ROUNDUP(g.v('A2') / g.v('B2'), 0) }),
  use: ['Months late where a part month counts as a full month', 'Boxes or trips needed', 'Rounding a fee up to the next 100: =ROUNDUP(x,-2)'],
};
E.ROUNDDOWN = {
  t: 'Ignore paisa in taxable income', s: 'Drop the fraction of a rupee rather than rounding it.',
  sheet: [['Income', 'Rounded down'], [1234567.89, '']], input: ['A2'], f: { B2: '=ROUNDDOWN(A2,0)' }, fmt: { A2: 'n2', B2: 'n0' },
  calc: (g) => ({ B2: X.ROUNDDOWN(g.v('A2'), 0) }),
  use: ['Where a rule says to ignore fractions', 'Completed units only'],
};
E.MROUND = {
  t: 'Price to the nearest 5', s: 'Round 1,237 to the nearest multiple of 5.',
  sheet: [['Price', 'Multiple', 'Rounded'], [1237, 5, '']], input: ['A2', 'B2'], f: { C2: '=MROUND(A2,B2)' },
  calc: (g) => ({ C2: X.MROUND(g.v('A2'), g.v('B2')) }), use: ['Cash rounding', 'Rounding times to 15 minutes'],
};
E.SUBTOTAL = {
  t: 'Grand total that skips section subtotals', s: 'B4 is a section subtotal. SUBTOTAL in B6 ignores other SUBTOTAL cells, so nothing is counted twice. It also skips rows hidden by a filter.',
  sheet: [['Expense', 'Amount'], ['Rent', 50000], ['Salary', 200000], ['Office subtotal', ''], ['Fuel', 30000], ['Grand total', '']],
  input: ['B2', 'B3', 'B5'], f: { B4: '=SUBTOTAL(9,B2:B3)', B6: '=SUBTOTAL(9,B2:B5)' }, fmt: { 'B2:B6': 'n0' }, bold: ['A4', 'A6'], widths: { A: 120 },
  calc: (g) => { const b4 = g.v('B2') + g.v('B3'); return { B4: b4, B6: g.v('B2') + g.v('B3') + g.v('B5') }; },
  use: ['Totals above a filtered list: =SUBTOTAL(109,D2:D500)', 'Schedules with section subtotals and a grand total'],
  err: ['Using SUM for the grand total here would give 5,30,000, counting the subtotal twice.'],
  tip: ['9 is SUM, 109 also ignores rows hidden by hand. 1 AVERAGE, 2 COUNT, 3 COUNTA, 4 MAX, 5 MIN.'],
};
E.MOD = {
  t: 'Days into weeks and days', s: '45 days late is how many weeks and days?',
  sheet: [['Days', 'Weeks', 'Days left'], [45, '', '']], input: ['A2'], f: { B2: '=INT(A2/7)', C2: '=MOD(A2,7)' },
  calc: (g) => ({ B2: Math.floor(g.v('A2') / 7), C2: ((g.v('A2') % 7) + 7) % 7 }),
  use: ['Every nth row for sampling: =MOD(ROW(),10)=0', 'Banding alternate rows', 'Hours over midnight: =MOD(end-start,1)'],
};
E.INT = E.MOD;
E.ABS = {
  t: 'Size of a reconciliation difference', s: 'Books and bank differ. ABS gives the size of the gap regardless of which side is higher.',
  sheet: [['Books', 'Bank', 'Difference', 'Within 1?'], [125000, 124500, '', '']], input: ['A2', 'B2'],
  f: { C2: '=ABS(A2-B2)', D2: '=ABS(A2-B2)<=1' }, fmt: { 'A2:C2': 'n0' },
  calc: (g) => { const d = Math.abs(g.v('A2') - g.v('B2')); return { C2: d, D2: d <= 1 }; },
  use: ['Tolerance checks in reconciliations', 'Comparing figures where the sign varies'],
};
E.MAX = {
  t: 'Tax payable never below zero', s: 'Tax liability less TDS already deducted. If TDS is higher, payable is zero, not negative.',
  sheet: [['Tax', 'TDS credit', 'Payable'], [85000, 92000, '']], input: ['A2', 'B2'], f: { C2: '=MAX(0,A2-B2)' }, fmt: { 'A2:C2': 'n0' },
  calc: (g) => ({ C2: Math.max(0, g.v('A2') - g.v('B2')) }),
  use: ['Largest value in a list: =MAX(D2:D500)', 'A floor of zero for payable or shortfall figures'],
};
E.MIN = {
  t: 'Cap a deduction at its limit', s: 'A contribution is allowed only up to a ceiling. MIN takes the smaller of the two.',
  sheet: [['Contribution', 'Ceiling', 'Allowed'], [420000, 300000, '']], input: ['A2', 'B2'], f: { C2: '=MIN(A2,B2)' }, fmt: { 'A2:C2': 'n0' },
  calc: (g) => ({ C2: Math.min(g.v('A2'), g.v('B2')) }),
  use: ['Limits on deductions and allowances', 'Earliest date in a list: =MIN(A2:A500)'],
  tip: ['The ceiling here is an example. Take current limits from the Rates screen of this app.'],
};

// ---------------- Logic ----------------
E.IF = {
  t: 'Mark overdue bills', s: 'Over 30 days outstanding is Overdue, otherwise Current. The same formula is copied down.',
  sheet: [['Party', 'Days', 'Status'], ['Sita Traders', 12, ''], ['Ram Suppliers', 45, ''], ['Hari Stores', 95, '']],
  input: ['B2', 'B3', 'B4'], widths: { A: 110 }, f: rows(2, 4, 'C', '=IF(B{r}>30,"Overdue","Current")'),
  calc: (g) => each(2, 4, 'C', (r) => (g.v(`B${r}`) > 30 ? 'Overdue' : 'Current')),
  use: ['Labels and flags', 'Choosing a rate: =IF(C2="Resident",1%,5%)*B2', 'Blank until data arrives: =IF(B2="","",B2*13%)'],
  err: ['Text results need quotes: "Overdue". Numbers and cell references do not.', 'Comparing with text that has a trailing space never matches.'],
};
E.IFS = {
  t: 'Ageing band from days', s: 'IFS checks each test in order and returns the value for the first one that is TRUE. TRUE at the end catches everything else.',
  sheet: [['Bill', 'Days', 'Band'], ['B-101', 12, ''], ['B-102', 45, ''], ['B-103', 75, ''], ['B-104', 140, '']],
  input: ['B2', 'B3', 'B4', 'B5'], f: rows(2, 5, 'C', '=IFS(B{r}<=30,"0 to 30",B{r}<=60,"31 to 60",B{r}<=90,"61 to 90",TRUE,"Over 90")'),
  calc: (g) => each(2, 5, 'C', (r) => { const d = g.v(`B${r}`); return d <= 30 ? '0 to 30' : d <= 60 ? '31 to 60' : d <= 90 ? '61 to 90' : 'Over 90'; }),
  use: ['Ageing, grading and size bands', 'Any choice with more than two outcomes'],
  err: ['#N/A when no test is TRUE: add TRUE,"Other" as the last pair.', 'Order matters: put the smallest limit first.'],
};
E.AND = {
  t: 'Follow up large unpaid bills', s: 'Both conditions must hold: amount at least 5 lakh AND status Unpaid.',
  sheet: [['Bill', 'Amount', 'Status', 'Action'], ['B-201', 650000, 'Unpaid', ''], ['B-202', 650000, 'Paid', ''], ['B-203', 120000, 'Unpaid', '']],
  input: ['B2', 'B3', 'B4', 'C2', 'C3', 'C4'], fmt: { 'B2:B4': 'n0' }, f: rows(2, 4, 'D', '=IF(AND(B{r}>=500000,C{r}="Unpaid"),"Follow up","")'),
  calc: (g) => each(2, 4, 'D', (r) => (g.v(`B${r}`) >= 500000 && g.v(`C${r}`) === 'Unpaid' ? 'Follow up' : '')),
  use: ['Thresholds that apply only together', 'Date windows: AND(A2>=start,A2<=end)'],
};
E.OR = {
  t: 'Does TDS apply to this ledger?', s: 'Either ledger is enough: OR returns TRUE if any test is TRUE.',
  sheet: [['Voucher', 'Ledger', 'Check'], ['V-11', 'Rent', ''], ['V-12', 'Stationery', ''], ['V-13', 'Commission', '']],
  input: ['B2', 'B3', 'B4'], f: rows(2, 4, 'C', '=IF(OR(B{r}="Rent",B{r}="Commission"),"TDS applies","Check")'),
  calc: (g) => each(2, 4, 'C', (r) => (['rent', 'commission'].includes(String(g.v(`B${r}`)).toLowerCase()) ? 'TDS applies' : 'Check')),
  use: ['Any of several codes', 'Flag a row if any field is blank: OR(A2="",B2="")'],
};
E.IFERROR = {
  t: 'Average rate when units may be zero', s: 'Dividing by zero gives #DIV/0!. IFERROR shows 0 instead.',
  sheet: [['Sales', 'Units', 'Rate'], [90000, 300, ''], [45000, 0, '']], input: ['A2', 'B2', 'A3', 'B3'], fmt: { 'A2:A3': 'n0' },
  f: rows(2, 3, 'C', '=IFERROR(A{r}/B{r},0)'), calc: (g) => each(2, 3, 'C', (r) => (g.v(`B${r}`) === 0 ? 0 : g.v(`A${r}`) / g.v(`B${r}`))),
  use: ['Presentation cells where an error would confuse a reader'],
  err: ['IFERROR also hides real mistakes, such as a broken reference. Around lookups prefer IFNA.'],
};
E.IFNA = {
  t: 'Lookup with a friendly message', s: 'If the PAN is not in the master, show a message instead of #N/A. Other errors still show.',
  sheet: S(MASTER, { E1: 'PAN to find', E2: '309999999', F1: 'Name' }), input: ['E2'], widths: { ...MW, E: 92, F: 120 },
  f: { F2: '=IFNA(VLOOKUP(E2,A2:C5,2,FALSE),"Not in master")' },
  calc: (g) => { const v = X.VLOOKUP(String(g.v('E2')), g.t('A2:C5'), 2); return { F2: v === '#N/A' ? 'Not in master' : v }; },
  use: ['Every VLOOKUP, INDEX MATCH or MATCH where a missing item is expected'],
  tip: ['Type 302345678 in E2 to see a match.'],
};
E.SWITCH = {
  t: 'Month number to BS month name', s: 'SWITCH compares one value with a list of options.',
  sheet: [['Month no.', 'Month'], [4, '']], input: ['A2'],
  f: { B2: '=SWITCH(A2,1,"Shrawan",2,"Bhadra",3,"Ashwin",4,"Kartik",5,"Mangsir",6,"Poush","Later")' },
  calc: (g) => ({ B2: ['Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush'][g.v('A2') - 1] || 'Later' }),
  use: ['Codes to names', 'Scenario labels'],
};
E.LET = {
  t: 'Net of VAT with named steps', s: 'LET names the VAT once and reuses it, so the formula reads like a working.',
  sheet: [['Gross', 'Net of VAT'], [11350, '']], input: ['A2'], fmt: { A2: 'n2', B2: 'n2' },
  f: { B2: '=LET(vat,ROUND(A2*13/113,2),A2-vat)' },
  calc: (g) => { const a = g.v('A2'); return { B2: a - X.ROUND(a * 13 / 113, 2) }; },
  use: ['Long formulas that repeat a part', 'Faster sheets: the named part is calculated once'],
  err: ['A name cannot look like a cell address (VAT1) or a function name.'],
};

// ---------------- Lookup ----------------
const lookupBase = (cells) => S(MASTER, cells);
E.VLOOKUP = {
  t: 'Find a party name from its PAN', s: 'VLOOKUP looks down the first column of A2:C5 for the PAN in E2 and returns column 2 of the table.',
  sheet: lookupBase({ E1: 'PAN to find', E2: '303456789', F1: 'Name', G1: 'City' }), input: ['E2'], widths: { ...MW, E: 92, F: 110 },
  f: { F2: '=VLOOKUP(E2,A2:C5,2,FALSE)', G2: '=VLOOKUP(E2,A2:C5,3,FALSE)' },
  calc: (g) => { const t = g.t('A2:C5'); const k = String(g.v('E2')); return { F2: X.VLOOKUP(k, t, 2), G2: X.VLOOKUP(k, t, 3) }; },
  use: ['Rates, names and codes from a master list'],
  err: ['Leaving out FALSE: approximate match on unsorted data returns a wrong answer with no error.', '#N/A: value not there, extra spaces, or number versus text.', '#REF!: column number larger than the table.'],
  tip: ['VLOOKUP cannot look left. To find a PAN from a name, use XLOOKUP or INDEX MATCH.'],
};
E.XLOOKUP = {
  t: 'Find a PAN from the party name (looking left)', s: 'XLOOKUP searches the Name column and returns from the PAN column, which is to its left. VLOOKUP cannot do that.',
  sheet: lookupBase({ E1: 'Name to find', E2: 'Hari Stores', F1: 'PAN' }), input: ['E2'], widths: { ...MW, E: 110, F: 92 },
  f: { F2: '=XLOOKUP(E2,B2:B5,A2:A5,"Not found")' },
  calc: (g) => ({ F2: X.XLOOKUP(g.v('E2'), g.r('B2:B5'), g.r('A2:A5'), 'Not found') }),
  use: ['Any lookup in Excel 2021, 2024 or Microsoft 365', 'Latest rate for an item: search from the bottom with search_mode -1', 'Slabs: match_mode -1 for the next smaller value'],
  err: ['#VALUE!: lookup and return ranges of different lengths.', '#NAME?: the file was opened in Excel 2019 or older.'],
};
E.INDEX = {
  t: 'Value at a row and column', s: 'INDEX returns the cell at row E2 and column F2 of the table A2:C5.',
  sheet: lookupBase({ E1: 'Row', F1: 'Column', G1: 'Result', E2: 3, F2: 2 }), input: ['E2', 'F2'], widths: MW,
  f: { G2: '=INDEX(A2:C5,E2,F2)' },
  calc: (g) => { const t = g.t('A2:C5'); const r = g.v('E2'); const c = g.v('F2'); return { G2: t[r - 1]?.[c - 1] ?? '#REF!' }; },
  use: ['With MATCH for lookups in any Excel version', 'The last value: =INDEX(B:B,COUNTA(B:B))'],
};
E.MATCH = {
  t: 'Position of a name in a list', s: 'MATCH with 0 gives the position of an exact match.',
  sheet: lookupBase({ E1: 'Find', E2: 'Ram Suppliers', F1: 'Position' }), input: ['E2'], widths: { ...MW, E: 110 },
  f: { F2: '=MATCH(E2,B2:B5,0)' }, calc: (g) => ({ F2: X.MATCH(g.v('E2'), g.r('B2:B5'), 0) }),
  use: ['Feeding INDEX', 'Checking whether an item is in a list: =ISNUMBER(MATCH(A2,List,0))'],
  err: ['Leaving out the 0 means approximate match on sorted data.'],
};
E.XMATCH = {
  t: 'Last payment to a party', s: 'XMATCH with search mode -1 searches from the bottom, giving the last occurrence.',
  sheet: [['Party', 'Paid'], ['Sita Traders', 50000], ['Ram Suppliers', 20000], ['Sita Traders', 35000], ['Hari Stores', 80000], ['Sita Traders', 15000], ['', ''], ['Party', 'Last row'], ['Sita Traders', '']],
  input: ['A9'], bold: ['A8', 'B8'], fmt: { 'B2:B6': 'n0' }, widths: { A: 110 },
  f: { B9: '=XMATCH(A9,A2:A6,0,-1)' }, calc: (g) => ({ B9: X.XMATCH(g.v('A9'), g.r('A2:A6'), 0, -1) }),
  use: ['Latest entry for an item', 'Exact match by default, unlike MATCH'],
};
E.HLOOKUP = {
  t: 'Sales for a month from a row of months', s: 'HLOOKUP looks across the top row for the month and returns the value from row 2.',
  sheet: [['Shrawan', 'Bhadra', 'Ashwin', 'Kartik'], [450000, 520000, 610000, 480000], ['', '', '', ''], ['Month', 'Ashwin', 'Sales', '']],
  input: ['B4'], bold: ['A4', 'C4'], fmt: { 'A2:D2': 'n0', D4: 'n0' },
  f: { D4: '=HLOOKUP(B4,A1:D2,2,FALSE)' }, calc: (g) => ({ D4: X.VLOOKUP(g.v('B4'), [g.r('A1:D1'), g.r('A2:D2')][0].map((h, i) => [h, g.r('A2:D2')[i]]), 2) }),
  use: ['Tables laid out across rather than down. XLOOKUP does both directions.'],
};
E.CHOOSE = {
  t: 'Scenario switch', s: 'Type 1, 2 or 3 in B1 to pick the growth rate for the low, base or high case.',
  sheet: [['Scenario', 2], ['Growth', '']], input: ['B1'], f: { B2: '=CHOOSE(B1,5%,10%,15%)' }, fmt: { B2: 'pct' }, bold: ['A2'],
  calc: (g) => ({ B2: [0.05, 0.1, 0.15][g.v('B1') - 1] ?? '#VALUE!' }),
  use: ['Scenario models a reader can follow', 'Weekday names from WEEKDAY numbers'],
};
E.FILTER = {
  t: 'Every entry for one party', s: 'FILTER returns all rows where the party matches F2. The result spills down and updates as the data changes.',
  sheet: S(SALES, { F1: 'Party', F2: 'Sita Traders', F3: 'Result' }), input: ['F2'], bold: ['F3'], widths: { ...SW, F: 96, G: 110, H: 70, I: 80 },
  f: { F4: '=FILTER(A2:D7,B2:B7=F2,"None")' }, fmt: { ...SF, 'F4:F9': 'date', 'I4:I9': 'n0' },
  calc: (g) => { const s = sales(g); const r = s.table.filter((row) => String(row[1]).toLowerCase() === String(g.v('F2')).toLowerCase()); return { F4: r.length ? r : 'None' }; },
  use: ['Party statements', 'Exception lists: unpaid, over a limit, missing PAN', 'AND: (cond1)*(cond2); OR: (cond1)+(cond2)'],
  err: ['#SPILL!: cells below or to the right are not empty.', '#CALC!: nothing matched and there is no third argument.'],
};
E.SORT = {
  t: 'Ledger sorted by amount, largest first', s: 'SORT returns a sorted copy. Column 4 (Amount), order -1 (descending).',
  sheet: S(SALES, {}), widths: { ...SW, F: 96, G: 110, H: 70, I: 80 }, input: ['D2', 'D3', 'D4', 'D5', 'D6', 'D7'],
  f: { F2: '=SORT(A2:D7,4,-1)' }, fmt: { ...SF, 'F2:F7': 'date', 'I2:I7': 'n0' },
  calc: (g) => ({ F2: sales(g).table.slice().sort((a, b) => b[3] - a[3]) }),
  use: ['Top items without touching the data', 'Sorted drop down sources: =SORT(UNIQUE(B2:B500))'],
};
E.SORTBY = {
  t: 'Party names in order of amount', s: 'SORTBY sorts one range by another range. The amounts are not shown in the result.',
  sheet: S(SALES, {}), widths: SW, input: ['D2', 'D3', 'D4', 'D5', 'D6', 'D7'], f: { F2: '=SORTBY(B2:B7,D2:D7,-1)' }, fmt: SF,
  calc: (g) => { const s = sales(g); return { F2: s.party.map((p, i) => [p, s.amt[i]]).sort((a, b) => b[1] - a[1]).map((x) => x[0]) }; },
  use: ['Sorting by a column you do not want to show', 'Several sort keys: =SORTBY(A2:D99,C2:C99,1,D2:D99,-1)'],
};
E.UNIQUE = {
  t: 'Each party once', s: 'UNIQUE lists the distinct values in the order they first appear.',
  sheet: S(SALES, {}), widths: SW, f: { F2: '=UNIQUE(B2:B7)' }, fmt: SF, input: ['B2', 'B3', 'B4', 'B5', 'B6', 'B7'],
  calc: (g) => ({ F2: X.UNIQUE(g.r('B2:B7')) }),
  use: ['Lists for drop downs and summaries', 'Count of distinct parties: =COUNTA(UNIQUE(B2:B7))'],
};
E.TAKE = {
  t: 'Top three sales', s: 'Sort by amount, then TAKE the first three rows.',
  sheet: S(SALES, {}), widths: { ...SW, F: 110, G: 70, H: 80 }, input: ['D2', 'D3', 'D4', 'D5', 'D6', 'D7'],
  f: { F2: '=TAKE(SORT(B2:D7,3,-1),3)' }, fmt: { ...SF, 'H2:H4': 'n0' },
  calc: (g) => ({ F2: g.t('B2:D7').sort((a, b) => b[2] - a[2]).slice(0, 3) }),
  use: ['Top or bottom n lists', 'Last n rows: =TAKE(range,-5)'],
};
E.VSTACK = {
  t: 'Stack two monthly lists into one', s: 'VSTACK puts the Bhadra rows under the Shrawan rows.',
  sheet: [['Shrawan', '', '', 'Bhadra', ''], ['Rent', 50000, '', 'Rent', 50000], ['Fuel', 12000, '', 'Repairs', 8000]],
  input: ['B2', 'B3', 'E2', 'E3'], fmt: { 'B2:B3': 'n0', 'E2:E3': 'n0', 'H2:H5': 'n0' },
  f: { G2: '=VSTACK(A2:B3,D2:E3)' }, calc: (g) => ({ G2: [...g.t('A2:B3'), ...g.t('D2:E3')] }),
  use: ['Combining monthly sheets in one formula', 'Adding a header row: =VSTACK({"Party","Total"},data)'],
};
E.CHOOSECOLS = {
  t: 'Only party and amount', s: 'CHOOSECOLS keeps columns 2 and 4 of the table, in that order.',
  sheet: S(SALES, {}), widths: { ...SW, F: 110, G: 80 }, f: { F2: '=CHOOSECOLS(A2:D7,2,4)' }, fmt: { ...SF, 'G2:G7': 'n0' },
  calc: (g) => ({ F2: g.t('A2:D7').map((r) => [r[1], r[3]]) }), use: ['Reports with chosen columns', 'Reordering columns'],
};
E.GROUPBY = {
  t: 'Total by party in one formula', s: 'GROUPBY groups the parties, adds their amounts, sorts the groups and adds a Total row.',
  sheet: S(SALES, {}), widths: { ...SW, F: 110, G: 80 }, input: ['D2', 'D3', 'D4', 'D5', 'D6', 'D7'],
  f: { F2: '=GROUPBY(B2:B7,D2:D7,SUM)' }, fmt: { ...SF, 'G2:G6': 'n0' },
  calc: (g) => {
    const s = sales(g); const names = X.UNIQUE(s.party).sort(X.cmp);
    const out = names.map((n) => [n, X.SUMIFS(s.amt, s.party, n)]);
    return { F2: [...out, ['Total', X.SUM(s.amt)]] };
  },
  use: ['Pivot style summaries that need no Refresh (Microsoft 365)'],
};
E.SEQUENCE = {
  t: 'Numbers 1 to 6 and month starts', s: 'SEQUENCE spills a list of numbers. Combined with EDATE it gives the first day of each month from July 2026 (AD months; Nepali month starts need the date converter).',
  sheet: [['No.', 'Month start'], ['', '']], fmt: { 'B2:B7': 'date' },
  f: { A2: '=SEQUENCE(6)', B2: '=EDATE(DATE(2026,7,1),SEQUENCE(6)-1)' },
  calc: () => ({ A2: [1, 2, 3, 4, 5, 6], B2: [0, 1, 2, 3, 4, 5].map((k) => X.EDATE(D('2026-07-01'), k)) }),
  use: ['Serial numbers', 'Loan schedule month numbers', 'Calendars and date lists'],
};

// ---------------- Text ----------------
E.LEFT = {
  t: 'Branch code and account number', s: 'LEFT takes characters from the start, RIGHT from the end, MID from the middle.',
  sheet: [['Account', 'Branch', 'Last 4', 'Middle'], ['KTM-0045-7781', '', '', '']], input: ['A2'], widths: { A: 120 },
  f: { B2: '=LEFT(A2,3)', C2: '=RIGHT(A2,4)', D2: '=MID(A2,5,4)' },
  calc: (g) => { const a = String(g.v('A2')); return { B2: a.slice(0, 3), C2: a.slice(-4), D2: a.substr(4, 4) }; },
  use: ['Splitting codes', 'Year from a text date: =LEFT(A2,4)'],
  err: ['The result is text. Wrap in VALUE before adding it up.'],
};
E.RIGHT = E.LEFT; E.MID = E.LEFT;
E.LEN = {
  t: 'Is the PAN nine digits?', s: 'LEN counts characters. A valid PAN has nine.',
  sheet: [['PAN', 'Length', 'Valid?'], ['301234567', '', ''], ['30123456', '', '']], input: ['A2', 'A3'],
  f: { ...rows(2, 3, 'B', '=LEN(A{r})'), ...rows(2, 3, 'C', '=LEN(A{r})=9') },
  calc: (g) => ({ ...each(2, 3, 'B', (r) => String(g.v(`A${r}`)).length), ...each(2, 3, 'C', (r) => String(g.v(`A${r}`)).length === 9) }),
  use: ['Checking PAN, phone and account numbers', 'Finding hidden spaces: LEN shows more than you see'],
};
E.TRIM = {
  t: 'Clean extra spaces from an export', s: 'TRIM removes spaces at the ends and leaves single spaces between words.',
  sheet: [['Raw', 'Clean', 'Length before', 'After'], ['   Ram    Traders  ', '', '', '']], widths: { A: 140 },
  f: { B2: '=TRIM(A2)', C2: '=LEN(A2)', D2: '=LEN(TRIM(A2))' },
  calc: (g) => ({ B2: X.TRIM(g.v('A2')), C2: String(g.v('A2')).length, D2: X.TRIM(g.v('A2')).length }),
  use: ['Every imported text column before lookups'], err: ['TRIM does not remove the non breaking space from web copies. Use SUBSTITUTE(A2,CHAR(160)," ") first.'],
};
E.PROPER = {
  t: 'Names in proper case', s: 'PROPER capitalises the first letter of each word.',
  sheet: [['Raw', 'Proper', 'Upper'], ['SITA SHRESTHA', '', '']], input: ['A2'], widths: { A: 120, B: 120, C: 120 },
  f: { B2: '=PROPER(A2)', C2: '=UPPER(A2)' }, calc: (g) => ({ B2: X.PROPER(g.v('A2')), C2: String(g.v('A2')).toUpperCase() }),
  use: ['Tidy party and employee names'],
};
E.UPPER = E.PROPER;
E.SUBSTITUTE = {
  t: 'Amount written with commas into a number', s: 'The export holds "1,25,000" as text. Remove the commas, then VALUE makes it a number.',
  sheet: [['Raw text', 'Number'], ['1,25,000', '']], fmt: { B2: 'n0' },
  f: { B2: '=VALUE(SUBSTITUTE(A2,",",""))' }, calc: (g) => ({ B2: Number(String(g.v('A2')).replace(/,/g, '')) }),
  use: ['Removing commas, currency words or codes', 'Replacing one word with another in narrations'],
};
E.VALUE = E.SUBSTITUTE;
E.TEXT = {
  t: 'A date and an amount inside a sentence', s: 'TEXT formats a number or date as text so it reads well when joined.',
  sheet: [['Date', 'Amount', 'Narration'], [D('2026-12-10'), 125000, '']], input: ['A2', 'B2'], fmt: { A2: 'date', B2: 'n0' }, widths: { C: 260 },
  f: { C2: '="Received NPR "&TEXT(B2,"#,##0")&" on "&TEXT(A2,"d mmm yyyy")' },
  calc: (g) => ({ C2: `Received NPR ${X.TEXT(g.v('B2'), '#,##0')} on ${X.TEXT(g.v('A2'), 'd mmm yyyy')}` }),
  use: ['Narrations, messages and titles', 'Month keys: =TEXT(A2,"yyyy-mm")'], err: ['The result is text and cannot be added up.'],
};
E.TEXTJOIN = {
  t: 'List of parties in one cell', s: 'TEXTJOIN joins with a separator. TRUE skips the blank cell.',
  sheet: [['Party'], ['Sita Traders'], [''], ['Ram Suppliers'], ['Hari Stores'], [''], ['Joined']], widths: { A: 300 }, bold: ['A7'],
  f: { A8: '=TEXTJOIN(", ",TRUE,A2:A5)' }, input: ['A2', 'A3', 'A4', 'A5'],
  calc: (g) => ({ A8: g.r('A2:A5').filter((x) => x !== '').join(', ') }),
  use: ['Email lists, bill numbers in one cell, summaries'],
};
E.TEXTBEFORE = {
  t: 'First and last name', s: 'TEXTBEFORE takes text before a delimiter. TEXTAFTER with -1 takes text after the last one.',
  sheet: [['Full name', 'First', 'Last'], ['Ram Bahadur Thapa', '', '']], input: ['A2'], widths: { A: 140 },
  f: { B2: '=TEXTBEFORE(A2," ")', C2: '=TEXTAFTER(A2," ",-1)' },
  calc: (g) => ({ B2: X.TEXTBEFORE(g.v('A2'), ' '), C2: X.TEXTAFTER(g.v('A2'), ' ', -1) }),
  use: ['Splitting names, emails, "Name (PAN)" fields'],
};
E.TEXTAFTER = E.TEXTBEFORE;
E.TEXTSPLIT = {
  t: 'Split a comma list into cells', s: 'TEXTSPLIT spreads the parts across the row.',
  sheet: [['Text'], ['Kathmandu,Lalitpur,Bhaktapur']], input: ['A2'], widths: { A: 200 },
  f: { B2: '=TEXTSPLIT(A2,",")' }, calc: (g) => ({ B2: [String(g.v('A2')).split(',')] }),
  use: ['Breaking imported combined fields'],
};
E.SEARCH = {
  t: 'Does the narration mention rent?', s: 'SEARCH finds text in any case and returns its position, or #VALUE! when it is missing. ISNUMBER turns that into TRUE or FALSE.',
  sheet: [['Narration', 'Position', 'Rent?'], ['Office RENT for Mangsir', '', '']], input: ['A2'], widths: { A: 180 },
  f: { B2: '=SEARCH("rent",A2)', C2: '=ISNUMBER(SEARCH("rent",A2))' },
  calc: (g) => { const i = String(g.v('A2')).toLowerCase().indexOf('rent'); return { B2: i < 0 ? '#VALUE!' : i + 1, C2: i >= 0 }; },
  use: ['Classifying bank narrations', 'Filtering rows that contain a word'], err: ['FIND is the case sensitive version and would not find "RENT" when you search "rent".'],
};
E.FIND = E.SEARCH;

// ---------------- Dates ----------------
E.DATE = {
  t: 'Build a date from year, month and day', s: 'DATE puts the parts together. Month 13 rolls into the next year.',
  sheet: [['Year', 'Month', 'Day', 'Date'], [2026, 7, 16, '']], input: ['A2', 'B2', 'C2'], fmt: { D2: 'date' }, widths: { D: 100 },
  f: { D2: '=DATE(A2,B2,C2)' }, calc: (g) => ({ D2: X.fromYmd(g.v('A2'), g.v('B2'), g.v('C2')) }),
  use: ['Dates from separate columns', 'First of a month: =DATE(YEAR(A2),MONTH(A2),1)'],
};
E.YEAR = {
  t: 'Parts of a date', s: 'YEAR, MONTH and DAY pull the parts out of a real date.',
  sheet: [['Date', 'Year', 'Month', 'Day'], [D('2026-12-10'), '', '', '']], input: ['A2'], fmt: { A2: 'date' }, widths: { A: 100 },
  f: { B2: '=YEAR(A2)', C2: '=MONTH(A2)', D2: '=DAY(A2)' },
  calc: (g) => { const [y, m, d] = X.ymd(g.v('A2')); return { B2: y, C2: m, D2: d }; }, use: ['Grouping by month or year in formulas'],
};
E.MONTH = E.YEAR; E.DAY = E.YEAR;
E.EDATE = {
  t: 'Due date three months after the bill', s: 'EDATE moves by whole months and keeps the day where it can.',
  sheet: [['Bill date', 'Months', 'Due'], [D('2026-11-30'), 3, '']], input: ['A2', 'B2'], fmt: { A2: 'date', C2: 'date' }, widths: { A: 100, C: 100 },
  f: { C2: '=EDATE(A2,B2)' }, calc: (g) => ({ C2: X.EDATE(g.v('A2'), g.v('B2')) }),
  use: ['Credit periods, renewal and maturity dates'], tip: ['30 Nov plus 3 months is 28 Feb: EDATE stops at the month end.'],
};
E.EOMONTH = {
  t: 'Month end and month start', s: 'EOMONTH with 0 gives the end of the same month; with -1 the end of last month, plus 1 for the first of this month.',
  sheet: [['Date', 'Month end', 'Month start'], [D('2026-12-10'), '', '']], input: ['A2'], fmt: { 'A2:C2': 'date' }, widths: { A: 100, B: 100, C: 100 },
  f: { B2: '=EOMONTH(A2,0)', C2: '=EOMONTH(A2,-1)+1' }, calc: (g) => ({ B2: X.EOMONTH(g.v('A2'), 0), C2: X.EOMONTH(g.v('A2'), -1) + 1 }),
  use: ['Month bounds for SUMIFS', 'Monthly due dates'],
};
E.DATEDIF = {
  t: 'Service period in years and months', s: 'DATEDIF counts complete years (Y) and remaining months (YM). It is not in the function list but works.',
  sheet: [['Joined', 'As at', 'Years', 'Months'], [D('2019-03-15'), D('2026-12-10'), '', '']], input: ['A2', 'B2'], fmt: { A2: 'date', B2: 'date' }, widths: { A: 100, B: 100 },
  f: { C2: '=DATEDIF(A2,B2,"Y")', D2: '=DATEDIF(A2,B2,"YM")' }, calc: (g) => ({ C2: X.DATEDIF(g.v('A2'), g.v('B2'), 'Y'), D2: X.DATEDIF(g.v('A2'), g.v('B2'), 'YM') }),
  use: ['Gratuity and leave service periods', 'Age'], err: ['#NUM!: the start date is after the end date.'],
};
E['NETWORKDAYS.INTL'] = {
  t: 'Working days with Saturday off', s: 'Weekend code 17 means only Saturday is off, as in most Nepali offices.',
  sheet: [['Start', 'End', 'Sat only', 'Sat and Sun'], [D('2026-12-01'), D('2026-12-31'), '', '']], input: ['A2', 'B2'], fmt: { A2: 'date', B2: 'date' }, widths: { A: 100, B: 100 },
  f: { C2: '=NETWORKDAYS.INTL(A2,B2,17)', D2: '=NETWORKDAYS.INTL(A2,B2,1)' },
  calc: (g) => ({ C2: X.NETWORKDAYS_INTL(g.v('A2'), g.v('B2'), 17), D2: X.NETWORKDAYS_INTL(g.v('A2'), g.v('B2'), 1) }),
  use: ['Working days for a deadline or a payroll', 'Add a Holidays range as the fourth argument'],
};
E['WORKDAY.INTL'] = {
  t: 'Date 15 working days later', s: 'Counting forward, skipping Saturdays.',
  sheet: [['Start', 'Working days', 'Date'], [D('2026-12-10'), 15, '']], input: ['A2', 'B2'], fmt: { A2: 'date', C2: 'date' }, widths: { A: 100, C: 100 },
  f: { C2: '=WORKDAY.INTL(A2,B2,17)' }, calc: (g) => ({ C2: X.WORKDAY_INTL(g.v('A2'), g.v('B2'), 17) }),
  use: ['Reply deadlines in working days'],
};
E.WEEKDAY = {
  t: 'Is it a Saturday?', s: 'WEEKDAY gives 1 for Sunday to 7 for Saturday. TEXT gives the name.',
  sheet: [['Date', 'Number', 'Name', 'Saturday?'], [D('2026-12-12'), '', '', '']], input: ['A2'], fmt: { A2: 'date' }, widths: { A: 100, C: 90 },
  f: { B2: '=WEEKDAY(A2)', C2: '=TEXT(A2,"dddd")', D2: '=WEEKDAY(A2)=7' },
  calc: (g) => ({ B2: X.WEEKDAY(g.v('A2')), C2: X.dayName(g.v('A2')), D2: X.WEEKDAY(g.v('A2')) === 7 }),
  use: ['Testing for entries posted on holidays'],
};
E.YEARFRAC = {
  t: 'Interest for part of a year', s: 'YEARFRAC with basis 3 uses actual days over 365.',
  sheet: [['From', 'To', 'Fraction', 'Interest at 10% on 5 lakh'], [D('2026-07-17'), D('2026-12-10'), '', '']], input: ['A2', 'B2'], fmt: { A2: 'date', B2: 'date', D2: 'n2' }, widths: { A: 100, B: 100, D: 180 },
  f: { C2: '=YEARFRAC(A2,B2,3)', D2: '=500000*10%*C2' }, calc: (g) => { const y = X.YEARFRAC3(g.v('A2'), g.v('B2')); return { C2: X.ROUND(y, 6), D2: 500000 * 0.1 * y }; },
  use: ['Accrued interest, pro rata fees'],
};
E.TODAY = {
  t: 'Days outstanding as of today', s: 'TODAY changes every day, so this ageing stays current. Here it shows today on your device.',
  sheet: [['Bill date', 'Today', 'Days'], [D('2026-09-01'), '', '']], input: ['A2'], fmt: { A2: 'date', B2: 'date' }, widths: { A: 100, B: 100 },
  f: { B2: '=TODAY()', C2: '=B2-A2' },
  calc: (g) => { const n = new Date(); const t = X.fromYmd(n.getFullYear(), n.getMonth() + 1, n.getDate()); return { B2: t, C2: t - g.v('A2') }; },
  use: ['Live ageing and due date flags'], tip: ['Ctrl ; enters today as a fixed date that will not change.'],
};

// ---------------- Finance ----------------
E.PMT = {
  t: 'EMI of a loan', s: '25 lakh at 11% a year for 5 years, paid monthly. Rate per month is B2/12 and the number of months B3*12.',
  sheet: S(LOAN, { A5: 'Monthly EMI' }), input: ['B1', 'B2', 'B3'], fmt: { ...LF, B5: 'n2' }, widths: { A: 110 }, bold: ['A5'],
  f: { B5: '=PMT(B2/12,B3*12,-B1)' }, calc: (g) => ({ B5: X.PMT(g.v('B2') / 12, g.v('B3') * 12, -g.v('B1')) }), head: false,
  use: ['EMI for any loan', 'Lease rentals', 'Saving needed each month: =PMT(rate/12,months,0,-target)'],
  err: ['An absurd EMI: the annual rate was used with monthly periods. Divide the rate by 12.', 'Negative answer: put a minus before the loan amount, as here.'],
};
E.IPMT = {
  t: 'Interest and principal in a given month', s: 'Month number in B5. IPMT gives the interest part, PPMT the principal part. Together they make the EMI.',
  sheet: S(LOAN, { A5: 'Month no.', B5: 1, A6: 'Interest', A7: 'Principal', A8: 'EMI' }), input: ['B1', 'B2', 'B3', 'B5'], head: false,
  fmt: { ...LF, 'B6:B8': 'n2' }, widths: { A: 100 }, f: { B6: '=IPMT(B2/12,B5,B3*12,-B1)', B7: '=PPMT(B2/12,B5,B3*12,-B1)', B8: '=B6+B7' },
  calc: (g) => { const r = g.v('B2') / 12; const n = g.v('B3') * 12; const pv = -g.v('B1'); const i = X.IPMT(r, g.v('B5'), n, pv); const p = X.PPMT(r, g.v('B5'), n, pv); return { B6: i, B7: p, B8: i + p }; },
  use: ['Loan schedules', 'Splitting EMI into interest expense and loan repayment'],
};
E.PPMT = E.IPMT;
E.CUMIPMT = {
  t: 'Interest paid in the first year', s: 'CUMIPMT adds the interest for months 1 to 12. It returns a negative figure, so a minus sign is in front.',
  sheet: S(LOAN, { A5: 'Interest, months 1 to 12' }), input: ['B1', 'B2', 'B3'], head: false, fmt: { ...LF, B5: 'n2' }, widths: { A: 160 },
  f: { B5: '=-CUMIPMT(B2/12,B3*12,B1,1,12,0)' }, calc: (g) => ({ B5: -X.CUMIPMT(g.v('B2') / 12, g.v('B3') * 12, g.v('B1'), 1, 12) }),
  use: ['Interest expense for a fiscal year', 'CUMPRINC gives the principal for the same months'],
};
E.NPV = {
  t: 'Net present value of a project', s: 'NPV discounts flows from year 1. The year 0 outlay is added outside the function.',
  sheet: [['Rate', 0.12], ['Year 0', -1000000], ['Year 1', 300000], ['Year 2', 350000], ['Year 3', 400000], ['Year 4', 300000], ['NPV', '']], head: false,
  input: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'], fmt: { B1: 'pct', 'B2:B7': 'n0' }, bold: ['A7'],
  f: { B7: '=NPV(B1,B3:B6)+B2' }, calc: (g) => ({ B7: X.NPV(g.v('B1'), g.r('B3:B6')) + g.v('B2') }),
  use: ['Project appraisal', 'Valuation with equal periods'], err: ['Including year 0 inside NPV discounts it one year and overstates the result.'],
};
E.IRR = {
  t: 'Internal rate of return', s: 'The rate at which the flows have an NPV of zero. Include the year 0 outlay as a negative.',
  sheet: [['Year 0', -1000000], ['Year 1', 300000], ['Year 2', 350000], ['Year 3', 400000], ['Year 4', 300000], ['IRR', '']], head: false,
  input: ['B1', 'B2', 'B3', 'B4', 'B5'], fmt: { 'B1:B5': 'n0', B6: 'pct2' }, bold: ['A6'],
  f: { B6: '=IRR(B1:B5)' }, calc: (g) => ({ B6: X.IRR(g.r('B1:B5')) }), use: ['Comparing projects with equal periods'],
  err: ['#NUM!: no sign change in the flows, or Excel cannot converge. Add a guess: =IRR(B1:B5,0.2)'],
};
E.XIRR = {
  t: 'Return on a share investment with real dates', s: 'Money out is negative, money in and the value today are positive.',
  sheet: [['Date', 'Flow'], [D('2024-08-01'), -200000], [D('2025-01-15'), 8000], [D('2026-03-10'), -50000], [D('2026-12-10'), 310000], ['', ''], ['XIRR', '']],
  input: ['B2', 'B3', 'B4', 'B5'], fmt: { 'A2:A5': 'date', 'B2:B5': 'n0', B7: 'pct2' }, widths: { A: 100 }, bold: ['A7'],
  f: { B7: '=XIRR(B2:B5,A2:A5)' }, calc: (g) => ({ B7: X.XIRR(g.r('B2:B5'), g.r('A2:A5')) }),
  use: ['Portfolios, SIPs, property, any irregular flows'],
};
E.XNPV = {
  t: 'NPV with real dates', s: 'XNPV discounts each flow to the first date by the actual days.',
  sheet: [['Rate', 0.1], ['Date', 'Flow'], [D('2026-07-17'), -500000], [D('2027-01-15'), 200000], [D('2027-07-16'), 200000], [D('2028-07-16'), 200000], ['XNPV', '']], head: false,
  input: ['B1', 'B3', 'B4', 'B5', 'B6'], bold: ['A2', 'B2', 'A7'], fmt: { B1: 'pct', 'A3:A6': 'date', 'B3:B7': 'n0' }, widths: { A: 100 },
  f: { B7: '=XNPV(B1,B3:B6,A3:A6)' }, calc: (g) => ({ B7: X.XNPV(g.v('B1'), g.r('B3:B6'), g.r('A3:A6')) }), use: ['Valuation with actual dates'],
};
E.RATE = {
  t: 'True rate of a hire purchase offer', s: '36 instalments of 17,000 on a 5 lakh vehicle. RATE gives the monthly rate; times 12 is the annual rate.',
  sheet: [['Months', 36], ['Instalment', 17000], ['Financed', 500000], ['Annual rate', '']], head: false, input: ['B1', 'B2', 'B3'], fmt: { 'B2:B3': 'n0', B4: 'pct2' }, bold: ['A4'],
  f: { B4: '=RATE(B1,-B2,B3)*12' }, calc: (g) => { const r = X.RATE(g.v('B1'), -g.v('B2'), g.v('B3')); return { B4: typeof r === 'number' ? r * 12 : r }; },
  use: ['Comparing flat rate offers with bank loans'],
};
E.FV = {
  t: 'Value of a monthly deposit', s: '10,000 a month for 5 years at 8% a year.',
  sheet: [['Monthly deposit', 10000], ['Annual rate', 0.08], ['Years', 5], ['Value at end', '']], head: false, input: ['B1', 'B2', 'B3'], fmt: { B1: 'n0', B2: 'pct', B4: 'n0' }, widths: { A: 120 }, bold: ['A4'],
  f: { B4: '=FV(B2/12,B3*12,-B1)' }, calc: (g) => ({ B4: X.FV(g.v('B2') / 12, g.v('B3') * 12, -g.v('B1')) }), use: ['Recurring deposits, savings plans'],
};
E.PV = {
  t: 'Lump sum needed today', s: 'How much to invest today at 9% to have 20 lakh in 10 years?',
  sheet: [['Target', 2000000], ['Rate', 0.09], ['Years', 10], ['Invest today', '']], head: false, input: ['B1', 'B2', 'B3'], fmt: { B1: 'n0', B2: 'pct', B4: 'n0' }, bold: ['A4'],
  f: { B4: '=PV(B2,B3,0,-B1)' }, calc: (g) => ({ B4: X.PV(g.v('B2'), g.v('B3'), 0, -g.v('B1')) }), use: ['Discounting a future sum', 'Loan you can afford for an EMI'],
};
E.NPER = {
  t: 'Months to repay', s: 'At 60,000 a month, how many months to clear 25 lakh at 11%?',
  sheet: [['Loan', 2500000], ['Annual rate', 0.11], ['Paid a month', 60000], ['Months', '']], head: false, input: ['B1', 'B2', 'B3'], fmt: { B1: 'n0', B2: 'pct', B3: 'n0', B4: 'n2' }, bold: ['A4'],
  f: { B4: '=NPER(B2/12,-B3,B1)' }, calc: (g) => ({ B4: X.NPER(g.v('B2') / 12, -g.v('B3'), g.v('B1')) }), use: ['Repayment periods, time to reach a target'],
};
E.EFFECT = {
  t: 'Effective rate of quarterly compounding', s: '10% compounded four times a year is worth more than 10% once a year.',
  sheet: [['Nominal', 0.1], ['Times a year', 4], ['Effective', '']], head: false, input: ['B1', 'B2'], fmt: { B1: 'pct', B3: 'pct2' }, bold: ['A3'],
  f: { B3: '=EFFECT(B1,B2)' }, calc: (g) => ({ B3: X.EFFECT(g.v('B1'), g.v('B2')) }), use: ['Comparing deposit and loan offers'],
};
E.SLN = {
  t: 'Straight line and declining balance depreciation', s: 'Cost 10 lakh, residual 1 lakh, life 5 years. SLN is equal each year; DB is higher in year 1.',
  sheet: [['Cost', 1000000], ['Residual', 100000], ['Life', 5], ['SLN a year', ''], ['DB year 1', '']], head: false, input: ['B1', 'B2', 'B3'], fmt: { 'B1:B2': 'n0', 'B4:B5': 'n0' }, bold: ['A4', 'A5'],
  f: { B4: '=SLN(B1,B2,B3)', B5: '=DB(B1,B2,B3,1)' }, calc: (g) => ({ B4: X.SLN(g.v('B1'), g.v('B2'), g.v('B3')), B5: X.DB(g.v('B1'), g.v('B2'), g.v('B3'), 1) }),
  use: ['Accounting depreciation schedules'], tip: ['Tax depreciation in Nepal uses the pool method of Schedule 2, which these functions do not model.'],
};
E.DB = E.SLN;

// ---------------- Counting and statistics ----------------
E.COUNT = {
  t: 'Count numbers, filled cells and blanks', s: 'A mixed column: numbers, text and empty cells.',
  sheet: [['Amount'], [45000], ['pending'], [''], [12000], ['45000 (text)'], [''], [8000]],
  f: { C2: '=COUNT(A2:A8)', C3: '=COUNTA(A2:A8)', C4: '=COUNTBLANK(A2:A8)' }, fmt: { 'A2:A8': 'n0' }, widths: { A: 100 },
  calc: (g) => { const a = g.r('A2:A8'); return { C2: X.COUNT(a), C3: X.COUNTA(a), C4: X.COUNTBLANK(a) }; }, bold: ['B2', 'B3', 'B4'],
  use: ['COUNT against COUNTA tells you if some amounts are stored as text'],
};
Object.assign(E.COUNT.sheet[1], { 1: 'COUNT' }); Object.assign(E.COUNT.sheet[2], { 1: 'COUNTA' }); Object.assign(E.COUNT.sheet[3], { 1: 'COUNTBLANK' });
E.COUNTA = E.COUNT; E.COUNTBLANK = E.COUNT;
E.COUNTIF = {
  t: 'Flag duplicate bill numbers', s: 'Count how often each bill number appears in the whole column. More than once is a duplicate.',
  sheet: [['Bill no.', 'Duplicate?'], ['B-101', ''], ['B-102', ''], ['B-103', ''], ['B-102', ''], ['B-104', ''], ['B-101', '']],
  input: ['A2', 'A3', 'A4', 'A5', 'A6', 'A7'], f: rows(2, 7, 'B', '=COUNTIF($A$2:$A$7,A{r})>1'),
  calc: (g) => { const a = g.r('A2:A7'); return each(2, 7, 'B', (r) => X.COUNTIF(a, g.v(`A${r}`)) > 1); },
  use: ['Duplicate checks', 'Items missing from another list: =COUNTIF(Other,A2)=0'],
  err: ['Without the $ signs the range moves as you copy and misses rows.'],
};
E.COUNTIFS = {
  t: 'Bills of a party above a size', s: 'Count rows where the party is F2 and the amount is at least G2.',
  sheet: S(SALES, { F1: 'Party', F2: 'Sita Traders', G1: 'At least', G2: 50000, H1: 'Count' }), input: ['F2', 'G2'], widths: { ...SW, F: 104 },
  f: { H2: '=COUNTIFS(B2:B7,F2,D2:D7,">="&G2)' }, fmt: { ...SF, G2: 'n0' },
  calc: (g) => { const s = sales(g); return { H2: X.COUNTIFS(s.party, g.v('F2'), s.amt, `>=${g.v('G2')}`) }; }, use: ['Counts with several conditions'],
};
E.AVERAGE = {
  t: 'Average monthly sales', s: 'AVERAGE ignores blank cells but counts zeros.',
  sheet: [['Month', 'Sales'], ['Shrawan', 450000], ['Bhadra', 520000], ['Ashwin', 610000], ['Kartik', 480000], ['Average', '']],
  input: ['B2', 'B3', 'B4', 'B5'], fmt: { 'B2:B6': 'n0' }, bold: ['A6'], f: { B6: '=AVERAGE(B2:B5)' }, calc: (g) => ({ B6: X.AVERAGE(g.r('B2:B5')) }),
  use: ['Averages for analytical review'], err: ['Zeros for months not yet over pull the average down. Use AVERAGEIF(B2:B13,"<>0").'],
};
E.AVERAGEIFS = {
  t: 'Average bill of one ledger', s: 'Average of amounts where the ledger matches F2.',
  sheet: S(SALES, { F1: 'Ledger', F2: 'Sales', G1: 'Average' }), input: ['F2'], widths: SW, fmt: { ...SF, G2: 'n0' },
  f: { G2: '=AVERAGEIFS(D2:D7,C2:C7,F2)' }, calc: (g) => { const s = sales(g); return { G2: X.AVERAGEIFS(s.amt, s.ledger, g.v('F2')) }; }, use: ['Average bill size by party or ledger'],
};
E.MAXIFS = {
  t: 'Largest and first bill of a party', s: 'MAXIFS gives the largest amount for the party, MINIFS the earliest date.',
  sheet: S(SALES, { F1: 'Party', F2: 'Ram Suppliers', G1: 'Largest', H1: 'First date' }), input: ['F2'], widths: { ...SW, F: 104, H: 96 },
  f: { G2: '=MAXIFS(D2:D7,B2:B7,F2)', H2: '=MINIFS(A2:A7,B2:B7,F2)' }, fmt: { ...SF, G2: 'n0', H2: 'date' },
  calc: (g) => { const s = sales(g); return { G2: X.MAXIFS(s.amt, s.party, g.v('F2')), H2: X.MINIFS(s.date, s.party, g.v('F2')) }; },
  use: ['Largest transaction per party', 'First and last dates per party'],
};
E.MINIFS = E.MAXIFS;
E.MEDIAN = {
  t: 'Median against average', s: 'One large sale pulls the average up. The median stays in the middle.',
  sheet: S(SALES, { F1: 'Average', G1: 'Median' }), widths: SW, input: ['D2', 'D3', 'D4', 'D5', 'D6', 'D7'], fmt: { ...SF, 'F2:G2': 'n0' },
  f: { F2: '=AVERAGE(D2:D7)', G2: '=MEDIAN(D2:D7)' }, calc: (g) => ({ F2: X.AVERAGE(g.r('D2:D7')), G2: X.MEDIAN(g.r('D2:D7')) }), use: ['Spotting skew from a few large items'],
};
E.LARGE = {
  t: 'The kth largest and smallest', s: 'Type k in F2.',
  sheet: S(SALES, { F1: 'k', F2: 2, G1: 'Largest', H1: 'Smallest' }), widths: SW, input: ['F2'], fmt: { ...SF, 'G2:H2': 'n0' },
  f: { G2: '=LARGE(D2:D7,F2)', H2: '=SMALL(D2:D7,F2)' }, calc: (g) => ({ G2: X.LARGE(g.r('D2:D7'), g.v('F2')), H2: X.SMALL(g.r('D2:D7'), g.v('F2')) }),
  use: ['Top n lists: =LARGE(D2:D500,SEQUENCE(10))'],
};
E.SMALL = E.LARGE;
E['RANK.EQ'] = {
  t: 'Rank of each sale', s: 'Largest gets rank 1.',
  sheet: S(SALES, { E1: 'Rank' }), widths: SW, input: ['D2', 'D3', 'D4', 'D5', 'D6', 'D7'], fmt: SF,
  f: rows(2, 7, 'E', '=RANK.EQ(D{r},$D$2:$D$7)'), calc: (g) => { const a = g.r('D2:D7'); return each(2, 7, 'E', (r) => X.RANK(g.v(`D${r}`), a)); }, use: ['League tables of parties or branches'],
};
E.ISNUMBER = {
  t: 'Which amounts are real numbers?', s: 'Numbers stored as text look the same but are skipped by SUM. ISNUMBER finds them.',
  sheet: [['Amount', 'Number?'], [45000, ''], ['45000', ''], ['', '']], fmt: { A2: 'n0' },
  f: rows(2, 4, 'B', '=ISNUMBER(A{r})'), calc: (g) => each(2, 4, 'B', (r) => typeof g.v(`A${r}`) === 'number'),
  use: ['Checking imports', 'With SEARCH: =ISNUMBER(SEARCH("rent",A2))'],
};
E.ISBLANK = {
  t: 'Missing PANs', s: 'ISBLANK is TRUE for an empty cell.',
  sheet: [['Party', 'PAN', 'Missing?'], ['Sita Traders', '301234567', ''], ['New Party', '', '']], widths: { A: 110 }, input: ['B2', 'B3'],
  f: rows(2, 3, 'C', '=ISBLANK(B{r})'), calc: (g) => each(2, 3, 'C', (r) => g.v(`B${r}`) === ''), use: ['Completeness checks'],
};

export const EXAMPLES = E;
