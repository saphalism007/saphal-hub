// Foreign branch (permanent establishment) tax: tax on the Nepal profit at the entity rate, then 5% on the
// amount repatriated to the head office (Schedule 1 section 2(6)), and what reaches the head office.
import { frame, wire, field, working, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';

const NR = RATES.nonResident;

/** Pure: profit is taxable income of the branch; repatriate is the amount sent abroad (blank means all after tax). */
export function branchTax({ profit, rate = RATES.corporate.general, repatriate = null, adv = 0 }) {
  const tax = Math.max(0, profit) * rate;
  const after = profit - tax;
  const sent = repatriate == null ? Math.max(0, after) : Math.min(Math.max(0, repatriate), Math.max(0, after));
  const rtax = sent * NR.branchRepatriation;
  const net = sent - rtax;
  return { tax, after, sent, rtax, net, total: tax + rtax, effective: profit > 0 ? (tax + rtax) / profit : 0, payable: tax - adv, retained: after - sent };
}

export function render() {
  const inputs = `
    ${field({ id: 'profit', label: 'Taxable income of the branch in Nepal (NPR)', value: '1,00,00,000', hint: 'Use the Business income tax tool first if you start from the accounts.' })}
    ${field({ id: 'rate', label: 'Entity rate', value: String(RATES.corporate.general), options: [[String(RATES.corporate.general), `General, ${pct(RATES.corporate.general * 100)}`], [String(RATES.corporate.banksAndFinance), `Banks, telecom, insurance and others, ${pct(RATES.corporate.banksAndFinance * 100)}`], [String(RATES.corporate.specialIndustry), `Special industry, ${pct(RATES.corporate.specialIndustry * 100)}`]] })}
    ${field({ id: 'rep', label: 'Amount to send to the head office (NPR)', value: '', hint: 'Leave blank to send all profit after tax.' })}
    ${field({ id: 'adv', label: 'Advance tax and TDS already paid (NPR)', value: '0' })}
    ${field({ id: 'fx', label: 'Exchange rate, NPR for one unit of the head office currency (optional)', value: '', hint: 'For example the NRB buying rate for USD on the remittance date.' })}`;
  return {
    title: 'Foreign branch tax and repatriation',
    html: frame({ title: 'Foreign branch tax and repatriation', lede: 'For a branch of a foreign company in Nepal: tax on the profit, 5% on profit sent to the head office, and what the head office receives.', inputs, sourceNote: `${NR.source}. Rates: ${RATES.corporate.source}. Repatriation also needs bank approval with audited accounts and tax clearance; see the guide on repatriating money.` }),
    mount: (root) => wire(root, (v) => {
      const profit = parseAmount(v.profit);
      if (!profit) throw new Error('Enter the taxable income.');
      const r = branchTax({ profit, rate: +v.rate, repatriate: String(v.rep).trim() ? parseAmount(v.rep) : null, adv: parseAmount(v.adv) });
      const fx = parseAmount(v.fx);
      const rows = [['Taxable income in Nepal', npr(profit)], [`Tax at ${pct(+v.rate * 100)}`, npr(r.tax), { strong: true }], ['Less advance tax and TDS', `(${npr(parseAmount(v.adv))})`], ['Tax payable with the return', npr(r.payable)], ['Profit after tax', npr(r.after)], ['Sent to head office', npr(r.sent)], [`Tax on repatriation at ${pct(NR.branchRepatriation * 100)}`, npr(r.rtax), { strong: true }], ['Head office receives', npr(r.net), { strong: true }], ['Kept in the branch', npr(r.retained)], ['Total Nepal tax on this profit', npr(r.total)], ['Effective rate', pct(r.effective * 100)]];
      if (fx) rows.push(['Head office receives, in its currency', (r.net / fx).toLocaleString('en-US', { maximumFractionDigits: 2 })]);
      return { html: headline([['Head office receives', npr(r.net), 'main'], ['Total tax', npr(r.total)], ['Effective rate', pct(r.effective * 100)]]) + working(rows), text: `Branch profit ${npr(profit)}: tax ${npr(r.tax)}, repatriation tax ${npr(r.rtax)}, head office receives ${npr(r.net)}. Effective rate ${pct(r.effective * 100)}.` };
    }),
  };
}
