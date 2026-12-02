// AFM and Cost quick calculators: NPV, IRR, WACC, EOQ, break even. Pure arithmetic, no statutory rates.
import { frame, wire, field, working, headline, num, npr, pct, parseAmount } from './_ui.js';
import { esc } from '../lib/dom.js';

const MODES = [['npv', 'NPV and IRR'], ['wacc', 'WACC'], ['eoq', 'EOQ'], ['be', 'Break even']];

export function render() {
  const inputs = `
    ${field({ id: 'mode', label: 'Calculator', value: 'npv', options: MODES })}
    <div data-show="npv" class="stack">
      ${field({ id: 'rate', label: 'Discount rate', type: 'number', value: '10', step: '0.01', suffix: 'percent' })}
      <div class="field"><label for="flows">Cash flows, year 0 first</label>
        <textarea class="input num" id="flows" rows="5">-10,00,000\n4,00,000\n4,00,000\n4,00,000</textarea>
        <span class="xsmall muted">One per line. Outflows negative.</span></div>
    </div>
    <div data-show="wacc" class="stack" hidden>
      <div class="row2">${field({ id: 'e', label: 'Equity value', value: '60,00,000' })}${field({ id: 'ke', label: 'Cost of equity', type: 'number', value: '14', step: '0.01', suffix: '%' })}</div>
      <div class="row2">${field({ id: 'd', label: 'Debt value', value: '40,00,000' })}${field({ id: 'kd', label: 'Cost of debt', type: 'number', value: '10', step: '0.01', suffix: '%' })}</div>
      ${field({ id: 't', label: 'Tax rate', type: 'number', value: '25', step: '0.01', suffix: '%' })}
    </div>
    <div data-show="eoq" class="stack" hidden>
      ${field({ id: 'demand', label: 'Annual demand', value: '12,000', suffix: 'units' })}
      ${field({ id: 'order', label: 'Cost per order', value: '1,500', suffix: 'NPR' })}
      ${field({ id: 'hold', label: 'Holding cost per unit per year', value: '20', suffix: 'NPR' })}
    </div>
    <div data-show="be" class="stack" hidden>
      ${field({ id: 'fixed', label: 'Fixed costs', value: '24,00,000', suffix: 'NPR' })}
      ${field({ id: 'price', label: 'Selling price per unit', value: '500', suffix: 'NPR' })}
      ${field({ id: 'vc', label: 'Variable cost per unit', value: '300', suffix: 'NPR' })}
      ${field({ id: 'target', label: 'Target profit (optional)', value: '', suffix: 'NPR' })}
    </div>`;
  return {
    title: 'AFM and Cost calculators',
    html: frame({ title: 'AFM and Cost calculators', lede: 'NPV, IRR, WACC, EOQ and break even, with the working shown.', inputs }),
    mount(root) {
      const showMode = () => {
        const m = root.querySelector('#mode').value;
        root.querySelectorAll('[data-show]').forEach((el) => { el.hidden = el.dataset.show !== m; });
      };
      root.querySelector('#mode').addEventListener('change', showMode);
      root.querySelector('#flows').addEventListener('input', () => root.querySelector('form').dispatchEvent(new Event('input')));
      showMode();
      wire(root, (v) => compute(v, root));
    },
  };
}

export function npv(rate, flows) { return flows.reduce((s, c, t) => s + c / (1 + rate) ** t, 0); }

export function irr(flows) {
  // Bisection between -99% and 1000%, then a few Newton steps. Returns null if no sign change.
  let lo = -0.99, hi = 10;
  const f = (r) => npv(r, flows);
  if (f(lo) * f(hi) > 0) return null;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (f(lo) * f(mid) <= 0) hi = mid; else lo = mid;
    if (hi - lo < 1e-10) break;
  }
  return (lo + hi) / 2;
}

