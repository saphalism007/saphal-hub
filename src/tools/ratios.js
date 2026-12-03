// Ratio analysis: liquidity, profitability, efficiency and gearing from a few figures in the financial
// statements, with a plain reading of each. Pure arithmetic; the reading bands are general rules of thumb.
import { frame, wire, field, grid, headline, num, parseAmount } from './_ui.js';
import { esc } from '../lib/dom.js';

const F = [
  ['rev', 'Revenue (net sales)', '5,00,00,000'], ['cogs', 'Cost of sales', '3,60,00,000'], ['ebit', 'Operating profit (EBIT)', '60,00,000'],
  ['int', 'Interest expense', '12,00,000'], ['np', 'Net profit after tax', '36,00,000'], ['dep', 'Depreciation and amortisation', '8,00,000'],
  ['ca', 'Current assets', '1,80,00,000'], ['inv', 'Inventory', '70,00,000'], ['cash', 'Cash and bank', '15,00,000'], ['rec', 'Trade receivables', '80,00,000'],
  ['cl', 'Current liabilities', '1,20,00,000'], ['pay', 'Trade payables', '50,00,000'], ['ta', 'Total assets', '4,00,00,000'],
  ['eq', 'Shareholders\' equity', '1,80,00,000'], ['debt', 'Borrowings (long and short term)', '1,20,00,000'], ['prin', 'Loan principal due in the year (for DSCR)', '20,00,000'],
];

export function ratios(x) {
  const d = (a, b) => (b ? a / b : NaN);
  const r = {
    current: d(x.ca, x.cl), quick: d(x.ca - x.inv, x.cl), cashr: d(x.cash, x.cl),
    gp: d(x.rev - x.cogs, x.rev) * 100, op: d(x.ebit, x.rev) * 100, npm: d(x.np, x.rev) * 100,
    roe: d(x.np, x.eq) * 100, roa: d(x.np, x.ta) * 100, roce: d(x.ebit, x.eq + x.debt) * 100,
    debtorDays: d(x.rec, x.rev) * 365, invDays: d(x.inv, x.cogs) * 365, credDays: d(x.pay, x.cogs) * 365,
    assetTurn: d(x.rev, x.ta), de: d(x.debt, x.eq), icr: d(x.ebit, x.int),
    dscr: d(x.np + x.dep + x.int, x.int + x.prin),
  };
  r.ccc = r.debtorDays + r.invDays - r.credDays;
  return r;
}

const band = (v, lo, hi, low, mid, high) => (!Number.isFinite(v) ? 'Not enough data' : v < lo ? low : v > hi ? high : mid);

export function render() {
  const inputs = F.map(([id, label, value]) => field({ id, label, value })).join('');
  return {
    title: 'Ratio analysis',
    html: frame({ title: 'Ratio analysis', lede: 'Liquidity, profitability, working capital, gearing and DSCR from the financial statements, each with a short reading. Use it for audit analytical review, bank proposals and client meetings.', inputs, sourceNote: 'Readings are general rules of thumb. Compare with the entity\'s own history and its sector before drawing a conclusion (NSA 520 analytical procedures).' }),
    mount: (root) => wire(root, (v) => {
      const x = Object.fromEntries(F.map(([id]) => [id, parseAmount(v[id])]));
      if (!x.rev) throw new Error('Enter at least the revenue.');
      const r = ratios(x);
      const f = (n, s = '') => (Number.isFinite(n) ? `${num(n, 2)}${s}` : 'n/a');
      const rows = [
        ['Liquidity'],
        ['Current ratio', f(r.current, ' x'), band(r.current, 1, 2, 'Tight: current liabilities exceed or nearly exceed current assets', 'Usual range', 'Comfortable, check for idle cash or slow stock')],
        ['Quick ratio', f(r.quick, ' x'), band(r.quick, 0.8, 1.5, 'Depends on selling stock to pay bills', 'Usual range', 'Strong')],
        ['Cash ratio', f(r.cashr, ' x'), band(r.cashr, 0.1, 0.5, 'Little cash cover', 'Usual range', 'High cash')],
        ['Profitability'],
        ['Gross margin', f(r.gp, '%'), 'Compare with last year and the sector; a sudden change needs explanation'],
        ['Operating margin', f(r.op, '%'), ''],
        ['Net margin', f(r.npm, '%'), ''],
        ['Return on equity', f(r.roe, '%'), band(r.roe, 8, 20, 'Below a typical deposit or loan rate', 'Reasonable', 'High')],
        ['Return on assets', f(r.roa, '%'), ''],
        ['Return on capital employed', f(r.roce, '%'), 'Compare with the cost of borrowing'],
        ['Working capital'],
        ['Debtor days', f(r.debtorDays, ' days'), band(r.debtorDays, 30, 90, 'Fast collection', 'Usual range', 'Slow collection, test recoverability')],
        ['Inventory days', f(r.invDays, ' days'), band(r.invDays, 30, 120, 'Lean stock', 'Usual range', 'Slow moving stock risk, check NRV')],
        ['Creditor days', f(r.credDays, ' days'), band(r.credDays, 30, 90, 'Pays quickly', 'Usual range', 'Stretching suppliers, check unrecorded liabilities')],
        ['Cash conversion cycle', f(r.ccc, ' days'), 'Days between paying suppliers and collecting from customers'],
        ['Asset turnover', f(r.assetTurn, ' x'), ''],
        ['Gearing and cover'],
        ['Debt to equity', f(r.de, ' x'), band(r.de, 1, 2.33, 'Low gearing', 'Moderate', 'High gearing; banks often look for 70:30 or better')],
        ['Interest cover', f(r.icr, ' x'), band(r.icr, 2, 4, 'Weak cover', 'Adequate', 'Strong')],
        ['DSCR', f(r.dscr, ' x'), band(r.dscr, 1.2, 1.5, 'Below what banks usually accept', 'Acceptable to most banks', 'Strong')],
      ];
      const html = headline([['Current ratio', f(r.current, ' x'), 'main'], ['Net margin', f(r.npm, '%')], ['DSCR', f(r.dscr, ' x')]]) +
        grid(rows.map((row) => (row.length === 1 ? `<tr class="sub"><th colspan="3">${esc(row[0])}</th></tr>` : `<tr><td>${esc(row[0])}</td><td class="num">${row[1]}</td><td class="small">${esc(row[2] || '')}</td></tr>`)).join(''), ['Ratio', 'Value', 'Reading']);
      return { html, text: rows.filter((x) => x.length > 1).map((x) => `${x[0]}: ${x[1]}`).join('\n') };
    }),
  };
}
