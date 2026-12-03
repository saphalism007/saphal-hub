// Paying a foreign party from Nepal: withholding tax by type of payment (sections 88, 89, 92), the treaty
// interest cap where it applies (section 73), reverse charge VAT on imported services (VAT Act section 8(2)),
// and grossing up when the contract promises the foreign party a net amount.
import { frame, wire, field, check, working, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';
import { COUNTRIES, countryById, interestCap } from '../config/countries.js';

const NR = RATES.nonResident;
const TYPES = [
  ['service', 'Service fee, consultancy, technical fee', true],
  ['royalty', 'Royalty, licence, software licence', true],
  ['interest', 'Interest on a loan', false],
  ['dividend', 'Dividend to a foreign shareholder', false],
  ['contract', 'Contract payment (supply, construction, installation)', false],
];

/** Pure. Returns { rate, wht, net, gross, vat, note }. */
export function foreignPayment({ type, amount, country = '', bank = false, grossUp = false, vatOnService = true }) {
  let rate = NR[type] ?? NR.service;
  let note = '';
  if (type === 'interest') {
    const cap = interestCap(country, bank);
    if (cap < rate) { rate = cap; note = `Treaty cap for ${countryById[country]?.name || country}`; }
  }
  const gross = grossUp ? amount / (1 - rate) : amount;
  const wht = gross * rate;
  const isService = TYPES.find((t) => t[0] === type)?.[2];
  const vat = isService && vatOnService ? gross * NR.vatReverseCharge : 0;
  return { rate, gross, wht, net: gross - wht, vat, note, cost: gross + vat };
}

export function render() {
  const inputs = `
    ${field({ id: 'type', label: 'Payment', value: 'service', options: TYPES.map(([k, l]) => [k, l]) })}
    ${field({ id: 'amt', label: 'Amount (NPR)', value: '10,00,000', hint: 'The invoice amount, or the net amount promised if you tick gross up.' })}
    ${field({ id: 'cty', label: 'Country of the payee', value: '', options: [['', 'Choose'], ...COUNTRIES.map((c) => [c.id, `${c.name}${c.treaty ? ', treaty' : ''}`])] })}
    ${check('bank', 'Payee is a bank (for interest)')}
    ${check('gross', 'Contract promises the payee a net amount (gross up)')}
    ${check('vat', 'Service used in Nepal: reverse charge VAT applies', true)}`;
  return {
    title: 'Paying a foreign party',
    html: frame({ title: 'Paying a foreign party: TDS, treaty and VAT', lede: 'Withholding tax on service fees, royalty, interest, dividends and contract payments to a non resident, the treaty cap on interest, reverse charge VAT and gross up.', inputs, sourceNote: `${NR.source}. Treaty interest caps per ICAN CAP III Advanced Taxation (Sixth Edition); confirm the treaty article and keep the payee's tax residence certificate before applying a lower rate. Foreign currency payments also need bank approval with the tax deposit voucher.` }),
    mount: (root) => wire(root, (v) => {
      const amount = parseAmount(v.amt);
      if (!amount) throw new Error('Enter the amount.');
      const r = foreignPayment({ type: v.type, amount, country: v.cty, bank: v.bank, grossUp: v.gross, vatOnService: v.vat });
      const rows = [['Gross payment', npr(r.gross)], [`Withholding tax at ${pct(r.rate * 100)}${r.note ? ` (${r.note})` : ''}`, npr(r.wht), { strong: true }], ['Net remitted to the payee', npr(r.net), { strong: true }]];
      if (r.vat) rows.push(['Reverse charge VAT payable by you', npr(r.vat), { note: 'Claimable as input credit where the service is used for taxable supplies.' }]);
      rows.push(['Total cost to you', npr(r.cost)]);
      return { html: headline([['Withholding tax', npr(r.wht), 'main'], ['Net to payee', npr(r.net)], ['Rate', pct(r.rate * 100)]]) + working(rows) + '<p class="xsmall muted section">Deposit the tax and file e-TDS by the 25th of the following month. The tax is final for the non resident (section 92) unless the payee has a permanent establishment in Nepal.</p>', text: `Payment ${npr(r.gross)}: withholding ${npr(r.wht)} at ${pct(r.rate * 100)}, net ${npr(r.net)}${r.vat ? `, reverse charge VAT ${npr(r.vat)}` : ''}.` };
    }),
  };
}