function compute(v, root) {
  if (v.mode === 'npv') {
    const flows = root.querySelector('#flows').value.split('\n').map((s) => s.trim()).filter(Boolean).map(parseAmount);
    if (flows.length < 2) throw new Error('Enter at least two cash flows.');
    const r = parseFloat(v.rate) / 100;
    const rows = flows.map((c, t) => {
      const df = 1 / (1 + r) ** t;
      return [`Year ${t}: ${npr(c)} x ${df.toFixed(4)}`, npr(c * df)];
    });
    const n = npv(r, flows);
    const i = irr(flows);
    const disc = flows.map((c, t) => c / (1 + r) ** t);
    let cum = 0, payback = null;
    for (let t = 0; t < disc.length; t++) { const prev = cum; cum += disc[t]; if (prev < 0 && cum >= 0) { payback = t - 1 + -prev / disc[t]; break; } }
    return {
      html: headline([['NPV', npr(n), 'main'], ['IRR', i == null ? 'No IRR' : pct(i * 100)], ['Discounted payback', payback == null ? 'Not reached' : `${payback.toFixed(2)} years`]]) +
        working([`Present values at ${pct(r * 100)}`, ...rows, ['Net present value', npr(n), { strong: true }]]),
      text: `NPV at ${pct(r * 100)}: ${npr(n)}. IRR: ${i == null ? 'none' : pct(i * 100)}.`,
    };
  }
  if (v.mode === 'wacc') {
    const E = parseAmount(v.e), D = parseAmount(v.d), ke = +v.ke / 100, kd = +v.kd / 100, t = +v.t / 100;
    if (E + D <= 0) throw new Error('Enter equity and debt values.');
    const we = E / (E + D), wd = D / (E + D), kdt = kd * (1 - t);
    const w = we * ke + wd * kdt;
    return {
      html: headline([['WACC', pct(w * 100), 'main']]) + working([
        ['Weight of equity', `${npr(E)} / ${npr(E + D)} = ${num(we, 4)}`],
        ['Weight of debt', `${npr(D)} / ${npr(E + D)} = ${num(wd, 4)}`],
        ['After tax cost of debt', `${pct(kd * 100)} x (1 - ${pct(t * 100)}) = ${pct(kdt * 100, 3)}`],
        ['Equity component', `${num(we, 4)} x ${pct(ke * 100)} = ${pct(we * ke * 100, 3)}`],
        ['Debt component', `${num(wd, 4)} x ${pct(kdt * 100, 3)} = ${pct(wd * kdt * 100, 3)}`],
        ['WACC', pct(w * 100, 3), { strong: true }],
      ]),
      text: `WACC: ${pct(w * 100, 3)}`,
    };
  }
  if (v.mode === 'eoq') {
    const A = parseAmount(v.demand), O = parseAmount(v.order), H = parseAmount(v.hold);
    if (!(A > 0 && O > 0 && H > 0)) throw new Error('Enter demand, ordering cost and holding cost, all above zero.');
    const q = Math.sqrt((2 * A * O) / H);
    const orders = A / q;
    return {
      html: headline([['EOQ', `${num(q, 0)} units`, 'main'], ['Orders a year', num(orders, 1)], ['Total relevant cost', npr(orders * O + (q / 2) * H)]]) + working([
        ['EOQ = square root of (2 x A x O / H)', ''],
        ['2 x A x O / H', `2 x ${num(A, 0)} x ${num(O, 0)} / ${num(H, 2)} = ${num((2 * A * O) / H, 0)}`],
        ['Economic order quantity', `${num(q, 2)} units`, { strong: true }],
        ['Annual ordering cost', npr(orders * O)],
        ['Annual holding cost', npr((q / 2) * H)],
      ]),
      text: `EOQ: ${num(q, 0)} units, ${num(orders, 1)} orders a year.`,
    };
  }
  const F = parseAmount(v.fixed), P = parseAmount(v.price), V = parseAmount(v.vc), T = parseAmount(v.target);
  const c = P - V;
  if (c <= 0) throw new Error('Selling price must be above variable cost.');
  const units = F / c, ratio = c / P;
  const rows = [
    ['Contribution per unit', `${npr(P)} - ${npr(V)} = ${npr(c)}`],
    ['P/V ratio', pct(ratio * 100)],
    ['Break even units', `${npr(F)} / ${npr(c)} = ${num(units, 2)}`, { strong: true }],
    ['Break even sales', npr(units * P), { strong: true }],
  ];
  if (T) rows.push(['Units for target profit', `(${npr(F)} + ${npr(T)}) / ${npr(c)} = ${num((F + T) / c, 2)}`, { strong: true }]);
  return {
    html: headline([['Break even units', num(Math.ceil(units), 0), 'main'], ['Break even sales', npr(units * P)], ['P/V ratio', pct(ratio * 100)]]) + working(rows),
    text: `Break even: ${num(units, 2)} units, sales ${npr(units * P)}.`,
  };
}
export { esc };
