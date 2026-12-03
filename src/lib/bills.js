// Fee notes for clients: totals with VAT, the TDS the client deducts, what is still to be received.
import { RATES } from '../config/rates.js';
import { adToBs } from './nepali-date.js';

const r2 = (n) => Math.round(n * 100) / 100;

/** { sub, vat, total, tds, receivable, paid, due, status } */
export function billTotals(b) {
  const sub = r2((b.items || []).reduce((s, x) => s + (+x.amount || 0), 0));
  const vat = b.vat ? r2(sub * RATES.vat.standard) : 0;
  const total = r2(sub + vat);
  const tds = r2(sub * (+b.tdsRate || 0)); // TDS is on the fee before VAT
  const receivable = r2(total - tds);
  const paid = r2(+b.paid || 0);
  const due = r2(Math.max(receivable - paid, 0));
  const status = !sub ? 'draft' : due <= 0.004 ? 'paid' : paid > 0 ? 'part' : 'unpaid';
  return { sub, vat, total, tds, receivable, paid, due, status };
}

/** Fiscal year label like 2083/84 for an AD date string. */
export function fyLabel(iso) {
  const bs = adToBs(new Date(`${iso}T00:00:00`));
  const y = bs.m >= 4 ? bs.y : bs.y - 1;
  return `${y}/${String((y + 1) % 100).padStart(2, '0')}`;
}

/** Next number in the fiscal year: SA/2083/84/001 */
export function nextBillNo(bills, iso) {
  const fy = fyLabel(iso);
  const pre = `SA/${fy}/`;
  const max = bills.filter((b) => String(b.no || '').startsWith(pre)).reduce((m, b) => Math.max(m, parseInt(b.no.slice(pre.length), 10) || 0), 0);
  return `${pre}${String(max + 1).padStart(3, '0')}`;
}

export const TDS_CHOICES = [
  [0, 'No TDS'],
  [RATES.tds.items.find((x) => x.id === 'service-vat').rate, 'Service fee, firm VAT registered'],
  [RATES.tds.items.find((x) => x.id === 'service-other').rate, 'Service fee, firm not VAT registered'],
];
