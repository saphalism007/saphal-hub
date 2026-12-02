// Advance tax instalments under section 94 with interest on shortfalls under section 118.
import { frame, wire, field, grid, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';
import { slabTax, advanceTaxInterest } from './_tax.js';
import { esc } from '../lib/dom.js';

const A = RATES.advanceTax;

export function render() {
  const inputs = `
    ${field({ id: 'basis', label: 'Estimate based on', value: 'tax', options: [['tax', 'Estimated tax for the year'], ['entity', 'Estimated taxable profit of an entity'], ['person', 'Estimated taxable income of a natural person']] })}
    ${field({ id: 'amount', label: 'Estimated amount', value: '12,00,000' })}
    ${field({ id: 'corp', label: 'Entity tax rate', type: 'number', value: String(RATES.corporate.general * 100), step: '0.5', suffix: 'percent', hint: 'Used only for the entity option.' })}
    ${field({ id: 'tds', label: 'Tax already withheld at source for the year', value: '' })}
    ${A.instalments.map((it, i) => `<div class="row2">${field({ id: `p${i}`, label: `Paid by end of ${it.by}`, value: '' })}${field({ id: `m${i}`, label: 'Months of delay counted', type: 'number', value: '3', min: 0, max: 3, hint: i === 2 ? 'Up to the date of payment or the return.' : 'To the next instalment date.' })}</div>`).join('')}
  `;
  return {
    title: 'Advance tax',
    html: frame({
      title: 'Advance tax, section 94',
      lede: `Cumulative instalments of ${A.instalments.map((i) => `${pct(i.cumulative * 100)} by ${i.by}`).join(', ')}. Interest at ${pct(A.interestRate * 100)} a year on shortfalls under section 118.`,
      inputs,
      sourceNote: `${esc(A.source)}. Per the Income Tax Manual 2077, the shortfall is measured against ${pct(A.tolerance * 100)} of the cumulative amount due and interest runs for at most 3 months per installment. Advance tax is not required when the estimate for the year is below ${npr(A.thresholdNoAdvance)}. Checked ${RATES.checked}.`,
    }),
    mount: (root) => wire(root, compute),
  };
}

function compute(v) {
  const amt = parseAmount(v.amount);
  if (!amt) throw new Error('Enter the estimated tax, profit or income.');
  let tax = amt, basisNote = 'Estimated tax as entered';
  if (v.basis === 'entity') { const r = (parseFloat(v.corp) || 25) / 100; tax = amt * r; basisNote = `${npr(amt)} at ${pct(r * 100)}`; }
  if (v.basis === 'person') { tax = slabTax(amt).total; basisNote = `Schedule 1 rates on ${npr(amt)}`; }
  const tds = parseAmount(v.tds);
  const estimate = Math.max(0, tax - tds);
  if (estimate < A.thresholdNoAdvance) {
    return { html: headline([['Advance tax due', npr(0), 'main']]) + `<p class="small muted">The estimate after TDS is ${npr(estimate)}, below ${npr(A.thresholdNoAdvance)}. No instalment is required.</p>`, text: 'No advance tax instalment required.' };
  }
  const paid = [0, 1, 2].map((i) => parseAmount(v[`p${i}`]));
  const months = [0, 1, 2].map((i) => Math.max(0, parseFloat(v[`m${i}`]) || 0));
  const r = advanceTaxInterest({ estimate, paid, months });
  const rows = r.rows.map((x) => `<tr><td>${esc(x.by)}, ${pct(x.cumulative * 100)}${x.within && x.cumPaid < x.required ? '<div class="xsmall muted">Within the 90% tolerance</div>' : ''}</td><td class="num">${npr(x.required)}</td><td class="num">${npr(x.cumPaid)}</td><td class="num">${npr(x.shortfall)}</td><td class="num">${x.months}</td><td class="num">${npr(x.interest)}</td></tr>`).join('') +
    `<tr class="total"><td>Total interest, section 118</td><td></td><td></td><td></td><td></td><td class="num">${npr(r.total)}</td></tr>`;
  const totalPaid = paid.reduce((s, x) => s + x, 0);
  return {
    html: headline([['Interest on shortfall', npr(r.total), 'main'], ['Advance tax required', npr(estimate)], ['Balance after instalments', npr(Math.max(0, estimate - totalPaid))]]) +
      `<p class="small muted">Tax for the year: ${esc(basisNote)} = ${npr(tax)}. Less TDS ${npr(tds)}. Advance tax base ${npr(estimate)}.</p>` +
      grid(rows, ['Instalment', 'Cumulative due', 'Paid to date', 'Shortfall', 'Months', 'Interest']),
    text: `Advance tax base ${npr(estimate)}. Interest under section 118: ${npr(r.total)}.`,
  };
}
