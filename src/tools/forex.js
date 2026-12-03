// Live NRB exchange rates with a converter. Rates come from Nepal Rastra Bank each day and stay on the device.
import { loadForex, convert, FX_SOURCE } from '../lib/forex.js';
import { frame, wire, field, headline, grid, num, parseAmount } from './_ui.js';
import { esc } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { formatBoth } from '../lib/nepali-date.js';

const TOP = ['USD', 'INR', 'EUR', 'GBP', 'AUD', 'CAD', 'JPY', 'CNY', 'AED', 'QAR', 'SAR', 'MYR', 'KRW'];

export function render() {
  const inputs = `
    <div id="fx-status" class="small muted">Fetching today's rates from Nepal Rastra Bank.</div>
    ${field({ id: 'amt', label: 'Amount', value: '1,000' })}
    ${field({ id: 'cur', label: 'Currency', value: 'USD', options: [['USD', 'USD, U.S. Dollar']] })}
    ${field({ id: 'dir', label: 'Convert', value: 'to', options: [['to', 'Foreign currency to NPR'], ['from', 'NPR to foreign currency']] })}
    ${field({ id: 'side', label: 'Rate', value: 'buy', options: [['buy', 'Buying rate (bank buys from you)'], ['sell', 'Selling rate (bank sells to you)']] })}
    <button class="btn" type="button" id="fx-refresh">${icon('RefreshCw')} Refresh from NRB</button>`;
  return {
    title: 'NRB exchange rates',
    html: frame({
      title: 'NRB exchange rates, live',
      lede: 'Today\'s reference rates published by Nepal Rastra Bank, with a converter. The last rates fetched stay on this device for offline use.',
      inputs,
      sourceNote: `Source: Nepal Rastra Bank, <a href="${FX_SOURCE}" target="_blank" rel="noopener">nrb.org.np/forex</a>. These are NRB reference rates. Banks and money changers quote their own rates; customs uses the rate it notifies for the declaration date. For books, NAS 21 and NFRS use the spot rate on the transaction date and the closing rate at the reporting date.`,
    }),
    mount(root) {
      let fx = null;
      const status = root.querySelector('#fx-status');
      const sel = root.querySelector('#cur');
      const run = wire(root, (v) => {
        if (!fx) throw new Error('Rates are loading.');
        const r = fx.rates.find((x) => x.iso === v.cur) || fx.rates[0];
        const amt = parseAmount(v.amt);
        const toNpr = v.dir === 'to';
        const out = convert(amt, r, { toNpr, side: v.side });
        const per = (v.side === 'sell' ? r.sell : r.buy) / r.unit;
        const rows = fx.rates.map((x) => `<tr><td>${esc(x.iso)} <span class="muted">${esc(x.name)}${x.unit > 1 ? `, per ${x.unit}` : ''}</span></td><td class="num">${num(x.buy)}</td><td class="num">${num(x.sell)}</td></tr>`).join('');
        return {
          html: headline([[toNpr ? `${num(amt)} ${r.iso} in NPR` : `NPR ${num(amt)} in ${r.iso}`, toNpr ? `NPR ${num(out)}` : `${r.iso} ${num(out)}`, 'main'], ['Rate for 1 ' + r.iso, `NPR ${num(per, 4)}`]]) +
            `<h3 class="calc-h">All rates on ${esc(fx.date)}</h3>` + grid(rows, ['Currency', 'Buying', 'Selling']),
          text: `${toNpr ? `${num(amt)} ${r.iso} = NPR ${num(out)}` : `NPR ${num(amt)} = ${r.iso} ${num(out)}`} at NRB ${v.side}ing rate of ${fx.date} (NPR ${num(per, 4)} per ${r.iso}).`,
        };
      });
      const load = async (force) => {
        status.textContent = 'Fetching today\'s rates from Nepal Rastra Bank.';
        try {
          fx = await loadForex({ force });
          const keep = sel.value;
          const order = [...fx.rates].sort((a, b) => (TOP.indexOf(a.iso) + 1 || 99) - (TOP.indexOf(b.iso) + 1 || 99));
          sel.innerHTML = order.map((x) => `<option value="${esc(x.iso)}"${x.iso === keep ? ' selected' : ''}>${esc(x.iso)}, ${esc(x.name)}</option>`).join('');
          const d = new Date(`${fx.date}T00:00:00`);
          status.textContent = `${fx.stale ? 'Offline: showing the last rates saved, ' : 'Rates for '}${formatBoth(d)}${fx.stale ? '.' : ', from NRB.'}`;
        } catch (e) { status.textContent = e.message; }
        run();
      };
      const onClick = (e) => { if (e.target.closest('#fx-refresh')) load(true); };
      root.addEventListener('click', onClick);
      load(false);
      return () => root.removeEventListener('click', onClick);
    },
  };
}
