// Capital gains tax on land, buildings and shares, FY 2083/84. Gain = sale price less cost and allowable
// costs of buying and selling; rate by asset, seller and holding period (Schedule 1 section 1(4),
// section 95Ka). Private dwelling exemption for a natural person (section 2, non business chargeable asset).
import { frame, wire, field, check, working, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';

const C = RATES.capitalGains;

/**
 * Pure computation. asset: 'land' | 'listed' | 'unlisted'. seller: 'individual' | 'entity' | 'other'.
 * Returns { gain, rate, tax, exempt, reason, final, rateLabel }.
 */
export function capitalGainsTax({ asset, seller, sale, cost, buyCosts = 0, sellCosts = 0, years = 0, days = 0, dwelling = false, compulsory = false, entityRate = RATES.corporate.general }) {
  const gain = sale - cost - buyCosts - sellCosts;
  const out = { gain, rate: 0, tax: 0, exempt: false, reason: '', final: true, rateLabel: '' };
  if (asset === 'land' && seller === 'individual') {
    if (dwelling && years >= C.dwellingYears) return { ...out, exempt: true, reason: `Private dwelling owned and lived in for ${C.dwellingYears} years or more` };
    if (dwelling && sale < C.dwellingSaleBelow) return { ...out, exempt: true, reason: 'Private dwelling sold for less than 10 lakh' };
    if (compulsory) out.rate = C.compulsoryAcquisition, out.rateLabel = 'Compulsory acquisition by government';
    else if (years >= 5) out.rate = C.landBuildingOver5, out.rateLabel = 'Held 5 years or more';
    else out.rate = C.landBuildingUnder5, out.rateLabel = 'Held under 5 years';
  } else if (asset === 'land') {
    // Not a resident individual: the land office collects an advance under 95Ka(6); the gain is taxed in the return.
    out.rate = C.otherPersons95Ka6; out.final = false; out.rateLabel = 'Advance under section 95Ka(6), adjusted in the return';
    out.returnTax = Math.max(0, gain) * entityRate;
  } else if (asset === 'listed') {
    if (seller === 'individual') { const long = days > 365; out.rate = long ? C.listedOver365 : C.listedUpto365; out.rateLabel = long ? 'Listed, held over 365 days' : 'Listed, held 365 days or less'; }
    else if (seller === 'entity') { out.rate = C.listedEntity; out.rateLabel = 'Listed, resident entity'; }
    else { out.rate = C.others; out.rateLabel = 'Listed, other persons'; }
  } else {
    if (seller === 'individual') { out.rate = C.unlistedIndividual; out.rateLabel = 'Unlisted, individual'; }
    else if (seller === 'entity') { out.rate = C.unlistedEntity; out.rateLabel = 'Unlisted, entity'; }
    else { out.rate = C.others; out.rateLabel = 'Unlisted, other persons'; }
  }
  out.tax = Math.max(0, gain) * out.rate;
  return out;
}

export function render() {
  const inputs = `
    ${field({ id: 'asset', label: 'Asset sold', value: 'land', options: [['land', 'Land or building'], ['listed', 'Listed shares (NEPSE)'], ['unlisted', 'Unlisted shares (private company)']] })}
    ${field({ id: 'seller', label: 'Seller', value: 'individual', options: [['individual', 'Resident individual'], ['entity', 'Resident entity (company, firm)'], ['other', 'Other person, for example a non resident']] })}
    ${field({ id: 'sale', label: 'Sale price (NPR)', value: '1,20,00,000', hint: 'For land, the higher of the deed value and the government valuation is usually taken at registration.' })}
    ${field({ id: 'cost', label: 'Cost (NPR)', value: '70,00,000', hint: 'Inherited or gifted: market value when received. Bonus shares: par value. Rights shares: amount paid.' })}
    <div class="row2">${field({ id: 'bc', label: 'Costs of buying (NPR)', value: '0', hint: 'Registration fee, broker, SEBON and DP fees on purchase' })}${field({ id: 'sc', label: 'Costs of selling (NPR)', value: '0', hint: 'Broker commission and fees on sale' })}</div>
    <div data-show="land" class="stack">${field({ id: 'yrs', label: 'Years held', value: '7', hint: 'From registration of purchase to registration of sale.' })}
      ${check('dw', 'Private dwelling of the seller')}${check('ca', 'Compulsorily acquired by government')}</div>
    <div data-show="listed" class="stack" hidden>${field({ id: 'days', label: 'Days held', value: '400', hint: 'Over 365 days gives the lower rate for an individual.' })}</div>`;
  return {
    title: 'Capital gains tax',
    html: frame({ title: 'Capital gains tax', lede: 'Land, buildings and shares, FY 2083/84: gain, rate by asset, seller and holding period, the private dwelling exemption, and the tax collected at source.', inputs, sourceNote: `Rates: ${C.source}. Tax is collected at the land revenue office or by the stock broker under section 95Ka. For an individual it is usually final; an entity adds the gain to its income and adjusts the tax collected in the return.` }),
    mount(root) {
      const sel = root.querySelector('#asset');
      const sync = () => root.querySelectorAll('[data-show]').forEach((el) => { el.hidden = el.dataset.show !== sel.value; });
      sel.addEventListener('change', sync); sync();
      wire(root, (v) => {
        const sale = parseAmount(v.sale); const cost = parseAmount(v.cost);
        if (!sale) throw new Error('Enter the sale price.');
        const r = capitalGainsTax({ asset: v.asset, seller: v.seller, sale, cost, buyCosts: parseAmount(v.bc), sellCosts: parseAmount(v.sc), years: parseAmount(v.yrs), days: parseAmount(v.days), dwelling: v.dw, compulsory: v.ca });
        const rows = [['Sale price', npr(sale)], ['Less cost', `(${npr(cost)})`], ['Less costs of buying', `(${npr(parseAmount(v.bc))})`], ['Less costs of selling', `(${npr(parseAmount(v.sc))})`], ['Gain', npr(r.gain), { strong: true }]];
        if (r.exempt) return { html: headline([['Tax', npr(0), 'main'], ['Gain', npr(r.gain)]]) + working(rows) + `<p class="small section">Exempt: ${r.reason}. The land is not a chargeable asset in the seller's hands. Keep proof such as the residence record and utility bills.</p>`, text: `Gain ${npr(r.gain)}. Exempt: ${r.reason}.` };
        if (r.gain <= 0) return { html: headline([['Tax', npr(0), 'main'], ['Loss', npr(-r.gain)]]) + working(rows) + '<p class="small section">No gain, so no tax. A loss on an investment asset can be set off only against gains as the Act allows; keep the working.</p>', text: `Loss ${npr(-r.gain)}, no tax.` };
        rows.push([`Rate: ${r.rateLabel}`, pct(r.rate * 100)], [r.final ? 'Tax collected at source' : 'Advance tax collected at source', npr(r.tax), { strong: true }]);
        if (!r.final) rows.push(['Tax on the gain in the return at 25% (general rate)', npr(r.returnTax), { note: 'Use the entity\'s own rate if different.' }], ['Balance payable with the return', npr(r.returnTax - r.tax)]);
        return { html: headline([[r.final ? 'Tax' : 'Advance tax', npr(r.tax), 'main'], ['Gain', npr(r.gain)], ['Rate', pct(r.rate * 100)], ['Net in hand', npr(sale - parseAmount(v.sc) - r.tax)]]) + working(rows), text: `Capital gain ${npr(r.gain)} at ${pct(r.rate * 100)} (${r.rateLabel}): tax ${npr(r.tax)}.` };
      });
      return () => sel.removeEventListener('change', sync);
    },
  };
}
