// Loan instalment (EMI) and repayment schedule, monthly or quarterly.
import { frame, wire, field, working, headline, grid, npr, parseAmount } from './_ui.js';

export function emi(principal, annualRate, periods, perYear = 12) {
  const r = annualRate / perYear;
  if (!r) return principal / periods;
  return principal * r / (1 - (1 + r) ** -periods);
}

export function schedule(principal, annualRate, periods, perYear = 12) {
  const pay = emi(principal, annualRate, periods, perYear);
  const rows = []; let bal = principal;
  for (let k = 1; k <= periods; k++) {
    const interest = bal * annualRate / perYear;
    const princ = Math.min(pay - interest, bal);
    bal -= princ;
    rows.push({ k, pay: princ + interest, interest, princ, bal: Math.max(bal, 0) });
  }
  return { pay, rows };
}

export function render() {
  const inputs = `
    ${field({ id: 'p', label: 'Loan amount (NPR)', value: '50,00,000' })}
    ${field({ id: 'r', label: 'Interest rate a year (%)', value: '10.5' })}
    ${field({ id: 'y', label: 'Term in years', value: '5' })}
    ${field({ id: 'f', label: 'Instalments', value: '12', options: [['12', 'Monthly'], ['4', 'Quarterly'], ['2', 'Half yearly']] })}`;
  return {
    title: 'Loan instalment and schedule',
    html: frame({ title: 'Loan instalment (EMI) and schedule', lede: 'Equal instalments with the interest and principal split for each period, for bank loans, hire purchase and projections.', inputs, sourceNote: 'Reducing balance method used by Nepali banks for term loans. Banks may round or change the rate on their base rate review; confirm with the sanction letter.' }),
    mount: (root) => wire(root, (v) => {
      const p = parseAmount(v.p); const r = parseAmount(v.r) / 100; const f = +v.f; const n = Math.round(parseAmount(v.y) * f);
      if (!p || !n) throw new Error('Enter the loan amount and term.');
      const s = schedule(p, r, n, f);
      const totalInt = s.rows.reduce((a, x) => a + x.interest, 0);
      const yearly = [];
      s.rows.forEach((x) => { const yi = Math.ceil(x.k / f) - 1; yearly[yi] ||= { i: 0, p: 0, bal: 0 }; yearly[yi].i += x.interest; yearly[yi].p += x.princ; yearly[yi].bal = x.bal; });
      return {
        html: headline([['Instalment', npr(s.pay, 2), 'main'], ['Total interest', npr(totalInt)], ['Total paid', npr(p + totalInt)]]) +
          '<h3 class="calc-h">Year by year</h3>' + grid(yearly.map((y, i) => `<tr><td>Year ${i + 1}</td><td class="num">${npr(y.i)}</td><td class="num">${npr(y.p)}</td><td class="num">${npr(y.bal)}</td></tr>`).join(''), ['Year', 'Interest', 'Principal', 'Closing balance']) +
          `<details class="calc-more"><summary>Every instalment</summary>${grid(s.rows.map((x) => `<tr><td>${x.k}</td><td class="num">${npr(x.pay)}</td><td class="num">${npr(x.interest)}</td><td class="num">${npr(x.princ)}</td><td class="num">${npr(x.bal)}</td></tr>`).join(''), ['No.', 'Instalment', 'Interest', 'Principal', 'Balance'])}</details>`,
        text: `Loan ${npr(p)} at ${v.r}% for ${v.y} years: instalment ${npr(s.pay, 2)}, total interest ${npr(totalInt)}.`,
      };
    }),
  };
}
