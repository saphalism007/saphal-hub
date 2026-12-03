// Retirement and insurance tax saver: how much more an individual can put into CIT, SSF or an approved
// provident fund (section 63) and insurance (Schedule 1) this year, and the tax each saves at their slab.
import { frame, wire, field, working, headline, npr, pct, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';
import { slabTax } from './_tax.js';

const P = RATES.personal;
const R = P.retirementContribution;

/** Pure: assessable income, current retirement contributions (employer plus employee plus CIT), premiums. */
export function taxSaver({ assessable, contribution = 0, life = 0, health = 0, ssWaived = false }) {
  const cap = Math.min(assessable * R.capFraction, R.capAmount);
  const allowedNow = Math.min(contribution, cap);
  const room = Math.max(0, cap - contribution);
  const lifeRoom = Math.max(0, P.lifeInsurance.cap - life);
  const healthRoom = Math.max(0, P.healthInsurance.cap - health);
  const insNow = Math.min(life, P.lifeInsurance.cap) + Math.min(health, P.healthInsurance.cap);
  const taxableNow = Math.max(0, assessable - allowedNow - insNow);
  const taxNow = slabTax(taxableNow, { ssWaived }).total;
  const taxRet = slabTax(Math.max(0, taxableNow - room), { ssWaived }).total;
  const taxAll = slabTax(Math.max(0, taxableNow - room - lifeRoom - healthRoom), { ssWaived }).total;
  return { cap, allowedNow, room, lifeRoom, healthRoom, taxableNow, taxNow, saveRet: taxNow - taxRet, saveAll: taxNow - taxAll, taxAll };
}

export function render() {
  const inputs = `
    ${field({ id: 'ass', label: 'Assessable income for the year (NPR)', value: '19,00,000', hint: 'Salary, allowances, bonus and the employer\'s retirement contribution.' })}
    ${field({ id: 'con', label: 'Retirement contributions already this year (NPR)', value: '2,00,000', hint: 'Employer and employee SSF or PF, plus CIT you already pay.' })}
    <div class="row2">${field({ id: 'life', label: 'Life insurance premium (NPR)', value: '0' })}${field({ id: 'health', label: 'Health insurance premium (NPR)', value: '0' })}</div>
    ${field({ id: 'ss', label: 'Social security band', value: 'no', options: [['no', 'Charged (not an SSF contributor)'], ['yes', 'Waived (SSF contributor or pension)']] })}`;
  return {
    title: 'Tax saver: CIT, SSF and insurance',
    html: frame({ title: 'Tax saver: CIT, SSF and insurance', lede: 'How much more you can put into CIT, SSF or an approved fund, and into life and health insurance, before Ashadh end, and the tax each step saves.', inputs, sourceNote: `Retirement contribution: ${R.source}, lower of actual, one third of assessable income and ${npr(R.capAmount)}. Insurance: ${P.lifeInsurance.source}; ${P.healthInsurance.source}. CIT accepts lump sum deposits during the year; check the fund's cut off date before Ashadh end.` }),
    mount: (root) => wire(root, (v) => {
      const assessable = parseAmount(v.ass);
      if (!assessable) throw new Error('Enter assessable income.');
      const r = taxSaver({ assessable, contribution: parseAmount(v.con), life: parseAmount(v.life), health: parseAmount(v.health), ssWaived: v.ss === 'yes' });
      return {
        html: headline([['Tax you can save', npr(r.saveAll), 'main'], ['More into CIT or fund', npr(r.room)], ['Saving from that', npr(r.saveRet)], ['Tax now', npr(r.taxNow)]]) + working([
          ['Retirement limit: lower of one third and 5,00,000', npr(r.cap)],
          ['Already contributed and allowed', npr(r.allowedNow)],
          ['Room left for CIT or fund', npr(r.room), { strong: true }],
          ['Life insurance room', npr(r.lifeRoom)],
          ['Health insurance room', npr(r.healthRoom)],
          ['Taxable income now', npr(r.taxableNow)],
          ['Tax now', npr(r.taxNow)],
          ['Tax after filling the retirement room', npr(r.taxNow - r.saveRet)],
          ['Tax after filling every room', npr(r.taxAll), { strong: true }],
          ['Saving per 100 put in, at the top slab', r.room ? pct((r.saveRet / r.room) * 100) : 'n/a'],
        ]) + '<p class="xsmall muted section">CIT money stays locked until retirement or as the fund\'s rules allow; withdrawals are taxed under the retirement payment rules, so read the Retirement payments article before advising a large deposit.</p>',
        text: `Room in CIT or fund ${npr(r.room)}, saving ${npr(r.saveRet)}. With insurance room, total saving ${npr(r.saveAll)}.`,
      };
    }),
  };
}
