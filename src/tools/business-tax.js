// Business income tax computation, FY 2083/84: from profit per accounts to tax payable. Add back what the
// Act does not allow, take off what it allows but the accounts do not show, swap book depreciation for
// Schedule 2 depreciation, cap donations, set off losses, apply the entity rate (or slabs for a sole
// proprietor) and deduct advance tax and TDS. Income Tax Act 2058 sections 7, 12, 13 to 21, 19, 20, 21.
import { frame, wire, field, working, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';
import { slabTax } from './_tax.js';

const B = RATES.business;
const K = RATES.corporate;
export const ENTITY_RATES = [
  ['general', 'Company or firm, general rate', K.general],
  ['special', 'Special industry', K.specialIndustry],
  ['bank', 'Bank, financial institution, telecom, insurance, tobacco, alcohol, petroleum', K.banksAndFinance],
  ['prop', 'Sole proprietor (individual slab rates, no 1% band)', null],
];

const ADDS = [
  ['taxexp', 'Income tax expense booked in the accounts'],
  ['bookdep', 'Accounting depreciation and amortisation'],
  ['prov', 'Provisions not yet paid or written off (doubtful debts, unpaid bonus beyond the Act, impairment)'],
  ['fines', 'Fines and penalties for breaking a law'],
  ['private', 'Private or domestic expenses, personal drawings booked as expense'],
  ['cash', 'Payments above 25,000 not through a bank'],
  ['capital', 'Capital expenditure charged to profit'],
  ['exemptexp', 'Expenses relating to exempt or final withholding income'],
  ['donbook', 'Donations booked in the accounts (the allowed part comes back below)'],
  ['otheradd', 'Other amounts not allowed'],
];
const LESS = [
  ['taxdep', 'Depreciation under Schedule 2 (use the Depreciation tool)'],
  ['exemptinc', 'Exempt income included in profit'],
  ['finalinc', 'Income taxed finally at source included in profit (dividend, final interest, gains already taxed)'],
  ['otherless', 'Other deductions allowed by the Act but not in the accounts'],
];

/** Pure computation; amounts in NPR. Returns every step for the working. */
export function businessTax(v) {
  const g = (k) => Math.max(0, +v[k] || 0);
  const profit = +v.profit || 0;
  const adds = ADDS.reduce((s, [k]) => s + g(k), 0);
  const less = LESS.reduce((s, [k]) => s + g(k), 0);
  const adjusted = profit + adds - less;
  const donationAllowed = Math.min(g('donpaid'), B.donationCap, Math.max(0, adjusted) * B.donationFraction);
  const beforeLoss = adjusted - donationAllowed;
  const lossUsed = Math.min(g('loss'), Math.max(0, beforeLoss));
  const taxable = Math.max(0, beforeLoss - lossUsed);
  const lossCarried = g('loss') - lossUsed + Math.max(0, -beforeLoss);
  const kind = ENTITY_RATES.find((x) => x[0] === v.kind) || ENTITY_RATES[0];
  const rate = v.kind === 'other' ? (+v.rate || 0) / 100 : kind[2];
  const tax = v.kind === 'prop' ? slabTax(taxable, { ssWaived: true }).total : taxable * rate;
  const credits = g('adv') + g('tds');
  return { profit, adds, less, adjusted, donationAllowed, beforeLoss, lossUsed, lossCarried, taxable, rate, tax, credits, payable: tax - credits };
}

export function render() {
  const inputs = `
    ${field({ id: 'kind', label: 'Taxpayer', value: 'general', options: [...ENTITY_RATES.map(([k, l, r]) => [k, r == null ? l : `${l}, ${pct(r * 100)}`]), ['other', 'Other rate, enter below']] })}
    <div data-show="other" hidden>${field({ id: 'rate', label: 'Rate (%)', value: '25' })}</div>
    ${field({ id: 'profit', label: 'Net profit before tax per accounts (NPR)', value: '52,00,000', hint: 'A loss: put a minus sign in front.' })}
    <h2 class="h4">Add back: not allowed</h2>
    ${ADDS.map(([k, l]) => field({ id: k, label: l, value: { taxexp: '14,00,000', bookdep: '9,00,000', fines: '15,000', cash: '1,10,000' }[k] || '0' })).join('')}
    <h2 class="h4">Less: allowed or not taxable here</h2>
    ${LESS.map(([k, l]) => field({ id: k, label: l, value: { taxdep: '11,20,000' }[k] || '0' })).join('')}
    <h2 class="h4">Donations, losses and tax paid</h2>
    ${field({ id: 'donpaid', label: 'Donations to approved exempt organisations (NPR)', value: '4,00,000', hint: 'Allowed up to the lower of 3,00,000 and 5% of adjusted taxable income (section 12).' })}
    ${field({ id: 'loss', label: 'Losses brought forward still available (NPR)', value: '0', hint: 'Section 20: within the carry forward years; watch section 57 on a change in control.' })}
    <div class="row2">${field({ id: 'adv', label: 'Advance tax paid (NPR)', value: '0' })}${field({ id: 'tds', label: 'TDS suffered (NPR)', value: '0' })}</div>`;
  return {
    title: 'Business income tax computation',
    html: frame({ title: 'Business income tax computation', lede: 'From profit per accounts to tax payable, the way the return and the audit file show it: add backs, allowed items, Schedule 2 depreciation, donation limit, losses, rate, advance tax and TDS.', inputs, sourceNote: `Rates: ${K.source}. Limits: ${B.source}. Special industry, export and other concessions under section 11 change the rate; check the Exemptions and incentives article. Read the guide "Inclusions and deductions, allowed and not allowed" for each line.` }),
    mount(root) {
      const sel = root.querySelector('#kind');
      const sync = () => { root.querySelector('[data-show="other"]').hidden = sel.value !== 'other'; };
      sel.addEventListener('change', sync); sync();
      wire(root, (raw) => {
        const v = Object.fromEntries(Object.entries(raw).map(([k, x]) => [k, typeof x === 'string' && k !== 'kind' ? parseAmount(x) : x]));
        const r = businessTax(v);
        const rows = [['Net profit per accounts', npr(r.profit)], 'Add back',
          ...ADDS.filter(([k]) => v[k]).map(([k, l]) => [l, npr(v[k]), { indent: true }]),
          'Less', ...LESS.filter(([k]) => v[k]).map(([k, l]) => [l, `(${npr(v[k])})`, { indent: true }]),
          ['Adjusted taxable income', npr(r.adjusted), { strong: true }],
          ['Less donation allowed', `(${npr(r.donationAllowed)})`, { note: `Lower of paid ${npr(v.donpaid || 0)}, ${npr(B.donationCap)} and 5% of adjusted income` }],
          ['Less losses set off', `(${npr(r.lossUsed)})`],
          ['Taxable income', npr(r.taxable), { strong: true }],
          [v.kind === 'prop' ? 'Tax at individual slab rates' : `Tax at ${pct(r.rate * 100)}`, npr(r.tax), { strong: true }],
          ['Less advance tax and TDS', `(${npr(r.credits)})`],
          [r.payable >= 0 ? 'Tax payable with the return' : 'Refund or carry forward', npr(Math.abs(r.payable)), { strong: true }]];
        if (r.lossCarried > 0) rows.push(['Loss to carry forward', npr(r.lossCarried)]);
        return { html: headline([[r.payable >= 0 ? 'Tax payable' : 'Refund due', npr(Math.abs(r.payable)), 'main'], ['Taxable income', npr(r.taxable)], ['Tax', npr(r.tax)], ['Effective rate on profit', r.profit > 0 ? pct((r.tax / r.profit) * 100) : 'n/a']]) + working(rows), text: `Taxable income ${npr(r.taxable)}, tax ${npr(r.tax)}, ${r.payable >= 0 ? 'payable' : 'refund'} ${npr(Math.abs(r.payable))}.` };
      });
      return () => sel.removeEventListener('change', sync);
    },
  };
}
