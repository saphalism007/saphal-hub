// Gratuity and leave encashment under the Labour Act 2074, with SSF contribution split.
import { frame, wire, field, working, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';
import { gratuity } from './_tax.js';
import { esc } from '../lib/dom.js';

const L = RATES.labour;

export function render() {
  const inputs = `
    ${field({ id: 'basic', label: 'Basic salary per month', value: '50,000' })}
    <div class="row2">
      ${field({ id: 'years', label: 'Completed years of service', type: 'number', value: '6', min: 0, step: '1' })}
      ${field({ id: 'months', label: 'Extra months', type: 'number', value: '0', min: 0, max: 11 })}
    </div>
    ${field({ id: 'paid', label: 'Gratuity already deposited or paid', value: '', hint: 'For example amounts deposited with SSF or a gratuity fund.' })}
    <div class="row2">
      ${field({ id: 'home', label: 'Unused home leave days', type: 'number', value: '30', min: 0 })}
      ${field({ id: 'sick', label: 'Unused sick leave days', type: 'number', value: '20', min: 0 })}
    </div>
    ${field({ id: 'daydiv', label: 'Daily wage basis', value: '30', options: [['30', 'Monthly basic divided by 30'], ['26', 'Monthly basic divided by 26']] })}
  `;
  return {
    title: 'Gratuity and leave',
    html: frame({
      title: 'Gratuity and leave encashment',
      lede: `Gratuity at ${pct(L.gratuityRate * 100)} of basic salary for each year, unused leave encashment, and the ${pct(L.ssf.total * 100)} SSF contribution split.`,
      inputs,
      sourceNote: `${esc(L.source)}. Leave caps: home leave up to ${L.homeLeave.maxAccumulate} days, sick leave up to ${L.sickLeave.maxAccumulate} days. Check the employer's bylaws, which may be more generous. Checked ${RATES.checked}.`,
    }),
    mount: (root) => wire(root, compute),
  };
}

function compute(v) {
  const basic = parseAmount(v.basic);
  if (!basic) throw new Error('Enter the monthly basic salary.');
  const years = (parseFloat(v.years) || 0) + (parseFloat(v.months) || 0) / 12;
  const g = gratuity({ monthlyBasic: basic, years });
  const paid = parseAmount(v.paid);
  const daily = basic / (parseFloat(v.daydiv) || 30);
  const home = Math.min(parseFloat(v.home) || 0, L.homeLeave.maxAccumulate);
  const sick = Math.min(parseFloat(v.sick) || 0, L.sickLeave.maxAccumulate);
  const leave = (home + sick) * daily;
  const due = Math.max(0, g - paid) + leave;
  const rows = [
    'Gratuity, section 53',
    ['Annual basic salary', npr(basic * 12)],
    [`Gratuity for ${years.toFixed(2).replace(/\.?0+$/, '')} years at ${pct(L.gratuityRate * 100)}`, npr(g), { note: `${npr(basic * 12)} x ${pct(L.gratuityRate * 100)} x ${years.toFixed(2)}` }],
    ['Less: already deposited or paid', npr(-paid), { indent: true }],
    ['Gratuity payable', npr(Math.max(0, g - paid)), { strong: true }],
    'Leave encashment',
    ['Daily rate', npr(daily, 2)],
    [`Home leave ${home} days`, npr(home * daily), { indent: true }],
    [`Sick leave ${sick} days`, npr(sick * daily), { indent: true }],
    ['Leave encashment', npr(leave), { strong: true }],
    ['Total due on separation', npr(due), { strong: true }],
    'Monthly SSF contribution on this basic salary',
    [`Employer ${pct(L.ssf.employer * 100)}`, npr(basic * L.ssf.employer), { indent: true }],
    [`Employee ${pct(L.ssf.employee * 100)}`, npr(basic * L.ssf.employee), { indent: true }],
    [`Total ${pct(L.ssf.total * 100)}`, npr(basic * L.ssf.total), { strong: true }],
  ];
  return {
    html: headline([['Total due', npr(due), 'main'], ['Gratuity', npr(Math.max(0, g - paid))], ['Leave encashment', npr(leave)]]) + working(rows),
    text: `Gratuity ${npr(Math.max(0, g - paid))}, leave encashment ${npr(leave)}, total ${npr(due)}.`,
  };
}
