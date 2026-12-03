// Five year projection for a loan proposal or business plan: profit, cash and debt service cover (DSCR).
import { frame, wire, field, grid, headline, npr, parseAmount } from './_ui.js';
import { emi } from './loan.js';

export function project(i) {
  const years = [];
  let revenue = i.revenue; let bal = i.loan; let cumCash = i.openingCash;
  const r = i.loanRate; const n = i.loanYears;
  const pay = n ? emi(i.loan, r, n * 12, 12) * 12 : 0;
  for (let y = 1; y <= 5; y++) {
    if (y > 1) revenue *= 1 + i.growth;
    const variable = revenue * i.varPct;
    const ebitda = revenue - variable - i.fixed * (1 + i.fixedGrowth) ** (y - 1);
    let interest = 0; let principal = 0;
    for (let m = 0; m < 12 && bal > 0 && y <= n; m++) { const it = bal * r / 12; const pr = Math.min(pay / 12 - it, bal); interest += it; principal += pr; bal -= pr; }
    const ebt = ebitda - i.depreciation - interest;
    const tax = Math.max(ebt, 0) * i.taxRate;
    const pat = ebt - tax;
    const cash = pat + i.depreciation - principal;
    cumCash += cash;
    const dscr = interest + principal ? (pat + i.depreciation + interest) / (interest + principal) : null;
    years.push({ y, revenue, ebitda, interest, ebt, tax, pat, principal, cash, cumCash, bal, dscr });
  }
  const ds = years.filter((x) => x.dscr !== null).map((x) => x.dscr);
  return { years, avgDscr: ds.length ? ds.reduce((a, b) => a + b, 0) / ds.length : null, minDscr: ds.length ? Math.min(...ds) : null };
}

export function render() {
  const inputs = `
    ${field({ id: 'rev', label: 'Revenue in year 1 (NPR)', value: '5,00,00,000' })}
    ${field({ id: 'g', label: 'Revenue growth a year (%)', value: '10' })}
    ${field({ id: 'var', label: 'Variable costs as % of revenue', value: '62' })}
    ${field({ id: 'fixed', label: 'Fixed costs in year 1, excluding depreciation and interest (NPR)', value: '90,00,000' })}
    ${field({ id: 'fg', label: 'Fixed cost growth a year (%)', value: '6' })}
    ${field({ id: 'dep', label: 'Depreciation a year (NPR)', value: '25,00,000' })}
    ${field({ id: 'tax', label: 'Income tax rate (%)', value: '25' })}
    ${field({ id: 'loan', label: 'Term loan (NPR)', value: '2,00,00,000' })}
    ${field({ id: 'lr', label: 'Loan interest a year (%)', value: '10' })}
    ${field({ id: 'ly', label: 'Loan term in years', value: '5' })}
    ${field({ id: 'cash', label: 'Opening cash (NPR)', value: '10,00,000' })}`;
  return {
    title: 'Projection and DSCR',
    html: frame({ title: 'Five year projection and DSCR', lede: 'Projected profit, cash after loan repayment and the debt service coverage ratio banks look at for a term loan.', inputs, sourceNote: 'DSCR = (profit after tax + depreciation + interest) divided by (interest + principal repaid). Many Nepali banks look for an average DSCR of about 1.25 or more; confirm the bank\'s own credit policy. Working capital changes are not modelled here.' }),
    mount: (root) => wire(root, (v) => {
      const p = project({ revenue: parseAmount(v.rev), growth: parseAmount(v.g) / 100, varPct: parseAmount(v.var) / 100, fixed: parseAmount(v.fixed), fixedGrowth: parseAmount(v.fg) / 100, depreciation: parseAmount(v.dep), taxRate: parseAmount(v.tax) / 100, loan: parseAmount(v.loan), loanRate: parseAmount(v.lr) / 100, loanYears: Math.round(parseAmount(v.ly)), openingCash: parseAmount(v.cash) });
      const row = (label, f) => `<tr><td>${label}</td>${p.years.map((y) => `<td class="num">${f(y)}</td>`).join('')}</tr>`;
      const body = [
        row('Revenue', (y) => npr(y.revenue)), row('EBITDA', (y) => npr(y.ebitda)), row('Interest', (y) => npr(y.interest)),
        row('Profit before tax', (y) => npr(y.ebt)), row('Tax', (y) => npr(y.tax)), row('Profit after tax', (y) => npr(y.pat)),
        row('Principal repaid', (y) => npr(y.principal)), row('Cash surplus', (y) => npr(y.cash)), row('Cumulative cash', (y) => npr(y.cumCash)),
        row('Loan balance', (y) => npr(y.bal)), row('DSCR', (y) => (y.dscr === null ? 'n/a' : y.dscr.toFixed(2))),
      ].join('');
      return {
        html: headline([['Average DSCR', p.avgDscr === null ? 'n/a' : p.avgDscr.toFixed(2), 'main'], ['Lowest DSCR', p.minDscr === null ? 'n/a' : p.minDscr.toFixed(2)], ['Cash after 5 years', npr(p.years[4].cumCash)]]) +
          grid(body, ['', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']),
        text: `Average DSCR ${p.avgDscr?.toFixed(2)}; lowest ${p.minDscr?.toFixed(2)}; profit after tax year 1 ${npr(p.years[0].pat)}.`,
      };
    }),
  };
}
