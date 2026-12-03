// Interest: simple and compound interest, a fixed deposit with TDS, and late tax interest by months where a part
// of a month counts as a month (Income Tax Act section 119, VAT Act section 26).
import { frame, wire, field, working, headline, npr, num, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';

const MODES = [['late', 'Late tax interest (by month)'], ['simple', 'Simple interest'], ['compound', 'Compound interest'], ['fd', 'Fixed deposit with TDS']];

/** Whole months from due to paid, a part month counting as a month. */
export function monthsLate(due, paid) {
  const a = new Date(`${due}T00:00:00`); const b = new Date(`${paid}T00:00:00`);
  if (!(b > a)) return 0;
  let m = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  const anchor = new Date(a); anchor.setMonth(a.getMonth() + m);
  if (anchor < b) m += 1;
  return m;
}

export function render() {
  const today = new Date().toISOString().slice(0, 10);
  const due = new Date(Date.now() - 75 * 86400000).toISOString().slice(0, 10);
  const inputs = `
    ${field({ id: 'mode', label: 'Calculation', value: 'late', options: MODES })}
    ${field({ id: 'p', label: 'Amount (NPR)', value: '5,00,000' })}
    ${field({ id: 'r', label: 'Rate a year (%)', value: '15', hint: 'Normal interest rate under the Income Tax Act is 15%. VAT additional fee is 10%.' })}
    <div data-show="late" class="row2">${field({ id: 'due', label: 'Due date (AD)', type: 'date', value: due })}${field({ id: 'paid', label: 'Paid date (AD)', type: 'date', value: today })}</div>
    <div data-show="simple compound fd" class="stack" hidden>${field({ id: 'y', label: 'Period in years', value: '1' })}</div>
    <div data-show="compound fd" class="stack" hidden>${field({ id: 'n', label: 'Compounded', value: '4', options: [['1', 'Yearly'], ['2', 'Half yearly'], ['4', 'Quarterly'], ['12', 'Monthly']] })}</div>
    <div data-show="fd" class="stack" hidden>${field({ id: 't', label: 'TDS on interest (%)', value: String(RATES.tds.items.find((x) => x.id === 'interest-bfi-np').rate * 100), hint: '6% for a natural person from a bank (final); 15% for others.' })}</div>`;
  return {
    title: 'Interest calculator',
    html: frame({ title: 'Interest calculator', lede: 'Late tax interest by months, simple and compound interest, and fixed deposit maturity after TDS.', inputs, sourceNote: 'Income Tax Act 2058 section 119 and VAT Act 2052 section 26 count part of a month as a full month. Use the Penalty tool for fees and fines.' }),
    mount(root) {
      const sel = root.querySelector('#mode');
      const sync = () => root.querySelectorAll('[data-show]').forEach((el) => { el.hidden = !el.dataset.show.split(' ').includes(sel.value); });
      sel.addEventListener('change', sync); sync();
      wire(root, (v) => {
        const p = parseAmount(v.p); const r = parseAmount(v.r) / 100;
        if (!p) throw new Error('Enter the amount.');
        if (v.mode === 'late') {
          const m = monthsLate(v.due, v.paid); const i = p * r * m / 12;
          return { html: headline([['Interest', npr(i), 'main'], ['Months counted', String(m)], ['Total with tax', npr(p + i)]]) + working([['Tax or amount due', npr(p)], ['Rate a year', `${num(r * 100, 2)}%`], ['Months, part month as a month', String(m)], ['Interest = amount x rate x months / 12', npr(i), { strong: true }]]), text: `Interest ${npr(i)} for ${m} months on ${npr(p)} at ${v.r}%.` };
        }
        const y = parseAmount(v.y); const n = +v.n || 1;
        if (v.mode === 'simple') { const i = p * r * y; return { html: headline([['Interest', npr(i), 'main'], ['Total', npr(p + i)]]), text: `Simple interest ${npr(i)}.` }; }
        const amt = p * (1 + r / n) ** (n * y); const gi = amt - p;
        if (v.mode === 'compound') return { html: headline([['Interest', npr(gi), 'main'], ['Maturity value', npr(amt)], ['Effective annual rate', `${num(((1 + r / n) ** n - 1) * 100, 2)}%`]]), text: `Compound interest ${npr(gi)}, maturity ${npr(amt)}.` };
        const t = parseAmount(v.t) / 100; const tax = gi * t;
        return { html: headline([['Net interest', npr(gi - tax), 'main'], ['Gross interest', npr(gi)], ['TDS', npr(tax)], ['Net maturity', npr(p + gi - tax)]]) + '<p class="xsmall muted">Banks deduct TDS each time interest is credited; reinvested interest is net of TDS, so the actual figure is slightly lower.</p>', text: `Fixed deposit: gross interest ${npr(gi)}, TDS ${npr(tax)}, net ${npr(gi - tax)}.` };
      });
      return () => sel.removeEventListener('change', sync);
    },
  };
}
