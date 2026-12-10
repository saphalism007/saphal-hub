// A small Excel engine for the worked examples: cell addresses, Excel style dates and number formats,
// and JavaScript versions of the functions the examples use. Each example computes its own results with
// these helpers, so a reader can change the input cells and see the answer change, as in Excel.

// ---------- Addresses ----------
export const colIdx = (letters) => [...letters].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
export function colName(i) {
  let s = '';
  for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}
export function parseRef(ref) {
  const m = /^\$?([A-Z]{1,3})\$?(\d+)$/.exec(ref);
  return m ? { c: colIdx(m[1]), r: Number(m[2]) - 1 } : null;
}
export const refOf = (r, c) => `${colName(c)}${r + 1}`;
export function parseRange(range) {
  const [a, b = a] = range.split(':');
  const p = parseRef(a); const q = parseRef(b);
  return { r1: Math.min(p.r, q.r), c1: Math.min(p.c, q.c), r2: Math.max(p.r, q.r), c2: Math.max(p.c, q.c) };
}

// ---------- Dates (Excel serial numbers, 1900 system) ----------
const BASE = Date.UTC(1899, 11, 30);
export const D = (iso) => { const [y, m, d] = iso.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - BASE) / 864e5); };
export const toJs = (n) => new Date(BASE + Math.round(n) * 864e5);
export const ymd = (n) => { const d = toJs(n); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]; };
export const fromYmd = (y, m, d) => Math.round((Date.UTC(y, m - 1, d) - BASE) / 864e5);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const dayName = (n) => DAY[toJs(n).getUTCDay()];

// ---------- Formatting ----------
const grp = (x, dp) => x.toLocaleString('en-IN', { minimumFractionDigits: dp, maximumFractionDigits: dp });
export function show(v, f) {
  if (v === null || v === undefined || v === '') return '';
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  if (typeof v === 'string') return v;
  if (!Number.isFinite(v)) return '#NUM!';
  switch (f) {
    case 'n0': return grp(v, 0);
    case 'n2': return grp(v, 2);
    case 'pct': return `${(v * 100).toFixed(1)}%`;
    case 'pct2': return `${(v * 100).toFixed(2)}%`;
    case 'pct0': return `${Math.round(v * 100)}%`;
    case 'date': { const [y, m, d] = ymd(v); return `${d}-${MON[m - 1]}-${y}`; }
    case 'int': return String(Math.round(v));
    default: {
      if (Number.isInteger(v)) return String(v);
      return String(Number(v.toPrecision(10)));
    }
  }
}
const ERRS = ['#N/A', '#VALUE!', '#REF!', '#DIV/0!', '#NUM!', '#NAME?', '#NULL!', '#SPILL!', '#CALC!'];
export const isErr = (v) => typeof v === 'string' && ERRS.includes(v);

// Typed text into a value, the way Excel reads an entry.
export function parseEntry(text, f) {
  const t = String(text).trim();
  if (t === '') return '';
  if (/^(true|false)$/i.test(t)) return t.toUpperCase() === 'TRUE';
  if (f === 'date') {
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
    if (m) return fromYmd(+m[1], +m[2], +m[3]);
    m = /^(\d{1,2})[- ]([A-Za-z]{3})[a-z]*[- ](\d{4})$/.exec(t);
    if (m) { const mi = MON.findIndex((x) => x.toLowerCase() === m[2].toLowerCase()); if (mi >= 0) return fromYmd(+m[3], mi + 1, +m[1]); }
  }
  const pct = /^(-?[\d,]*\.?\d+)%$/.exec(t);
  if (pct) return Number(pct[1].replace(/,/g, '')) / 100;
  const num = t.replace(/,/g, '');
  if (/^-?\d*\.?\d+$/.test(num)) return Number(num);
  return t;
}

// ---------- Rounding ----------
export const ROUND = (x, n = 0) => { const p = 10 ** n; return Math.sign(x) * Math.round(Math.abs(x) * p + 1e-9) / p; };
export const ROUNDUP = (x, n = 0) => { const p = 10 ** n; return Math.sign(x) * Math.ceil(Math.abs(x) * p - 1e-9) / p; };
export const ROUNDDOWN = (x, n = 0) => { const p = 10 ** n; return Math.sign(x) * Math.floor(Math.abs(x) * p + 1e-9) / p; };
export const MROUND = (x, m) => ROUND(x / m) * m;

