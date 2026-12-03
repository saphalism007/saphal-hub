// Amounts in words in the Nepali grouping (thousand, lakh, crore, arab, kharab), for cheques, bills and
// agreements, and digits in Devanagari.

const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function below100(n) {
  if (n < 20) return ONES[n];
  return TENS[Math.floor(n / 10)] + (n % 10 ? ` ${ONES[n % 10]}` : '');
}
function below1000(n) {
  const h = Math.floor(n / 100); const r = n % 100;
  return [h ? `${ONES[h]} Hundred` : '', r ? below100(r) : ''].filter(Boolean).join(' ');
}

/** Whole number in words, Nepali grouping. 12,34,56,789 is "Twelve Crore Thirty Four Lakh Fifty Six Thousand Seven Hundred Eighty Nine". */
export function intWords(n) {
  n = Math.floor(Math.abs(n));
  if (n === 0) return 'Zero';
  const parts = [];
  const steps = [[1e11, 'Kharab'], [1e9, 'Arab'], [1e7, 'Crore'], [1e5, 'Lakh'], [1e3, 'Thousand']];
  for (const [v, w] of steps) {
    if (n >= v) {
      const q = Math.floor(n / v);
      parts.push(`${q >= 100 ? intWords(q) : below100(q)} ${w}`);
      n %= v;
    }
  }
  if (n) parts.push(below1000(n));
  return parts.join(' ');
}

/** "Rupees ... and ... Paisa Only" for an NPR amount. */
export function amountInWords(amount, { currency = 'Rupees', minor = 'Paisa' } = {}) {
  const neg = amount < 0;
  const abs = Math.round(Math.abs(amount) * 100);
  const whole = Math.floor(abs / 100); const fr = abs % 100;
  let s = `${currency} ${intWords(whole)}`;
  if (fr) s += ` and ${below100(fr)} ${minor}`;
  return `${neg ? 'Minus ' : ''}${s} Only`;
}

const DEV = '०१२३४५६७८९';
export const toDevanagari = (s) => String(s).replace(/\d/g, (d) => DEV[d]);
export const fromDevanagari = (s) => String(s).replace(/[०-९]/g, (d) => DEV.indexOf(d));

/** 1234567.5 as 12,34,567.50 */
export function nepaliGroup(n, decimals = 2) {
  const [i, f] = Math.abs(n).toFixed(decimals).split('.');
  const last3 = i.slice(-3); const rest = i.slice(0, -3);
  const g = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${last3}` : last3;
  return `${n < 0 ? '-' : ''}${g}${f ? `.${f}` : ''}`;
}
