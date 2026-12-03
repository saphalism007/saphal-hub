// Groups dated items into Nepal fiscal years (Shrawan to Ashadh), BS months and days, newest first.
// Used by the Diary, the client year view and search.
import { adToBs, MONTHS_EN } from './nepali-date.js';

const fromIso = (s) => { const [y, m, d] = String(s).split('-').map(Number); return y ? new Date(y, m - 1, d) : null; };
/** Position of a BS month inside the fiscal year: Shrawan 0 to Ashadh 11. */
export const fyMonthIndex = (m) => (m + 8) % 12;
export const fyStart = ({ y, m }) => (m >= 4 ? y : y - 1);
export const fyLabel = (start) => `${start}/${String((start + 1) % 100).padStart(2, '0')}`;
export const fyOfIso = (iso) => { const d = fromIso(iso); return d ? fyStart(adToBs(d)) : null; };

/**
 * items: any objects; dateOf(item) returns 'YYYY-MM-DD' or ''.
 * Returns [{ fy, label, count, months: [{ y, m, label, count, days: [{ iso, bs, items }] }] }].
 */
export function fyTree(items, dateOf) {
  const fys = new Map();
  for (const it of items) {
    const iso = dateOf(it);
    const d = iso && fromIso(iso);
    if (!d) continue;
    const bs = adToBs(d);
    const f = fyStart(bs);
    if (!fys.has(f)) fys.set(f, new Map());
    const months = fys.get(f);
    const mk = `${bs.y}-${bs.m}`;
    if (!months.has(mk)) months.set(mk, { y: bs.y, m: bs.m, label: `${MONTHS_EN[bs.m - 1]} ${bs.y}`, days: new Map() });
    const days = months.get(mk).days;
    if (!days.has(iso)) days.set(iso, { iso, bs, items: [] });
    days.get(iso).items.push(it);
  }
  return [...fys.entries()].sort((a, b) => b[0] - a[0]).map(([fy, months]) => {
    const ms = [...months.values()].sort((a, b) => fyMonthIndex(b.m) - fyMonthIndex(a.m)).map((mo) => {
      const days = [...mo.days.values()].sort((a, b) => b.iso.localeCompare(a.iso));
      return { y: mo.y, m: mo.m, label: mo.label, days, count: days.reduce((n, d) => n + d.items.length, 0) };
    });
    return { fy, label: fyLabel(fy), months: ms, count: ms.reduce((n, m) => n + m.count, 0) };
  });
}