// ---------- Criteria (SUMIFS, COUNTIFS) ----------
const wild = (p) => new RegExp(`^${p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/~\*/g, '\u0001').replace(/~\?/g, '\u0002').replace(/\*/g, '.*').replace(/\?/g, '.').replace(/\u0001/g, '\\*').replace(/\u0002/g, '\\?')}$`, 'i');
export function meets(v, crit) {
  if (typeof crit === 'number') return v === crit;
  const m = /^(<=|>=|<>|<|>|=)?(.*)$/s.exec(String(crit));
  const op = m[1] || '=';
  const raw = m[2];
  const n = raw !== '' && !Number.isNaN(Number(raw)) ? Number(raw) : null;
  if (n !== null && typeof v === 'number') {
    return { '=': v === n, '<>': v !== n, '<': v < n, '>': v > n, '<=': v <= n, '>=': v >= n }[op];
  }
  if (op === '=' ) return raw === '' ? (v === '' || v === null) : typeof v === 'string' && wild(raw).test(v);
  if (op === '<>') return raw === '' ? !(v === '' || v === null) : !(typeof v === 'string' && wild(raw).test(v));
  return false;
}
const rowsMeeting = (pairs) => {
  const len = pairs[0].length;
  const ok = [];
  for (let i = 0; i < len; i += 1) {
    let all = true;
    for (let k = 0; k < pairs.length; k += 2) if (!meets(pairs[k][i], pairs[k + 1])) { all = false; break; }
    if (all) ok.push(i);
  }
  return ok;
};
const nums = (a) => a.filter((x) => typeof x === 'number');
export const SUM = (...a) => nums(a.flat(2)).reduce((s, x) => s + x, 0);
export const SUMIFS = (sum, ...pairs) => rowsMeeting(pairs).reduce((s, i) => s + (typeof sum[i] === 'number' ? sum[i] : 0), 0);
export const SUMIF = (range, crit, sum = range) => SUMIFS(sum, range, crit);
export const COUNTIFS = (...pairs) => rowsMeeting(pairs).length;
export const COUNTIF = (range, crit) => COUNTIFS(range, crit);
export const AVERAGEIFS = (avg, ...pairs) => { const r = rowsMeeting(pairs).map((i) => avg[i]).filter((x) => typeof x === 'number'); return r.length ? SUM(r) / r.length : '#DIV/0!'; };
export const MAXIFS = (mx, ...pairs) => { const r = rowsMeeting(pairs).map((i) => mx[i]).filter((x) => typeof x === 'number'); return r.length ? Math.max(...r) : 0; };
export const MINIFS = (mn, ...pairs) => { const r = rowsMeeting(pairs).map((i) => mn[i]).filter((x) => typeof x === 'number'); return r.length ? Math.min(...r) : 0; };
export const AVERAGE = (a) => { const n = nums(a.flat()); return n.length ? SUM(n) / n.length : '#DIV/0!'; };
export const COUNT = (a) => nums(a.flat()).length;
export const COUNTA = (a) => a.flat().filter((x) => x !== '' && x !== null && x !== undefined).length;
export const COUNTBLANK = (a) => a.flat().filter((x) => x === '' || x === null || x === undefined).length;
export const MEDIAN = (a) => { const n = nums(a.flat()).sort((x, y) => x - y); const h = n.length / 2; return n.length % 2 ? n[Math.floor(h)] : (n[h - 1] + n[h]) / 2; };
export const LARGE = (a, k) => { const n = nums(a.flat()).sort((x, y) => y - x); return k >= 1 && k <= n.length ? n[k - 1] : '#NUM!'; };
export const SMALL = (a, k) => { const n = nums(a.flat()).sort((x, y) => x - y); return k >= 1 && k <= n.length ? n[k - 1] : '#NUM!'; };
export const RANK = (v, a, desc = true) => 1 + nums(a.flat()).filter((x) => (desc ? x > v : x < v)).length;
export const SUMPRODUCT = (...arrs) => arrs[0].reduce((s, _, i) => s + arrs.reduce((p, a) => p * (typeof a[i] === 'number' ? a[i] : a[i] === true ? 1 : 0), 1), 0);

