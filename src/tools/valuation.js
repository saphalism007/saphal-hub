// Business valuation: discounted cash flow (free cash flow to the firm), with net asset and earnings multiple cross checks.
import { frame, wire, field, working, headline, grid, npr, pct, parseAmount } from './_ui.js';

const list = (s) => String(s).split(/[\s;]+/).map((x) => parseFloat(x.replace(/,/g, ''))).filter((x) => !Number.isNaN(x));

export function dcf({ fcf, wacc, g, netDebt, shares = 0 }) {
  if (wacc <= g) throw new Error('The discount rate must be higher than the long term growth rate.');
  const pv = fcf.map((c, i) => c / (1 + wacc) ** (i + 1));
  const n = fcf.length;
  const tv = fcf[n - 1] * (1 + g) / (wacc - g);
  const pvTv = tv / (1 + wacc) ** n;
  const ev = pv.reduce((a, b) => a + b, 0) + pvTv;
  const equity = ev - netDebt;
  return { pv, tv, pvTv, ev, equity, perShare: shares ? equity / shares : 0, tvShare: pvTv / ev };
}

export function render() {
  const inputs = `
    ${field({ id: 'fcf', label: 'Free cash flow to the firm, years 1 to 5 (NPR, separated by spaces)', value: '1,20,00,000 1,35,00,000 1,50,00,000 1,62,00,000 1,75,00,000', type: 'text', hint: 'EBIT after tax, plus depreciation, less capital expenditure and the increase in working capital.' })}
    ${field({ id: 'wacc', label: 'Discount rate, WACC (%)', value: '14' })}
    ${field({ id: 'g', label: 'Growth after the forecast (%)', value: '5' })}
    ${field({ id: 'debt', label: 'Debt (NPR)', value: '3,00,00,000' })}
    ${field({ id: 'cash', label: 'Cash and surplus assets (NPR)', value: '50,00,000' })}
    ${field({ id: 'shares', label: 'Number of shares', value: '10,00,000' })}
    ${field({ id: 'nav', label: 'Net assets at fair value, for the asset method (NPR)', value: '7,50,00,000' })}
    ${field({ id: 'pat', label: 'Maintainable profit after tax, for the earnings method (NPR)', value: '1,10,00,000' })}
    ${field({ id: 'pe', label: 'Price to earnings multiple', value: '9' })}`;
  return {
    title: 'Business valuation',
    html: frame({ title: 'Business valuation: DCF with cross checks', lede: 'Enterprise and equity value by discounted cash flow, with the net asset and earnings multiple methods side by side.', inputs, sourceNote: 'Method follows the income, asset and market approaches used in valuation practice (IVS 105). Choose the discount rate with care: in Nepal it is usually built from the government bond yield, an equity risk premium and size or company specific premiums. See the Advisory module for guidance.' }),
    mount: (root) => wire(root, (v) => {
      const fcf = list(v.fcf);
      if (!fcf.length) throw new Error('Enter at least one year of free cash flow.');
      const netDebt = parseAmount(v.debt) - parseAmount(v.cash);
      const shares = parseAmount(v.shares);
      const r = dcf({ fcf, wacc: parseAmount(v.wacc) / 100, g: parseAmount(v.g) / 100, netDebt, shares });
      const nav = parseAmount(v.nav); const earn = parseAmount(v.pat) * parseAmount(v.pe);
      const rows = fcf.map((c, i) => `<tr><td>Year ${i + 1}</td><td class="num">${npr(c)}</td><td class="num">${(1 / (1 + parseAmount(v.wacc) / 100) ** (i + 1)).toFixed(4)}</td><td class="num">${npr(r.pv[i])}</td></tr>`).join('');
      const per = (x) => shares ? ` (${npr(x / shares, 2)} a share)` : '';
      return {
        html: headline([['Equity value, DCF', npr(r.equity), 'main'], ['Per share', shares ? npr(r.perShare, 2) : 'n/a'], ['Enterprise value', npr(r.ev)]]) +
          grid(rows, ['Year', 'Cash flow', 'Discount factor', 'Present value']) +
          working([
            ['Present value of forecast cash flows', npr(r.ev - r.pvTv)],
            ['Terminal value at the end of the forecast', npr(r.tv), { note: 'Last year cash flow times (1 + g), divided by (WACC less g).' }],
            ['Present value of the terminal value', npr(r.pvTv), { note: `${pct(r.tvShare * 100, 1)} of enterprise value. Above about 75% the result rests mainly on the growth assumption.` }],
            ['Enterprise value', npr(r.ev), { strong: true }],
            ['Less net debt', npr(-netDebt)],
            ['Equity value, DCF', npr(r.equity) + per(r.equity), { strong: true }],
            'Cross checks',
            ['Net asset method', nav ? npr(nav) + per(nav) : 'n/a'],
            ['Earnings multiple method', earn ? npr(earn) + per(earn) : 'n/a'],
          ]),
        text: `DCF equity value ${npr(r.equity)}; enterprise value ${npr(r.ev)}; net assets ${npr(nav)}; earnings method ${npr(earn)}.`,
      };
    }),
  };
}
