// VAT inclusive and exclusive amounts, VAT withholding, and TDS on any payment type.
import { frame, wire, field, check, working, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';
import { esc } from '../lib/dom.js';

const V = RATES.vat;
const T = RATES.tds;

export function render() {
  const inputs = `
    ${field({ id: 'amount', label: 'Amount', value: '1,13,000' })}
    ${field({ id: 'given', label: 'The amount entered is', value: 'incl', options: [['incl', 'Inclusive of VAT'], ['excl', 'Exclusive of VAT'], ['novat', 'Not subject to VAT']] })}
    ${field({ id: 'tdsType', label: 'TDS type', value: 'service-vat', options: [['', 'No TDS'], ...T.items.map((i) => [i.id, `${i.label}, ${pct(i.rate * 100)}`])] })}
    ${check('vatWh', `Payer withholds ${pct(V.withholdingShare * 100)} of the VAT (government body or listed entity)`)}
  `;
  return {
    title: 'VAT and TDS',
    html: frame({
      title: 'VAT and TDS',
      lede: `VAT at ${pct(V.standard * 100)}, inclusive or exclusive, with TDS on the amount before VAT.`,
      inputs,
      sourceNote: `${esc(V.source)}. TDS: ${esc(T.source)}. TDS is computed on the amount excluding VAT. Checked ${RATES.checked}.`,
    }),
    mount: (root) => wire(root, compute),
  };
}

export function vatTds({ amount, given = 'incl', tdsRate = 0, vatWh = false }) {
  const r = V.standard;
  const base = given === 'incl' ? amount / (1 + r) : amount;
  const vat = given === 'novat' ? 0 : base * r;
  const invoice = base + vat;
  const tds = base * tdsRate;
  const vatWithheld = vatWh ? vat * V.withholdingShare : 0;
  return { base, vat, invoice, tds, vatWithheld, net: invoice - tds - vatWithheld };
}

function compute(v) {
  const amount = parseAmount(v.amount);
  if (!amount) throw new Error('Enter an amount.');
  const item = T.items.find((i) => i.id === v.tdsType);
  const r = vatTds({ amount, given: v.given, tdsRate: item ? item.rate : 0, vatWh: v.vatWh });
  const rows = [
    ['Taxable value (excluding VAT)', npr(r.base, 2)],
    [`VAT at ${pct(V.standard * 100)}`, npr(r.vat, 2), { indent: true }],
    ['Invoice total', npr(r.invoice, 2), { strong: true }],
  ];
  if (item) rows.push([`TDS: ${item.label} at ${pct(item.rate * 100)}`, npr(-r.tds, 2), { note: 'On the value excluding VAT.' }]);
  if (r.vatWithheld) rows.push([`VAT withheld by the payer (${pct(V.withholdingShare * 100)})`, npr(-r.vatWithheld, 2), { note: V.withholdingSource }]);
  rows.push(['Net amount paid to the supplier', npr(r.net, 2), { strong: true }]);
  return {
    html: headline([['Net payment', npr(r.net, 2), 'main'], ['VAT', npr(r.vat, 2)], ['TDS', npr(r.tds, 2)]]) + working(rows),
    text: `Value ${npr(r.base, 2)}, VAT ${npr(r.vat, 2)}, invoice ${npr(r.invoice, 2)}, TDS ${npr(r.tds, 2)}, net paid ${npr(r.net, 2)}.`,
  };
}