// ---------- Lookups ----------
const same = (a, b) => (typeof a === 'string' && typeof b === 'string' ? a.toLowerCase() === b.toLowerCase() : a === b);
export function MATCH(v, arr, type = 1) {
  if (type === 0) { const i = arr.findIndex((x) => same(x, v)); return i < 0 ? '#N/A' : i + 1; }
  let best = -1;
  arr.forEach((x, i) => { if (typeof x === typeof v && (type === 1 ? x <= v : x >= v)) best = i; });
  return best < 0 ? '#N/A' : best + 1;
}
// mode 0 exact, -1 exact or next smaller, 1 exact or next larger, 2 wildcard. search -1 from the bottom.
export function XMATCH(v, arr, mode = 0, search = 1) {
  const idx = search === -1 ? [...arr.keys()].reverse() : [...arr.keys()];
  if (mode === 2) { const re = wild(String(v)); const i = idx.find((k) => typeof arr[k] === 'string' && re.test(arr[k])); return i === undefined ? '#N/A' : i + 1; }
  const exact = idx.find((k) => same(arr[k], v));
  if (exact !== undefined) return exact + 1;
  if (mode === 0) return '#N/A';
  let best = -1;
  arr.forEach((x, k) => {
    if (typeof x !== 'number' || typeof v !== 'number') return;
    if (mode === -1 && x < v && (best < 0 || x > arr[best])) best = k;
    if (mode === 1 && x > v && (best < 0 || x < arr[best])) best = k;
  });
  return best < 0 ? '#N/A' : best + 1;
}
export function XLOOKUP(v, look, ret, notFound = '#N/A', mode = 0, search = 1) {
  const i = XMATCH(v, look, mode, search);
  return typeof i === 'number' ? ret[i - 1] : notFound;
}
export function VLOOKUP(v, table, col, approx = false) {
  const first = table.map((r) => r[0]);
  const i = MATCH(v, first, approx ? 1 : 0);
  if (typeof i !== 'number') return '#N/A';
  return col > table[0].length ? '#REF!' : table[i - 1][col - 1];
}

// ---------- Text ----------
export const TRIM = (s) => String(s).replace(/ +/g, ' ').trim();
export const PROPER = (s) => String(s).toLowerCase().replace(/(^|[^a-z])([a-z])/g, (_, a, b) => a + b.toUpperCase());
export const TEXTBEFORE = (s, d, n = 1) => { const p = String(s).split(d); if (p.length < 2) return '#N/A'; return n > 0 ? p.slice(0, n).join(d) : p.slice(0, p.length + n).join(d); };
export const TEXTAFTER = (s, d, n = 1) => { const p = String(s).split(d); if (p.length < 2) return '#N/A'; return n > 0 ? p.slice(n).join(d) : p.slice(p.length + n).join(d); };
export const pad = (n) => String(n).padStart(2, '0');
export function TEXT(v, f) {
  if (typeof v !== 'number') return String(v);
  if (f === 'dd-mm-yyyy') { const [y, m, d] = ymd(v); return `${pad(d)}-${pad(m)}-${y}`; }
  if (f === 'd mmm yyyy') { const [y, m, d] = ymd(v); return `${d} ${MON[m - 1]} ${y}`; }
  if (f === 'mmm-yy') { const [y, m] = ymd(v); return `${MON[m - 1]}-${String(y).slice(2)}`; }
  if (f === 'yyyy-mm') { const [y, m] = ymd(v); return `${y}-${pad(m)}`; }
  if (f === 'dddd') return dayName(v);
  if (f === 'ddd') return dayName(v).slice(0, 3);
  if (f === '#,##0') return Math.round(v).toLocaleString('en-US');
  if (f === '#,##0.00') return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (f === '0%') return `${Math.round(v * 100)}%`;
  return String(v);
}

