// Number and amount formatting in Nepali style (lakh and crore grouping).

export function groupNepali(intStr) {
  if (intStr.length <= 3) return intStr;
  const last3 = intStr.slice(-3);
  const rest = intStr.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${rest},${last3}`;
}

/** formatNpr(1234567) gives "NPR 12,34,567". Negatives in brackets, accounting style. */
export function formatNpr(value, { decimals = 0, prefix = true } = {}) {
  const n = Number(value) || 0;
  const [i, f] = Math.abs(n).toFixed(decimals).split('.');
  const body = groupNepali(i) + (f ? `.${f}` : '');
  const signed = n < 0 ? `(${body})` : body;
  return prefix ? `NPR ${signed}` : signed;
}

export const formatNumber = (value, decimals = 0) => formatNpr(value, { decimals, prefix: false });
