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
    // Income Tax Manual 2077: the shortfall is measured against 90 percent of the cumulative amount due,
    // so no interest arises when at least 90 percent was paid.
    const floor = required * RATES.advanceTax.tolerance;
    const within = cumPaid >= floor;
    const shortfall = within ? 0 : floor - cumPaid;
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

/** Whole months of delay, counting a part of a month as a month. Dates are JS Date objects (AD). */
export function monthsLate(due, actual) {
  if (actual <= due) return 0;
  let m = (actual.getFullYear() - due.getFullYear()) * 12 + (actual.getMonth() - due.getMonth());
  if (actual.getDate() > due.getDate()) m += 1;
  return Math.max(1, m);
}

export const daysLate = (due, actual) => Math.max(0, Math.round((actual - due) / 86400000));

/**
 * Amount of a penalty from the master table. p: entry from penalties.js.
 * Returns { amount, steps: [text] }.
 */
export function penaltyAmount(p, { amount = 0, months = 0, days = 0 } = {}) {
  const c = p.calc;
  switch (c.type) {
    case 'annual': {
      const v = amount * c.rate * (months / 12);
      return { amount: v, steps: [`${amount} x ${c.rate * 100}% x ${months}/12`] };
    }
    case 'perDayOrMin': {
      const daily = amount * c.pctPerDay * days;
      return { amount: Math.max(daily, days > 0 ? c.minimum : 0), steps: [`${c.pctPerDay * 100}% x ${amount} x ${days} days = ${daily}`, `Minimum ${c.minimum}`] };
    }
    case 'perDay': {
      const v = amount * c.pctPerDay * days;
      return { amount: v, steps: [`${amount} x ${c.pctPerDay * 100}% x ${days} days`] };
    }
    case 'percent': return { amount: amount * c.rate, steps: [`${amount} x ${c.rate * 100}%`] };
    case 'fixed': return { amount: c.amount, steps: ['Fixed fine per instance'] };
    case 'perUnitCapped': {
      const v = Math.min(amount * c.per, c.cap);
      return { amount: v, steps: [`${amount} x ${c.per} = ${amount * c.per}`, ...(Number.isFinite(c.cap) ? [`Capped at ${c.cap}`] : [])] };
    }
    case 'higherOf': {
      const v = amount * c.pct;
      return { amount: Math.max(v, c.minimum), steps: [`${c.pct * 100}% x ${amount} = ${v}`, `Minimum ${c.minimum}`] };
    }
    case 'itLateReturn': {
      if (months <= 0) return { amount: 0, steps: ['Not late'] };
      const years = Math.ceil(months / 12);
      const turnoverFee = amount * 0.001 * years;
      const monthly = Math.min(months * 100, years * 1200);
      return { amount: Math.max(turnoverFee, monthly), steps: [`0.1% x ${amount} x ${years} year(s) = ${turnoverFee}`, `100 x ${months} months, capped at 1,200 a year = ${monthly}`] };
    }
    case 'ocrLate': {
      const bands = RATES.ocr.lateFiling.bands;
      const b = bands.find((x) => amount <= x.upto) || bands[bands.length - 1];
      let v = 0;
      if (months <= 0) v = 0;
      else if (months <= 3) v = b.steps[0];
      else if (months <= 6) v = b.steps[1];
      else if (months <= 12) v = b.steps[2];
      else v = b.steps[2] + b.steps[3] * Math.ceil((months - 12) / 12);
      return { amount: v, steps: [`Paid up capital band up to ${b.upto === Infinity ? 'above 1 crore' : b.upto}`, `${months} months late`] };
    }
    default: return { amount: 0, steps: [] };
  }
}
