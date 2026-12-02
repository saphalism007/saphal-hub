// Payroll calculator: salary structure, annual tax, 12 month salary sheet and deposit schedule,
// for an SSF enrolled employee or under the older provident fund and gratuity scheme.
import { frame, wire, field, check, working, headline, npr, num, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';
import { payroll, FY_MONTHS } from './_payroll.js';
import { bsToAd, formatAd, MONTHS_EN } from '../lib/nepali-date.js';
import { esc } from '../lib/dom.js';

const L = RATES.labour;
const fyStart = +RATES.fy.slice(0, 4);
const SCHEMES = [
  ['ssf', 'SSF enrolled (employer 20%, employee 11% of basic)'],
  ['pf', 'Not in SSF: provident fund 10% plus 10%, gratuity 8.33%'],
  ['none', 'Not in SSF: no provident fund or gratuity deposit'],
];

/** Due date in the month after FY month index i (0 = Shrawan), on the given day. */
function dueAfter(i, day) {
  const bsMonth = ((i + 4) % 12) + 1; // Shrawan (i = 0) is BS month 4; the deposit falls in the next month
  const y = i >= 8 ? fyStart + 1 : fyStart; // Chaitra salary onward is deposited in the next BS year
  try { return `${day} ${MONTHS_EN[bsMonth - 1]} ${y} (${formatAd(bsToAd(y, bsMonth, day))})`; } catch { return `${day} ${MONTHS_EN[bsMonth - 1]} ${y}`; }
}

export function render() {
  const inputs = `
    ${field({ id: 'scheme', label: 'Retirement scheme', value: 'ssf', options: SCHEMES })}
    ${field({ id: 'gross', label: 'Annual gross salary, including festival allowance', value: '18,00,000', hint: 'The agreed yearly salary. The employer contribution is paid on top of this.' })}
    <div class="row2">
      ${field({ id: 'basic', label: 'Basic salary per month', value: String(L.minimumBasic), hint: `Minimum ${npr(L.minimumBasic)}.` })}
      ${field({ id: 'da', label: 'Dearness allowance per month', value: String(L.minimumDearness), hint: `Minimum ${npr(L.minimumDearness)}.` })}
    </div>
    <div class="row2">
      ${field({ id: 'festivalMonth', label: 'Festival allowance paid in', value: '2', options: FY_MONTHS.map((m, i) => [String(i), m]) })}
      ${field({ id: 'cit', label: "Employee's own CIT or approved fund, per year", value: '' })}
    </div>
    ${check('gratuity', 'Not in SSF: deposit gratuity of 8.33% of basic each month', true)}
    <div class="row2">
      ${field({ id: 'life', label: 'Life insurance premium', value: '' })}
      ${field({ id: 'health', label: 'Health insurance premium', value: '' })}
    </div>
    ${field({ id: 'house', label: 'Private house insurance premium', value: '' })}
    ${check('female', 'Woman with only employment income (10% rebate)')}
  `;
  return {
    title: 'Payroll, SSF and non SSF',
    html: frame({
      title: `Payroll, SSF and non SSF, FY ${RATES.fy}`,
      lede: 'Salary structure, annual tax, the month by month salary sheet and the deposit schedule for one employee. Basic salary and dearness allowance are set first; the rest of the gross becomes other allowance.',
      inputs,
      sourceNote: `Minimum wage from 1 Shrawan 2082. SSF: ${esc(L.source)}. Tax: ${esc(RATES.slabs.source)}. The 1% social security tax is not charged to an SSF contributor. Other allowance is rounded each month and the difference, with the balancing TDS, falls in Ashadh. Checked ${RATES.checked}.`,
    }),
    mount: (root) => wire(root, compute),
  };
}

function compute(v) {
  const r = payroll({
    scheme: v.scheme, gross: parseAmount(v.gross), basic: parseAmount(v.basic) || L.minimumBasic, da: parseAmount(v.da),
    festivalMonth: +v.festivalMonth, gratuity: !!v.gratuity, cit: parseAmount(v.cit),
    life: parseAmount(v.life), health: parseAmount(v.health), house: parseAmount(v.house), female: !!v.female,
  });
  const ssf = r.scheme === 'ssf';
  const erLabel = ssf ? 'Employer SSF (20%)' : r.scheme === 'pf' ? `Employer PF (10%)${r.er.gratuity ? ' and gratuity (8.33%)' : ''}` : 'Employer contribution';
  const eeLabel = ssf ? 'Employee SSF (11%)' : 'Employee PF (10%)';

  const structure = working([
    'Monthly structure',
    ['Basic salary', npr(r.basic), { note: r.minimumOk ? 'At or above the minimum.' : 'Below the statutory minimum. Review.' }],
    ['Dearness allowance', npr(r.da)],
    ['Other allowance', npr(r.otherPm), { note: `Ashadh ${npr(r.otherAshadh)} after rounding.` }],
    ['Monthly gross, excluding festival allowance', npr(r.basic + r.da + r.otherPm), { strong: true }],
    [`Festival allowance, ${FY_MONTHS[r.festivalMonth]}`, npr(r.festival), { note: 'Labour Act 2074, section 37: one month of basic salary.' }],
    'Contributions per month',
    ...(ssf ? [
      ['Employer, 20% of basic', npr(r.er.ssf), { note: '10% provident fund, 8.33% gratuity, 1.67% other schemes.' }],
      ['Employee, 11% of basic', npr(r.ee.ssf), { note: '10% provident fund, 1% other schemes.' }],
      ['Total deposit to SSF, 31%', npr(r.er.ssf + r.ee.ssf), { strong: true }],
    ] : r.scheme === 'pf' ? [
      ['Employer provident fund, 10% of basic', npr(r.er.pf)],
      ['Employer gratuity, 8.33% of basic', npr(r.er.gratuity || 0), { note: r.er.gratuity ? 'Deposited to an approved fund such as CIT.' : 'Not deposited monthly; provide for it.' }],
      ['Employee provident fund, 10% of basic', npr(r.ee.pf)],
    ] : [['No retirement deposit', npr(0)]]),
    ['Annual cost to the employer', npr(r.ctcYear), { strong: true, note: 'Annual gross plus employer contributions.' }],
  ]);

  const tax = [
    'Income from employment',
    ['Gross salary for the year', npr(r.gross)],
    [`Add: ${erLabel} for the year`, npr(r.erYear)],
    ['Assessable income', npr(r.assessable), { strong: true }],
    'Section 63 retirement contribution',
    ['Actual contribution, employer and employee' + (r.cit ? ' and CIT' : ''), npr(r.contribution), { indent: true }],
    ['One third of assessable income', npr(r.third), { indent: true }],
    ['Cash limit', npr(RATES.personal.retirementContribution.capAmount), { indent: true }],
    ['Allowed, the lowest of the three', npr(-r.retire)],
  ];
  if (r.life) tax.push(['Life insurance premium', npr(-r.life)]);
  if (r.health) tax.push(['Health insurance premium', npr(-r.health)]);
  if (r.house) tax.push(['Private house insurance premium', npr(-r.house)]);
  tax.push(['Taxable income', npr(r.taxable), { strong: true }], 'Tax by band');
  for (const b of r.slab.rows) tax.push([`${b.label} at ${pct(b.rate * 100)}`, npr(b.tax), { indent: true, note: b.waived ? 'Social security tax not charged to an SSF contributor.' : `On ${npr(b.amount)}` }]);
  tax.push(['Tax before rebate', npr(r.slab.total), { strong: true }]);
  if (r.rebate) tax.push(['Less: 10% rebate for a woman', npr(-r.rebate), { note: 'On tax other than the 1% social security tax. Verify.' }]);
  tax.push(['Annual tax, rounded', npr(r.netTax), { strong: true }],
    [`of which social security tax, revenue code ${RATES.revenueCodes.socialSecurityTax}`, npr(r.sstYear), { indent: true }],
    [`of which remuneration tax, revenue code ${RATES.revenueCodes.remunerationTax}`, npr(r.remTaxYear), { indent: true }]);

  const head = ['Month', 'Basic', 'DA', 'Other', 'Festival', 'Gross', erLabel, eeLabel, 'SST 1%', 'TDS', 'Net pay'];
  const cell = (n) => `<td class="num">${num(n, 0)}</td>`;
  const sheet = `<div class="table-wrap"><table class="working payroll-sheet"><thead><tr>${head.map((h, i) => `<th${i ? ' class="num"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>
    ${r.months.map((m) => `<tr><td>${m.name}</td>${[m.basic, m.da, m.other, m.festival, m.gross, m.er, m.ee, m.sst, m.tds, m.net].map(cell).join('')}</tr>`).join('')}
    <tr class="total"><td>Total</td>${['basic', 'da', 'other', 'festival', 'gross', 'er', 'ee', 'sst', 'tds', 'net'].map((k) => cell(r.totals[k])).join('')}</tr>
  </tbody></table></div>`;

  const depositHead = ['Salary month', ssf ? 'SSF 31%, due' : r.scheme === 'pf' ? 'PF and gratuity' : 'Retirement', 'SST and TDS, due'];
  const deposits = `<div class="table-wrap"><table class="working"><thead><tr>${depositHead.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>
    ${r.months.map((m, i) => `<tr><td>${m.name}</td><td>${r.scheme === 'none' ? 'None' : `${npr(m.er + m.ee)}${ssf ? `, by ${esc(dueAfter(i, 15))}` : ', to the fund as its rules require'}`}</td><td>${npr(m.sst + m.tds)} by ${esc(dueAfter(i, 25))}</td></tr>`).join('')}
  </tbody></table></div>`;

  const checks = `<p class="small muted">Checks: twelve months of gross ${r.checks.grossAgrees ? 'agree' : 'do not agree'} with the annual gross; twelve months of SST and TDS ${r.checks.taxAgrees ? 'agree' : 'do not agree'} with the annual tax. ${r.minimumOk ? '' : 'Basic or dearness allowance is below the minimum wage.'}</p>`;

  const avgNet = r.totals.net / 12;
  return {
    html: headline([['Annual tax', npr(r.netTax), 'main'], ['Monthly TDS (Shrawan to Jestha)', npr(r.months[0].sst + r.months[0].tds)], ['Average net pay a month', npr(avgNet)], ['Annual cost to employer', npr(r.ctcYear)]]) +
      `<h3 class="section-title">Salary structure</h3>${structure}
       <h3 class="section-title">Annual tax computation</h3>${working(tax)}
       <h3 class="section-title">Salary sheet, FY ${RATES.fy} (NPR)</h3>${sheet}
       <h3 class="section-title">Deposit schedule</h3>${deposits}${checks}`,
    text: `Payroll FY ${RATES.fy} (${SCHEMES.find(([k]) => k === r.scheme)[1]}): gross ${npr(r.gross)}, basic ${npr(r.basic)}, DA ${npr(r.da)}, other ${npr(r.otherPm)} a month, festival ${npr(r.festival)}. Assessable ${npr(r.assessable)}, taxable ${npr(r.taxable)}, annual tax ${npr(r.netTax)} (SST ${npr(r.sstYear)}, remuneration tax ${npr(r.remTaxYear)}). Monthly TDS ${npr(r.months[0].sst + r.months[0].tds)}, Ashadh ${npr(r.months[11].sst + r.months[11].tds)}. Cost to employer ${npr(r.ctcYear)}.`,
  };
}
