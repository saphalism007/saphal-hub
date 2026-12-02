// Annual payroll for one employee under SSF or the older provident fund and gratuity scheme.
// Pure arithmetic, shared by the Payroll tool and the tests. Follows the method of a standard Nepal payroll workbook:
// basic and dearness allowance at the agreed (or minimum) level, the rest of the annual gross as other allowance,
// festival allowance in the chosen month, rounding and balancing TDS in Ashadh.
import { RATES } from '../config/rates.js';
import { slabTax, retirementDeduction } from './_tax.js';

export const FY_MONTHS = ['Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra', 'Baisakh', 'Jestha', 'Ashadh'];
const L = RATES.labour;
const P = RATES.personal;
const r0 = Math.round;

/**
 * v: {
 *   scheme: 'ssf' | 'pf' | 'none',
 *   gross: annual gross salary including festival allowance,
 *   basic, da: per month,
 *   festivalMonth: 0 to 11 (FY order, Ashwin = 2), festivalMonths: months of basic,
 *   gratuity: true to deposit 8.33% gratuity monthly (non SSF),
 *   cit: employee's own extra CIT or approved fund contribution for the year,
 *   life, health, house: premiums paid, female: boolean
 * }
 */
export function payroll(v) {
  const scheme = v.scheme || 'ssf';
  const basic = r0(v.basic ?? L.minimumBasic);
  const da = r0(v.da ?? L.minimumDearness);
  const gross = r0(v.gross || 0);
  const festivalMonth = v.festivalMonth ?? 2;
  const festival = r0(basic * (v.festivalMonths ?? L.festivalAllowanceMonths));
  const annualOther = gross - festival - 12 * (basic + da);
  if (gross <= 0) throw new Error('Enter the annual gross salary.');
  if (annualOther < 0) throw new Error(`The annual gross is below basic, dearness allowance and festival allowance (${(festival + 12 * (basic + da)).toLocaleString('en-IN')}). Raise the gross or lower the structure.`);
  const otherPm = r0(annualOther / 12);
  const otherAshadh = annualOther - 11 * otherPm;

  // Contributions per month on basic salary.
  let er = {}, ee = {};
  if (scheme === 'ssf') {
    er = { ssf: r0(basic * L.ssf.employer) };
    ee = { ssf: r0(basic * L.ssf.employee) };
  } else if (scheme === 'pf') {
    er = { pf: r0(basic * L.pfRate), gratuity: v.gratuity === false ? 0 : r0(basic * L.gratuityRate) };
    ee = { pf: r0(basic * L.pfRate) };
  }
  const erPm = Object.values(er).reduce((a, b) => a + b, 0);
  const eePm = Object.values(ee).reduce((a, b) => a + b, 0);
  const erYear = erPm * 12, eeYear = eePm * 12;
  const cit = r0(v.cit || 0);

  // Annual tax computation.
  const assessable = gross + erYear;
  const contribution = erYear + eeYear + cit;
  const third = assessable * P.retirementContribution.capFraction;
  const retire = retirementDeduction(contribution, assessable);
  const life = Math.min(v.life || 0, P.lifeInsurance.cap);
  const health = Math.min(v.health || 0, P.healthInsurance.cap);
  const house = Math.min(v.house || 0, P.houseInsurance.cap);
  const taxable = Math.max(0, assessable - retire - life - health - house);
  const ssWaived = scheme === 'ssf';
  const slab = slabTax(taxable, { ssWaived });
  const ssTax = slab.rows[0]?.tax || 0;
  const rebate = v.female ? (slab.total - (P.femaleRebate.excludesSsTax ? ssTax : 0)) * P.femaleRebate.rate : 0;
  const netTax = r0(slab.total - rebate);
  const sstYear = r0(ssTax);
  const remTaxYear = netTax - sstYear;
  const sstPm = r0(sstYear / 12), remPm = r0(remTaxYear / 12);

  const months = FY_MONTHS.map((name, i) => {
    const last = i === 11;
    const other = last ? otherAshadh : otherPm;
    const fest = i === festivalMonth ? festival : 0;
    const g = basic + da + other + fest;
    const sst = last ? sstYear - 11 * sstPm : sstPm;
    const tds = last ? remTaxYear - 11 * remPm : remPm;
    return { name, basic, da, other, festival: fest, gross: g, er: erPm, ctc: g + erPm, ee: eePm, sst, tds, net: g - eePm - sst - tds };
  });
  const sum = (k) => months.reduce((a, m) => a + m[k], 0);
  const totals = Object.fromEntries(['basic', 'da', 'other', 'festival', 'gross', 'er', 'ctc', 'ee', 'sst', 'tds', 'net'].map((k) => [k, sum(k)]));

  return {
    scheme, basic, da, otherPm, otherAshadh, festival, festivalMonth, gross, er, ee, erPm, eePm, erYear, eeYear, cit,
    assessable, contribution, third, retire, life, health, house, taxable, slab, ssTax, rebate, netTax, sstYear, remTaxYear,
    months, totals, ctcYear: gross + erYear,
    minimumOk: basic >= L.minimumBasic && da >= L.minimumDearness,
    checks: { grossAgrees: totals.gross === gross, taxAgrees: totals.sst + totals.tds === netTax },
  };
}
