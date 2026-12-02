// Depreciation by pool under Schedule 2 of the Income Tax Act 2058.
import { frame, wire, field, grid, headline, npr, parseAmount, pct } from './_ui.js';
import { RATES } from '../config/rates.js';
import { esc } from '../lib/dom.js';

const D = RATES.depreciation;
const POOLS = ['A', 'B', 'C', 'D'];

export function render() {
  const poolInputs = POOLS.map((p) => `
    <fieldset class="pool-set"><legend>Pool ${p}: ${esc(D.pools[p].label)} <span class="muted">(${pct(D.pools[p].rate * 100)})</span></legend>
      <div class="row2">${field({ id: `${p}_open`, label: 'Opening base', value: '' })}${field({ id: `${p}_disp`, label: 'Disposal proceeds', value: '' })}</div>
      <div class="row2">${field({ id: `${p}_q1`, label: 'Added Shrawan to Poush', value: '' })}${field({ id: `${p}_q2`, label: 'Added Magh to Chaitra', value: '' })}</div>
      <div class="row2">${field({ id: `${p}_q3`, label: 'Added Baisakh to Ashadh', value: '' })}${field({ id: `${p}_rep`, label: 'Repair and improvement', value: '' })}</div>
    </fieldset>`).join('');
  const inputs = `
    <p class="small muted">Enter amounts for the pools you use. Leave others blank. Pool E (intangibles) is amortised over useful life and is entered below.</p>
    ${poolInputs}
    <fieldset class="pool-set"><legend>Pool E: intangible assets</legend>
      <div class="row2">${field({ id: 'E_cost', label: 'Cost of intangible', value: '' })}${field({ id: 'E_life', label: 'Useful life', type: 'number', value: '', suffix: 'years' })}</div>
    </fieldset>`;
  return {
    title: 'Depreciation by pool',
    html: frame({
      title: 'Depreciation by pool, Schedule 2',
      lede: 'Pool basis with the addition timing rule, repairs above the 7 percent limit, and balancing charges.',
      inputs,
      sourceNote: `Rates and rules: ${esc(D.source)}. ${D.verify ? 'Some figures carry a Verify flag in the rates file.' : ''}`,
    }),
    mount: (root) => wire(root, compute),
  };
}

export function poolCalc({ rate, open = 0, q1 = 0, q2 = 0, q3 = 0, disp = 0, rep = 0 }) {
  // Additions: full in the first four months; two thirds in the middle four; one third in the last four.
  // The balance of later additions is added to the base at the start of the next year.
  const addNow = q1 + (q2 * 2) / 3 + q3 / 3;
  const deferred = q2 / 3 + (q3 * 2) / 3;
  const baseBeforeRepair = open + addNow - disp;
  if (baseBeforeRepair < 0) {
    return { addNow, deferred, base: baseBeforeRepair, repAllowed: rep, repCap: 0, dep: 0, charge: -baseBeforeRepair, closing: deferred, repExcess: 0 };
  }
  const repCap = D.repairLimit * baseBeforeRepair;
  const repAllowed = Math.min(rep, repCap);
  const repExcess = rep - repAllowed;
  const dep = baseBeforeRepair * rate;
  const closing = baseBeforeRepair - dep + deferred + repExcess;
  return { addNow, deferred, base: baseBeforeRepair, repCap, repAllowed, repExcess, dep, charge: 0, closing };
}

function compute(v) {
  let totalDep = 0, totalCharge = 0, totalRep = 0, rows = '', any = false;
  for (const p of POOLS) {
    const vals = { open: parseAmount(v[`${p}_open`]), q1: parseAmount(v[`${p}_q1`]), q2: parseAmount(v[`${p}_q2`]), q3: parseAmount(v[`${p}_q3`]), disp: parseAmount(v[`${p}_disp`]), rep: parseAmount(v[`${p}_rep`]) };
    if (!Object.values(vals).some(Boolean)) continue;
    any = true;
    const r = poolCalc({ rate: D.pools[p].rate, ...vals });
    totalDep += r.dep; totalCharge += r.charge; totalRep += r.repAllowed;
    rows += `<tr class="sub"><th colspan="2">Pool ${p}, ${esc(D.pools[p].label)}</th></tr>
      <tr><td>Opening depreciation base</td><td class="num">${npr(vals.open)}</td></tr>
      <tr><td class="indent">Add: additions counted this year</td><td class="num">${npr(r.addNow)}</td></tr>
      <tr><td class="indent">Less: disposal proceeds</td><td class="num">${npr(-vals.disp)}</td></tr>
      <tr><td>Depreciation base</td><td class="num">${npr(r.base)}</td></tr>
      ${r.charge ? `<tr class="total"><td>Balancing charge, included in income</td><td class="num">${npr(r.charge)}</td></tr>` : `
      <tr><td>Repairs allowed (lower of actual and ${pct(D.repairLimit * 100)} of base ${npr(r.repCap)})</td><td class="num">${npr(r.repAllowed)}</td></tr>
      <tr class="total"><td>Depreciation at ${pct(D.pools[p].rate * 100)}</td><td class="num">${npr(r.dep)}</td></tr>
      <tr><td class="indent">Repairs above the limit, added to the pool</td><td class="num">${npr(r.repExcess)}</td></tr>`}
      <tr><td class="indent">Additions carried to next year</td><td class="num">${npr(r.deferred)}</td></tr>
      <tr><td>Opening base for next year</td><td class="num">${npr(r.closing)}</td></tr>`;
  }
  const eCost = parseAmount(v.E_cost), eLife = parseFloat(v.E_life);
  let eAmort = 0;
  if (eCost && eLife > 0) {
    any = true;
    eAmort = eCost / eLife;
    rows += `<tr class="sub"><th colspan="2">Pool E, intangible assets</th></tr><tr class="total"><td>Amortisation: ${npr(eCost)} over ${eLife} years</td><td class="num">${npr(eAmort)}</td></tr>`;
  }
  if (!any) throw new Error('Enter the opening base or additions for at least one pool.');
  const deduction = totalDep + eAmort + totalRep;
  return {
    html: headline([['Depreciation and amortisation', npr(totalDep + eAmort), 'main'], ['Repairs deductible', npr(totalRep)], ['Balancing charge', npr(totalCharge)]]) +
      grid(rows, ['Working', 'NPR']),
    text: `Depreciation ${npr(totalDep + eAmort)}, repairs deductible ${npr(totalRep)}, balancing charge ${npr(totalCharge)}. Total deduction ${npr(deduction)}.`,
  };
}
