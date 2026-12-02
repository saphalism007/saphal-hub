// Pure tax arithmetic shared by the calculators and covered by tests. No DOM here.
import { RATES } from '../config/rates.js';

/**
 * Tax on taxable income for a resident natural person or couple, Schedule 1 section 1(1).
 * ssWaived: the first band (social security tax) does not apply, e.g. SSF contributor or pension.
 * Returns { rows: [{label, amount, rate, tax}], total }.
 */
export function slabTax(taxable, { ssWaived = false } = {}) {
  const rows = [];
  let prev = 0, total = 0;
  for (const b of RATES.slabs.bands) {
    if (taxable <= prev) break;
    const amount = Math.min(taxable, b.upto) - prev;
    const rate = b.ssTax && ssWaived ? 0 : b.rate;
    const tax = amount * rate;
    rows.push({ label: b.label, amount, rate, tax, waived: b.ssTax && ssWaived });
    total += tax;
    prev = b.upto;
  }
  return { rows, total };
}

/** Lower of actual contribution, one third of assessable income and the cash cap (section 63). */
export function retirementDeduction(contribution, assessable) {
  const r = RATES.personal.retirementContribution;
  return Math.max(0, Math.min(contribution, assessable * r.capFraction, r.capAmount));
}

/**
 * Advance tax interest under section 118 on instalment shortfalls.
 * estimate: tax estimated for the year. payments: [{ instalment: 0|1|2, amount }].
 * monthsLate: months of delay for each instalment up to the date of the return or payment, per instalment.
 * Returns rows per instalment with required, paid to date, shortfall, months and interest.
 */
export function advanceTaxInterest({ estimate, paid = [0, 0, 0], months = [0, 0, 0], rate = RATES.advanceTax.interestRate }) {
  const inst = RATES.advanceTax.instalments;
  let cumPaid = 0;
  const rows = inst.map((it, i) => {
    cumPaid += paid[i] || 0;
    const required = estimate * it.cumulative;
    const shortfallRaw = Math.max(0, required - cumPaid);
    // Shortfall ignored when at least 90 percent of the cumulative amount due was paid.
    const within = cumPaid >= required * RATES.advanceTax.tolerance;
    const shortfall = within ? 0 : shortfallRaw;
    const m = months[i] || 0;
    const interest = shortfall * rate * (m / 12);
    return { by: it.by, cumulative: it.cumulative, required, cumPaid, shortfall, within, months: m, interest };
  });
  return { rows, total: rows.reduce((s, r) => s + r.interest, 0) };
}

/** Gratuity at 8.33 percent of basic salary for each year of service, Labour Act 2074 section 53. */
export function gratuity({ monthlyBasic, years }) {
  return monthlyBasic * 12 * RATES.labour.gratuityRate * years;
}

/** Registration fee for a company by authorised capital. */
export function ocrFee(capital, type = 'private') {
  const O = RATES.ocr;
  const slabs = type === 'public' ? O.public : O.private;
  for (const s of slabs) if (capital <= s.upto) return { fee: s.fee, slab: s, extra: 0 };
  const top = slabs[slabs.length - 1];
  const perCrore = type === 'public' ? O.publicAbovePerCrore : O.privateAbovePerCrore;
  const crores = Math.ceil((capital - top.upto) / 10000000);
  return { fee: top.fee + crores * perCrore, slab: top, extra: crores * perCrore, crores, perCrore };
}
