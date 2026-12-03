// Import landed cost from the customs declaration (pragyapan patra).
// Order of charge follows Customs Act 2082, section 12: customs duty on the customs value; excise on customs value plus
// customs duty; other duties and fees on that total; VAT on customs value plus every duty and fee.
import { frame, wire, field, check, working, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';

const P = (v) => (parseFloat(String(v).replace(/,/g, '')) || 0) / 100;

export function landedCost(i) {
  const invoiceNpr = i.invoiceFcy * i.rate;
  const customsValue = invoiceNpr + i.freight + i.insurance + i.otherCv;
  const cd = customsValue * i.cdRate + i.cdPerUnit * i.qty;
  const exciseBase = customsValue + cd;
  const excise = exciseBase * i.exciseRate + i.excisePerUnit * i.qty;
  const otherBase = exciseBase + excise;
  const other = otherBase * i.otherRate;
  const vatBase = otherBase + other;
  const vat = vatBase * i.vatRate;
  const paidAtCustoms = cd + excise + other + vat + i.ait;
  const after = i.clearing + i.transport + i.bank + i.demurrage;
  const creditVat = i.vatRegistered ? vat : 0;
  const creditExcise = i.exciseCredit ? excise : 0;
  const cost = customsValue + paidAtCustoms - creditVat - creditExcise - i.ait + after;
  return { invoiceNpr, customsValue, cd, exciseBase, excise, otherBase, other, vatBase, vat, paidAtCustoms, after, creditVat, creditExcise, cost, perUnit: i.qty ? cost / i.qty : 0 };
}

export function render() {
  const inputs = `
    <p class="small muted">Copy the figures from the customs declaration and the invoice. Rates for the HS code are on the declaration or in the Customs Tariff of the year.</p>
    ${field({ id: 'invoiceFcy', label: 'Invoice value in foreign currency', value: '10,000', type: 'amount' })}
    ${field({ id: 'rate', label: 'Customs exchange rate (NPR per unit)', value: '136.50', hint: 'The rate the customs office used on the declaration.' })}
    <div class="btn-row"><select class="input" id="fxCur" aria-label="Invoice currency" style="max-width:9rem"><option>USD</option><option>INR</option><option>EUR</option><option>GBP</option><option>CNY</option><option>JPY</option><option>AED</option><option>THB</option></select><button class="btn" type="button" id="fxUse">Use today's NRB selling rate</button></div>
    <span class="xsmall muted" id="fxMsg"></span>
    ${field({ id: 'freight', label: 'Freight up to the Nepal border (NPR)', value: '45,000' })}
    ${field({ id: 'insurance', label: 'Insurance up to the border (NPR)', value: '5,000' })}
    ${field({ id: 'otherCv', label: 'Other costs in the customs value (NPR)', value: '0', hint: 'Loading, commissions or royalties the customs office added.' })}
    ${field({ id: 'qty', label: 'Quantity (units)', value: '1,000' })}
    ${field({ id: 'cd', label: 'Customs duty rate (%)', value: '15', type: 'amount' })}
    ${field({ id: 'cdUnit', label: 'Customs duty per unit, if specific (NPR)', value: '0' })}
    ${field({ id: 'ex', label: 'Excise duty rate (%)', value: '0' })}
    ${field({ id: 'exUnit', label: 'Excise per unit, if specific (NPR)', value: '0' })}
    ${field({ id: 'oth', label: 'Other duty or fee on the value (%)', value: '0', hint: 'For example a road, infrastructure or agricultural reform charge shown on the declaration.' })}
    ${field({ id: 'vat', label: 'VAT rate (%)', value: String(RATES.vat.standard * 100) })}
    ${field({ id: 'ait', label: 'Advance income tax collected at customs (NPR)', value: '0', hint: 'Adjustable against income tax; not a cost.' })}
    ${field({ id: 'clearing', label: 'Clearing agent and customs service charges (NPR)', value: '8,000' })}
    ${field({ id: 'transport', label: 'Transport from customs to the store (NPR)', value: '20,000' })}
    ${field({ id: 'bank', label: 'LC, bank and remittance charges (NPR)', value: '6,000' })}
    ${field({ id: 'demurrage', label: 'Demurrage or late charges (NPR)', value: '0' })}
    ${check('vatReg', 'Importer is VAT registered and uses the goods for taxable supplies (VAT is creditable)', true)}
    ${check('exCredit', 'Excise paid is creditable (registered manufacturer using the goods as raw material)')}
  `;
  return {
    title: 'Import landed cost',
    html: frame({
      title: 'Import landed cost from the pragyapan patra',
      lede: 'Customs value, every duty in the order the Customs Act charges it, the VAT base, and the landed cost per unit for inventory.',
      inputs,
      sourceNote: 'Customs Act 2082, section 12 (order of charge) and section 9 (other taxes collected at customs). VAT Act 2052. Rates differ by HS code and year: take them from the declaration or the current Customs Tariff. Charges after clearance are added to inventory cost under NAS 2 when they bring the goods to their present location.',
    }),
    mount(root) {
      const run = wire(root, compute);
      const onClick = async (e) => {
        if (!e.target.closest('#fxUse')) return;
        const msg = root.querySelector('#fxMsg');
        msg.textContent = 'Fetching from NRB.';
        try {
          const { loadForex } = await import('../lib/forex.js');
          const fx = await loadForex();
          const r = fx.rates.find((x) => x.iso === root.querySelector('#fxCur').value);
          if (!r) throw new Error('That currency is not in the NRB list today.');
          root.querySelector('#rate').value = (r.sell / r.unit).toFixed(4);
          msg.textContent = `NRB selling rate of ${fx.date}${fx.stale ? ' (saved, offline)' : ''}. Customs may notify its own rate; use the declaration figure when you have it.`;
          run();
        } catch (err) { msg.textContent = err.message; }
      };
      root.addEventListener('click', onClick);
      return () => root.removeEventListener('click', onClick);
    },
  };
}

function compute(v) {
  const i = {
    invoiceFcy: parseAmount(v.invoiceFcy), rate: parseAmount(v.rate), freight: parseAmount(v.freight), insurance: parseAmount(v.insurance),
    otherCv: parseAmount(v.otherCv), qty: parseAmount(v.qty), cdRate: P(v.cd), cdPerUnit: parseAmount(v.cdUnit), exciseRate: P(v.ex),
    excisePerUnit: parseAmount(v.exUnit), otherRate: P(v.oth), vatRate: P(v.vat), ait: parseAmount(v.ait), clearing: parseAmount(v.clearing),
    transport: parseAmount(v.transport), bank: parseAmount(v.bank), demurrage: parseAmount(v.demurrage), vatRegistered: v.vatReg, exciseCredit: v.exCredit,
  };
  if (!i.invoiceFcy || !i.rate) throw new Error('Enter the invoice value and the exchange rate.');
  const r = landedCost(i);
  const rows = [
    'Customs value',
    ['Invoice in NPR', npr(r.invoiceNpr, 2), { note: `${i.invoiceFcy.toLocaleString('en-IN')} at ${i.rate}` }],
    ['Freight, insurance and other costs to the border', npr(i.freight + i.insurance + i.otherCv, 2)],
    ['Customs value', npr(r.customsValue, 2), { strong: true }],
    'Paid at customs',
    [`Customs duty${i.cdRate ? ` at ${pct(i.cdRate * 100)}` : ''}`, npr(r.cd, 2), { indent: true }],
    [`Excise on ${npr(r.exciseBase)}${i.exciseRate ? ` at ${pct(i.exciseRate * 100)}` : ''}`, npr(r.excise, 2), { indent: true }],
    [`Other duty or fee on ${npr(r.otherBase)}`, npr(r.other, 2), { indent: true }],
    [`VAT at ${pct(i.vatRate * 100)} on ${npr(r.vatBase)}`, npr(r.vat, 2), { indent: true }],
    ['Advance income tax', npr(i.ait, 2), { indent: true }],
    ['Total paid at customs', npr(r.paidAtCustoms, 2), { strong: true }],
    'Landed cost for inventory',
    ['Customs value plus all charges paid at customs', npr(r.customsValue + r.paidAtCustoms, 2)],
    ['Less VAT credit', npr(-r.creditVat, 2), { indent: true }],
    ['Less excise credit', npr(-r.creditExcise, 2), { indent: true }],
    ['Less advance income tax (adjusted against income tax)', npr(-i.ait, 2), { indent: true }],
    ['Clearing, transport, bank and demurrage', npr(r.after, 2), { indent: true, note: 'Demurrage from the importer\'s delay is often treated as an expense, not inventory cost.' }],
    ['Landed cost', npr(r.cost, 2), { strong: true }],
  ];
  return {
    html: headline([['Landed cost per unit', npr(r.perUnit, 2), 'main'], ['Total landed cost', npr(r.cost)], ['Cash paid at customs', npr(r.paidAtCustoms)]]) + working(rows),
    text: `Customs value ${npr(r.customsValue, 2)}; customs duty ${npr(r.cd, 2)}; excise ${npr(r.excise, 2)}; VAT ${npr(r.vat, 2)}; paid at customs ${npr(r.paidAtCustoms, 2)}; landed cost ${npr(r.cost, 2)}, per unit ${npr(r.perUnit, 2)}.`,
  };
}
