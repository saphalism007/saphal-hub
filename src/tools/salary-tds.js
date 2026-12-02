// Salary TDS for FY 2083/84 under section 87, using the Schedule 1 rates in rates.js.
import { frame, wire, field, check, working, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';
import { slabTax, retirementDeduction } from './_tax.js';
import { esc } from '../lib/dom.js';

const P = RATES.personal;

export function render() {
  const inputs = `
    <div class="row2">
      ${field({ id: 'basic', label: 'Basic salary per month', value: '80,000' })}
      ${field({ id: 'allow', label: 'Allowances per month', value: '20,000', hint: 'Dearness, transport, other cash allowances.' })}
    </div>
    <div class="row2">
      ${field({ id: 'months', label: 'Months of service this year', type: 'number', value: '12', min: 1, max: 12 })}
      ${field({ id: 'bonus', label: 'Bonus, Dashain allowance, other annual pay', value: '80,000' })}
    </div>
    ${field({ id: 'scheme', label: 'Retirement scheme', value: 'ssf', options: [['ssf', 'Contribution based SSF (31% of basic)'], ['pf', 'Provident fund (10% plus 10%)'], ['none', 'None']] })}
    ${field({ id: 'cit', label: 'Own CIT or other approved fund contribution, per year', value: '' })}
    <div class="row2">
      ${field({ id: 'life', label: 'Life insurance premium', value: '', hint: `Allowed up to ${npr(P.lifeInsurance.cap)}.` })}
      ${field({ id: 'health', label: 'Health insurance premium', value: '', hint: `Allowed up to ${npr(P.healthInsurance.cap)}.` })}
    </div>
    <div class="row2">
      ${field({ id: 'house', label: 'Private house insurance premium', value: '', hint: `Allowed up to ${npr(P.houseInsurance.cap)}.` })}
      ${field({ id: 'edu', label: "Children's tuition fees paid", value: '', hint: `25% of fees, up to ${npr(P.childEducation.cap)}.` })}
    </div>
    ${field({ id: 'remote', label: 'Remote area class', value: '', options: [['', 'Not applicable'], ...Object.entries(P.remoteArea.classes).map(([k, v]) => [k, `Class ${k}, ${npr(v)}`])] })}
    ${field({ id: 'medical', label: 'Approved medical expenses (for the 15% credit)', value: '' })}
    ${check('female', 'Resident woman with only employment income (10% rebate)')}
    ${check('disabled', 'Person with disability')}
  `;
  return {
    title: 'Salary TDS',
    html: frame({
      title: `Salary TDS, FY ${RATES.fy}`,
      lede: 'Annual tax and monthly TDS for a resident employee under section 87, with each step shown.',
      inputs,
      sourceNote: `Rates: ${esc(RATES.slabs.source)}. Checked ${RATES.checked}. Figures marked Verify in the rates file are listed in the Verify register.`,
    }),
    mount: (root) => wire(root, compute),
  };
}

export function salaryTax(v) {
  const months = Math.min(12, Math.max(1, parseInt(v.months, 10) || 12));
  const basic = parseAmount(v.basic), allow = parseAmount(v.allow), bonus = parseAmount(v.bonus);
  const basicYear = basic * months;
  const scheme = v.scheme || 'none';
  const employerShare = scheme === 'ssf' ? RATES.labour.ssf.employer : scheme === 'pf' ? RATES.labour.pfRate : 0;
  const employeeShare = scheme === 'ssf' ? RATES.labour.ssf.employee : scheme === 'pf' ? RATES.labour.pfRate : 0;
  const employerContrib = basicYear * employerShare;
  const employeeContrib = basicYear * employeeShare;
  const cit = parseAmount(v.cit);
  const gross = basicYear + allow * months + bonus;
  const assessable = gross + employerContrib;
  const contribution = employerContrib + employeeContrib + cit;
  const retire = retirementDeduction(contribution, assessable);
  const taxable = assessable - retire;

  const life = Math.min(parseAmount(v.life), P.lifeInsurance.cap);
  const health = Math.min(parseAmount(v.health), P.healthInsurance.cap);
  const house = Math.min(parseAmount(v.house), P.houseInsurance.cap);
  const edu = Math.min(parseAmount(v.edu) * P.childEducation.fraction, P.childEducation.cap);
  const remote = v.remote ? P.remoteArea.classes[v.remote] || 0 : 0;
  const disabled = v.disabled ? RATES.slabs.bands[0].upto * P.disabilityReduction.fractionOfFirstBand : 0;
  const reductions = life + health + house + edu + remote + disabled;
  const balance = Math.max(0, taxable - reductions);

  const ssWaived = scheme === 'ssf';
  const slab = slabTax(balance, { ssWaived });
  const ssTaxAmount = slab.rows[0]?.tax || 0;
  const rebate = v.female ? (slab.total - (P.femaleRebate.excludesSsTax ? ssTaxAmount : 0)) * P.femaleRebate.rate : 0;
  const afterRebate = slab.total - rebate;
  const medical = Math.min(parseAmount(v.medical) * P.medicalCredit.rate, P.medicalCredit.cap, afterRebate);
  const tax = Math.max(0, afterRebate - medical);
  return { months, basicYear, gross, employerContrib, employeeContrib, cit, assessable, contribution, retire, taxable, life, health, house, edu, remote, disabled, reductions, balance, slab, rebate, medical, tax, monthly: tax / months, ssWaived };
}

function compute(v) {
  const r = salaryTax(v);
  if (!r.gross) throw new Error('Enter the basic salary to see the working.');
  const rows = [
    'Employment income',
    [`Basic salary for ${r.months} months`, npr(r.basicYear)],
    ['Allowances, bonus and other pay', npr(r.gross - r.basicYear), { indent: true }],
    ["Employer's contribution to SSF or provident fund", npr(r.employerContrib), { indent: true, note: 'Included in employment income.' }],
    ['Assessable income', npr(r.assessable), { strong: true }],
    'Deduction, section 63',
    ['Total retirement contributions', npr(r.contribution), { note: "Employer's and employee's share plus CIT." }],
    ['Allowed: lower of actual, one third, 5,00,000', npr(-r.retire)],
    ['Taxable income', npr(r.taxable), { strong: true }],
    'Reductions under Schedule 1',
  ];
  if (r.life) rows.push(['Life insurance premium', npr(-r.life), { indent: true }]);
  if (r.health) rows.push(['Health insurance premium', npr(-r.health), { indent: true }]);
  if (r.house) rows.push(['Private house insurance premium', npr(-r.house), { indent: true }]);
  if (r.edu) rows.push(["Children's education fees", npr(-r.edu), { indent: true }]);
  if (r.remote) rows.push(['Remote area allowance', npr(-r.remote), { indent: true }]);
  if (r.disabled) rows.push(['Disability reduction', npr(-r.disabled), { indent: true }]);
  if (!r.reductions) rows.push(['None claimed', npr(0), { indent: true }]);
  rows.push(['Balance taxable income', npr(r.balance), { strong: true }], 'Tax by band');
  for (const b of r.slab.rows) {
    rows.push([`${b.label} at ${pct(b.rate * 100)}`, npr(b.tax), { indent: true, note: b.waived ? 'Social security tax not charged for an SSF contributor.' : `On ${npr(b.amount)}` }]);
  }
  rows.push(['Tax before rebate and credit', npr(r.slab.total), { strong: true }]);
  if (r.rebate) rows.push(['Less: 10% rebate for a woman', npr(-r.rebate), { note: 'On tax other than the 1% social security tax. Verify.' }]);
  if (r.medical) rows.push(['Less: medical tax credit', npr(-r.medical)]);
  rows.push(['Annual tax', npr(r.tax), { strong: true }], [`Monthly TDS (over ${r.months} months)`, npr(r.monthly), { strong: true }]);

  return {
    html: headline([['Annual tax', npr(r.tax), 'main'], ['Monthly TDS', npr(r.monthly)], ['Effective rate on assessable income', pct(r.assessable ? (r.tax / r.assessable) * 100 : 0)]]) + working(rows),
    text: `Salary TDS FY ${RATES.fy}: assessable income ${npr(r.assessable)}, taxable ${npr(r.balance)}, annual tax ${npr(r.tax)}, monthly TDS ${npr(r.monthly)}.`,
  };
}