// ---------- Dates ----------
export const EOMONTH = (d, m) => { const [y, mo] = ymd(d); return fromYmd(y, mo + m + 1, 1) - 1; };
export const EDATE = (d, m) => {
  const [y, mo, day] = ymd(d);
  const last = ymd(EOMONTH(fromYmd(y, mo + m, 1), 0))[2];
  return fromYmd(y, mo + m, Math.min(day, last));
};
export function DATEDIF(a, b, unit) {
  if (b < a) return '#NUM!';
  const [y1, m1, d1] = ymd(a); const [y2, m2, d2] = ymd(b);
  let months = (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0);
  if (unit === 'D') return b - a;
  if (unit === 'M') return months;
  if (unit === 'Y') return Math.floor(months / 12);
  if (unit === 'YM') return months % 12;
  if (unit === 'MD') { const anchor = EDATE(a, months); return b - anchor; }
  return '#NUM!';
}
export const WEEKDAY = (d) => toJs(d).getUTCDay() + 1;
// weekend: code 1 = Sat and Sun, 11 = Sunday only, 17 = Saturday only, or a 7 character string from Monday.
const WEEKEND = { 1: '0000011', 2: '1000001', 11: '0000001', 17: '0000010' };
const isOff = (d, w) => { const s = typeof w === 'string' ? w : WEEKEND[w] || WEEKEND[1]; const k = (toJs(d).getUTCDay() + 6) % 7; return s[k] === '1'; };
export function NETWORKDAYS_INTL(a, b, w = 1, hol = []) {
  const [s, e, sign] = a <= b ? [a, b, 1] : [b, a, -1];
  let n = 0;
  for (let d = s; d <= e; d += 1) if (!isOff(d, w) && !hol.includes(d)) n += 1;
  return n * sign;
}
export function WORKDAY_INTL(a, days, w = 1, hol = []) {
  let d = a; let left = Math.abs(days); const step = days < 0 ? -1 : 1;
  while (left > 0) { d += step; if (!isOff(d, w) && !hol.includes(d)) left -= 1; }
  return d;
}
export const YEARFRAC3 = (a, b) => Math.abs(b - a) / 365;

// ---------- Finance ----------
export function FV(r, n, pmt, pv = 0, type = 0) { if (r === 0) return -(pv + pmt * n); const f = (1 + r) ** n; return -(pv * f + pmt * (1 + r * type) * (f - 1) / r); }
export function PMT(r, n, pv, fv = 0, type = 0) { if (r === 0) return -(pv + fv) / n; const f = (1 + r) ** n; return -(r * (pv * f + fv)) / ((1 + r * type) * (f - 1)); }
export function PV(r, n, pmt, fv = 0, type = 0) { if (r === 0) return -(fv + pmt * n); const f = (1 + r) ** n; return -(fv + pmt * (1 + r * type) * (f - 1) / r) / f; }
export function NPER(r, pmt, pv, fv = 0) { if (r === 0) return -(pv + fv) / pmt; return Math.log((pmt - fv * r) / (pmt + pv * r)) / Math.log(1 + r); }
export function IPMT(r, per, n, pv, fv = 0) { const p = PMT(r, n, pv, fv); const bal = -FV(r, per - 1, p, pv); return -bal * r; }
export const PPMT = (r, per, n, pv, fv = 0) => PMT(r, n, pv, fv) - IPMT(r, per, n, pv, fv);
export function CUMIPMT(r, n, pv, s, e) { let t = 0; for (let k = s; k <= e; k += 1) t += IPMT(r, k, n, pv); return t; }
export const NPV = (r, flows) => flows.reduce((s, f, i) => s + f / (1 + r) ** (i + 1), 0);
function solve(f, guess = 0.1) {
  let x = guess;
  for (let i = 0; i < 100; i += 1) {
    const y = f(x); const h = 1e-6; const dy = (f(x + h) - y) / h;
    if (!Number.isFinite(dy) || dy === 0) break;
    const nx = x - y / dy;
    if (Math.abs(nx - x) < 1e-10) return nx;
    x = nx;
  }
  return Math.abs(f(x)) < 1e-6 ? x : '#NUM!';
}
export const IRR = (flows, g = 0.1) => solve((r) => flows.reduce((s, f, i) => s + f / (1 + r) ** i, 0), g);
export const XNPV = (r, flows, dates) => flows.reduce((s, f, i) => s + f / (1 + r) ** ((dates[i] - dates[0]) / 365), 0);
export const XIRR = (flows, dates, g = 0.1) => solve((r) => XNPV(r, flows, dates), g);
export const RATE = (n, pmt, pv, fv = 0, g = 0.01) => solve((r) => pv * (1 + r) ** n + pmt * ((1 + r) ** n - 1) / r + fv, g);
export const EFFECT = (r, n) => (1 + r / n) ** n - 1;
export const SLN = (c, s, l) => (c - s) / l;
export function DB(cost, salvage, life, period) {
  const rate = ROUND(1 - (salvage / cost) ** (1 / life), 3);
  let book = cost; let dep = 0;
  for (let p = 1; p <= period; p += 1) { dep = book * rate; book -= dep; }
  return dep;
}

// ---------- Arrays ----------
export const UNIQUE = (a) => { const seen = []; a.forEach((x) => { if (!seen.some((y) => same(x, y))) seen.push(x); }); return seen; };
export const col = (a) => a.map((x) => [x]);
export const cmp = (x, y) => (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y)));
