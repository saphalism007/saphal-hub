// A small Word field engine for the live examples: works out { DATE \@ "d MMMM yyyy" }, { = Fee*13% \# "#,##0.00" },
// { IF { MERGEFIELD Type } = "Company" "..." "..." }, { PAGE \* roman } and the general format switches, against a
// sample document. Fields that build tables or need other files return a plain description of what Word shows.

const TODAY = new Date();
export const SAMPLE = {
  page: 3, numpages: 12, section: 2, sectionpages: 5, words: 2480, chars: 14210, revnum: 7, edittime: 95,
  filename: 'Audit report Sita Traders.docx', folder: 'C:\\Clients\\Sita Traders\\2082-83\\', template: 'Firm report.dotx', size: 48213,
  created: new Date(2026, 10, 18, 10, 30), saved: new Date(2026, 11, 9, 17, 5), printed: new Date(2026, 11, 10, 9, 15),
  user: { name: 'CA Saphal Maharjan', initials: 'SM', address: 'Kathmandu, Nepal' },
  props: { Title: 'Audit report FY 2082/83', Subject: 'Statutory audit', Author: 'Saphal & Associates', Keywords: 'audit, NFRS', Comments: 'Draft for client review', Company: 'Saphal & Associates', LastSavedBy: 'CA Saphal Maharjan', ClientName: 'Sita Traders Pvt. Ltd.', FiscalYear: '2082/83', Partner: 'CA Saphal Maharjan' },
  record: { ClientName: 'Sita Traders Pvt. Ltd.', Type: 'Company', Contact: 'Ram Sharma', Title: 'Mr', PAN: '301234567', City: 'Kathmandu', Fee: 75000, Due: '2026-12-31', Status: 'Pending', Email: 'accounts@example.com', Advance: '' },
  bookmarks: { Fee: 75000, VAT: 9750, Total: 84750, Partner: 'CA Saphal Maharjan', Year: '2082/83', Contingencies: 'Note 24', Summary: 'Summary of findings' },
  pages: { Contingencies: 9, Summary: 2 },
};
export const SAMPLE_NOTE = 'Sample document: page 3 of 12, section 2 of 5 pages. Merge record: ClientName Sita Traders Pvt. Ltd., Type Company, Contact Ram Sharma, Title Mr, PAN 301234567, City Kathmandu, Fee 75000, Due 2026-12-31, Status Pending, Advance blank. Bookmarks: Fee 75000, VAT 9750, Total 84750, Partner, Year 2082/83. Custom properties: ClientName, FiscalYear, Partner.';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const pad = (n, w = 2) => String(n).padStart(w, '0');

export function formatDate(d, pic) {
  if (!pic) return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  const h12 = d.getHours() % 12 || 12;
  const map = {
    dddd: DAYS[d.getDay()], ddd: DAYS[d.getDay()].slice(0, 3), dd: pad(d.getDate()), d: d.getDate(),
    MMMM: MONTHS[d.getMonth()], MMM: MONTHS[d.getMonth()].slice(0, 3), MM: pad(d.getMonth() + 1), M: d.getMonth() + 1,
    yyyy: d.getFullYear(), yy: pad(d.getFullYear() % 100), HH: pad(d.getHours()), H: d.getHours(), hh: pad(h12), h: h12,
    mm: pad(d.getMinutes()), m: d.getMinutes(), ss: pad(d.getSeconds()), s: d.getSeconds(),
    'AM/PM': d.getHours() < 12 ? 'AM' : 'PM', 'am/pm': d.getHours() < 12 ? 'am' : 'pm',
  };
  return pic.replace(/'([^']*)'|dddd|ddd|dd|d|MMMM|MMM|MM|M|yyyy|yy|HH|H|hh|h|mm|m|ss|s|AM\/PM|am\/pm/g, (t, lit) => (lit !== undefined ? lit : String(map[t])));
}

export function formatNumber(n, pic) {
  const secs = pic.split(';');
  let p = secs[0];
  if (n < 0 && secs[1] !== undefined) { p = secs[1]; n = Math.abs(n); } else if (n === 0 && secs[2] !== undefined) p = secs[2];
  const first = p.search(/[0#]/);
  if (first < 0) return p.replace(/'/g, '');
  let last = first;
  for (let i = first; i < p.length; i += 1) if (/[0#,.x]/.test(p[i])) last = i; else break;
  const pre = p.slice(0, first).replace(/'/g, ''); const core = p.slice(first, last + 1); const post = p.slice(last + 1).replace(/'/g, '');
  const [ip, dp = ''] = core.split('.');
  const dec = dp.replace(/[^0#]/g, '').length;
  const neg = n < 0; const abs = Math.abs(n);
  let [whole, frac = ''] = abs.toFixed(dec).split('.');
  frac = frac.replace(/0+$/, (z) => z.slice(0, Math.max(0, dp.replace(/[^0]/g, '').length - (frac.length - z.length))));
  const minInt = (ip.match(/0/g) || []).length;
  whole = whole.replace(/^0+(?=\d)/, '');
  if (whole === '0' && minInt === 0) whole = '';
  whole = whole.padStart(minInt, '0');
  if (ip.includes(',')) whole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const sign = neg && !pre.includes('-') && !pre.includes('(') ? '-' : '';
  return `${pre}${sign}${whole}${frac ? `.${frac}` : ''}${post}`;
}

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function words(n) {
  n = Math.floor(Math.abs(n));
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '');
  if (n < 1000) return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` ${words(n % 100)}` : ''}`;
  for (const [v, w] of [[1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']]) if (n >= v) return `${words(n / v)} ${w}${n % v ? ` ${words(n % v)}` : ''}`;
  return '';
}
const ORD = { one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };
const ordText = (n) => words(n).replace(/(\w+)$/, (w) => ORD[w] || (w.endsWith('y') ? `${w.slice(0, -1)}ieth` : `${w}th`));
const ordinal = (n) => { const k = n % 100; return `${n}${k >= 11 && k <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`; };
function roman(n) {
  if (n <= 0 || n > 32767) return String(n);
  let out = ''; for (const [v, r] of [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']]) while (n >= v) { out += r; n -= v; }
  return out;
}
const alpha = (n) => { const c = String.fromCharCode(97 + ((n - 1) % 26)); return c.repeat(Math.floor((n - 1) / 26) + 1); };

function applyStar(v, kind) {
  const k = kind.toLowerCase(); const num = Number(v);
  const isNum = v !== '' && Number.isFinite(num);
  switch (k) {
    case 'upper': return String(v).toUpperCase();
    case 'lower': return String(v).toLowerCase();
    case 'caps': return String(v).toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase());
    case 'firstcap': return String(v).charAt(0).toUpperCase() + String(v).slice(1);
    case 'mergeformat': case 'charformat': return v;
    case 'arabic': return isNum ? String(Math.round(num)) : v;
    case 'roman': return isNum ? (kind === 'ROMAN' ? roman(num).toUpperCase() : roman(num)) : v;
    case 'alphabetic': return isNum ? (kind === 'ALPHABETIC' ? alpha(num).toUpperCase() : alpha(num)) : v;
    case 'ordinal': return isNum ? ordinal(Math.round(num)) : v;
    case 'ordtext': return isNum ? ordText(num) : v;
    case 'cardtext': return isNum ? words(num) : v;
    case 'dollartext': return isNum ? `${words(num)} and ${pad(Math.round((Math.abs(num) % 1) * 100))}/100` : v;
    case 'hex': return isNum ? Math.round(num).toString(16).toUpperCase() : v;
    default: throw new Error('Error! Unknown switch argument.');
  }
}

// Split a field's text into words, keeping quoted text together.
function tokens(s) {
  const out = []; const re = /"([^"]*)"|(\S+)/g; let m;
  while ((m = re.exec(s))) out.push(m[1] !== undefined ? { q: true, v: m[1] } : { q: false, v: m[2] });
  return out;
}

const asDate = (v) => (v instanceof Date ? v : /^\d{4}-\d{2}-\d{2}/.test(String(v)) ? new Date(`${String(v).slice(0, 10)}T00:00:00`) : null);

// Arithmetic for the = field: numbers, bookmarks, % and the Word formula functions.
function calc(expr, ctx) {
  const src = expr.replace(/\s+/g, ' ').trim(); let i = 0;
  const peek = () => { while (src[i] === ' ') i += 1; return src[i]; };
  const FN = {
    ABS: (a) => Math.abs(a[0]), INT: (a) => Math.trunc(a[0]), MOD: (a) => a[0] % a[1], SIGN: (a) => Math.sign(a[0]), ROUND: (a) => { const f = 10 ** (a[1] || 0); return Math.round(a[0] * f) / f; },
    SUM: (a) => a.reduce((s, x) => s + x, 0), PRODUCT: (a) => a.reduce((s, x) => s * x, 1), AVERAGE: (a) => a.reduce((s, x) => s + x, 0) / a.length, COUNT: (a) => a.length,
    MAX: (a) => Math.max(...a), MIN: (a) => Math.min(...a), IF: (a) => (a[0] ? a[1] : a[2]), AND: (a) => (a[0] && a[1] ? 1 : 0), OR: (a) => (a[0] || a[1] ? 1 : 0), NOT: (a) => (a[0] ? 0 : 1),
    TRUE: () => 1, FALSE: () => 0,
  };
  const prim = () => {
    const c = peek();
    if (c === '(') { i += 1; const v = cmp(); peek(); i += 1; return v; }
    if (c === '-') { i += 1; return -prim(); }
    if (c === '+') { i += 1; return prim(); }
    const num = /^\d{1,3}(,\d{3})+(\.\d+)?|^\d+(\.\d+)?|^\.\d+/.exec(src.slice(i));
    if (num) { i += num[0].length; return Number(num[0].replace(/,/g, '')); }
    const id = /^[A-Za-z_][\w]*/.exec(src.slice(i));
    if (!id) throw new Error('!Syntax Error');
    i += id[0].length; const name = id[0];
    if (peek() === '(') {
      i += 1; const args = [];
      if (peek() !== ')') { do { if (peek() === ',') i += 1; args.push(cmp()); } while (peek() === ','); }
      peek(); i += 1;
      if (name.toUpperCase() === 'DEFINED') return 1;
      const f = FN[name.toUpperCase()]; if (!f) throw new Error(`!Syntax Error, ${name}`);
      return f(args);
    }
    if (FN[name.toUpperCase()] && /^(TRUE|FALSE)$/i.test(name)) return FN[name.toUpperCase()]();
    const v = ctx.bookmarks[name];
    if (v === undefined) throw new Error(`!Undefined Bookmark, ${name}`);
    const n = Number(v); if (!Number.isFinite(n)) throw new Error('!Syntax Error');
    return n;
  };
  const post = () => { let v = prim(); while (peek() === '%') { i += 1; v /= 100; } return v; };
  const pow = () => { let v = post(); while (peek() === '^') { i += 1; v **= post(); } return v; };
  const mul = () => { let v = pow(); for (;;) { const c = peek(); if (c === '*' || c === '/') { i += 1; const r = pow(); v = c === '*' ? v * r : v / r; } else return v; } };
  const add = () => { let v = mul(); for (;;) { const c = peek(); if (c === '+' || c === '-') { i += 1; const r = mul(); v = c === '+' ? v + r : v - r; } else return v; } };
  function cmp() {
    let v = add();
    const m = /^(<>|<=|>=|=|<|>)/.exec(src.slice(i).trimStart());
    if (m) { peek(); i += m[0].length; const r = add(); v = { '=': v === r, '<>': v !== r, '<': v < r, '>': v > r, '<=': v <= r, '>=': v >= r }[m[0]] ? 1 : 0; }
    return v;
  }
  const v = cmp();
  if (peek() !== undefined) throw new Error('!Syntax Error');
  return v;
}

function compare(a, op, b) {
  const na = Number(a); const nb = Number(b);
  if (a !== '' && b !== '' && Number.isFinite(na) && Number.isFinite(nb)) return { '=': na === nb, '<>': na !== nb, '>': na > nb, '<': na < nb, '>=': na >= nb, '<=': na <= nb }[op];
  if ((op === '=' || op === '<>') && /[*?]/.test(b)) {
    const re = new RegExp(`^${b.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.')}$`);
    return op === '=' ? re.test(a) : !re.test(a);
  }
  return { '=': a === b, '<>': a !== b, '>': a > b, '<': a < b, '>=': a >= b, '<=': a <= b }[op];
}

const DESCRIBE = {
  TOC: 'Word shows the table of contents here, built from the headings.', INDEX: 'Word shows the index here, built from XE entries.', TOA: 'Word shows the table of authorities here.',
  BIBLIOGRAPHY: 'Word shows the list of sources here.', XE: '(nothing visible: an index entry marker)', TC: '(nothing visible: a contents entry marker)', TA: '(nothing visible: an authorities marker)',
  RD: '(nothing visible: tells the contents to include another file)', SET: '(nothing visible: stores the value in the bookmark)', NEXT: '(nothing visible: moves to the next record)',
  NEXTIF: '(nothing visible: moves on if the condition is true)', SKIPIF: '(nothing visible: skips the record if the condition is true)', PRIVATE: '(nothing visible)', PRINT: '(nothing visible: sent to the printer)',
  ADVANCE: '(moves the following text)', LINK: 'Word shows the linked Excel range here and updates it from the file.', INCLUDETEXT: 'Word shows the text of the other file or bookmark here.',
  INCLUDEPICTURE: 'Word shows the picture from the file here.', DATABASE: 'Word shows the query result as a table here.', DISPLAYBARCODE: 'Word draws the bar code or QR code here.', BARCODE: 'Word draws the bar code here.',
  EQ: 'Word draws the equation here.', FORMCHECKBOX: '☐', FORMDROPDOWN: 'Company', FORMTEXT: '     ', AUTOTEXT: 'Word shows the saved AutoText entry here.', AUTOTEXTLIST: 'Right click to choose a clause',
  CITATION: '(ICAN, 2026, p. 45)', LISTNUM: '(c)', AUTONUM: '1.', AUTONUMLGL: '1.1.', AUTONUMOUT: 'I.',
};

function evalOne(body, ctx, seq) {
  let text = body.trim();
  if (!text) throw new Error('Error! No field code.');
  // General switches
  const star = []; let num = null; let pic = null;
  text = text.replace(/\\\*\s*(\w+)/g, (m, k) => { star.push(k); return ''; });
  text = text.replace(/\\#\s*("([^"]*)"|\S+)/, (m, a, q) => { num = q !== undefined ? q : a; return ''; });
  text = text.replace(/\\@\s*("([^"]*)"|\S+)/, (m, a, q) => { pic = q !== undefined ? q : a; return ''; });
  text = text.replace(/\\!/g, '').trim();
  let name; let rest;
  if (text.startsWith('=')) { name = '='; rest = text.slice(1); } else { [name] = text.split(/\s+/); rest = text.slice(name.length); name = name.toUpperCase(); }
  const tk = tokens(rest);
  const has = (sw) => tk.some((t) => !t.q && t.v.toLowerCase() === sw);
  const arg = (k = 0) => tk.filter((t) => t.q || !t.v.startsWith('\\'))[k]?.v;
  let v;
  switch (name) {
    case '=': v = calc(rest, ctx); break;
    case 'DATE': v = TODAY; break;
    case 'TIME': v = TODAY; pic ||= 'h:mm am/pm'; break;
    case 'CREATEDATE': v = ctx.created; break;
    case 'SAVEDATE': v = ctx.saved; break;
    case 'PRINTDATE': v = ctx.printed; break;
    case 'PAGE': v = ctx.page; break;
    case 'NUMPAGES': v = ctx.numpages; break;
    case 'SECTION': v = ctx.section; break;
    case 'SECTIONPAGES': v = ctx.sectionpages; break;
    case 'NUMWORDS': v = ctx.words; break;
    case 'NUMCHARS': v = ctx.chars; break;
    case 'REVNUM': v = ctx.revnum; break;
    case 'EDITTIME': v = ctx.edittime; break;
    case 'FILENAME': v = (has('\\p') ? ctx.folder : '') + ctx.filename; break;
    case 'FILESIZE': v = has('\\k') ? Math.round(ctx.size / 1024) : has('\\m') ? Math.round(ctx.size / 1048576) : ctx.size; break;
    case 'TEMPLATE': v = (has('\\p') ? 'C:\\Users\\Saphal\\Documents\\Custom Office Templates\\' : '') + ctx.template; break;
    case 'TITLE': case 'SUBJECT': case 'AUTHOR': case 'KEYWORDS': case 'COMMENTS': case 'LASTSAVEDBY': v = arg() ?? ctx.props[name === 'LASTSAVEDBY' ? 'LastSavedBy' : name[0] + name.slice(1).toLowerCase()]; break;
    case 'INFO': { const k = arg() || ''; const key = Object.keys(ctx.props).find((x) => x.toLowerCase() === k.toLowerCase()); if (!key) throw new Error('Error! Unknown info type.'); v = ctx.props[key]; break; }
    case 'DOCPROPERTY': { const k = arg(); const key = Object.keys(ctx.props).find((x) => x.toLowerCase() === String(k).toLowerCase()); if (!key) throw new Error('Error! Unknown document property name.'); v = ctx.props[key]; break; }
    case 'USERNAME': v = arg() ?? ctx.user.name; break;
    case 'USERINITIALS': v = arg() ?? ctx.user.initials; break;
    case 'USERADDRESS': v = arg() ?? ctx.user.address; break;
    case 'QUOTE': v = tk.map((t) => t.v).join(' '); break;
    case 'SYMBOL': { const c = arg(); v = String.fromCodePoint(/^0x/i.test(c) ? parseInt(c, 16) : Number(c)); break; }
    case 'MERGEFIELD': {
      const k = arg(); if (!(k in ctx.record)) throw new Error(`Error! MergeField ${k} was not found in the data source.`);
      v = ctx.record[k];
      const before = tk.findIndex((t) => t.v.toLowerCase() === '\\b'); const after = tk.findIndex((t) => t.v.toLowerCase() === '\\f');
      if (v !== '' && before >= 0) v = { pre: tk[before + 1]?.v || '', val: v }; else if (v !== '' && after >= 0) v = { post: tk[after + 1]?.v || '', val: v };
      break;
    }
    case 'MERGEREC': case 'MERGESEQ': v = 1; break;
    case 'REF': {
      const k = arg(); if (!(k in ctx.bookmarks)) throw new Error('Error! Reference source not found.');
      v = ctx.bookmarks[k]; break;
    }
    case 'PAGEREF': { const k = arg(); if (!(k in ctx.pages)) throw new Error('Error! Bookmark not defined.'); v = ctx.pages[k]; if (has('\\p')) v = ctx.pages[k] > ctx.page ? 'below' : 'above'; break; }
    case 'NOTEREF': v = 4; break;
    case 'STYLEREF': { const st = arg() || ''; v = /heading 1|^1$/i.test(st) ? 'Report on the audit of the financial statements' : /heading 2|^2$/i.test(st) ? 'Basis for opinion' : (() => { throw new Error('Error! No text of specified style in document.'); })(); break; }
    case 'SEQ': {
      const id = arg() || ''; const r = tk.findIndex((t) => t.v.toLowerCase() === '\\r');
      if (r >= 0) seq[id] = Number(tk[r + 1]?.v) || 1; else if (!has('\\c')) seq[id] = (seq[id] || 0) + 1;
      v = has('\\h') ? '' : seq[id]; break;
    }
    case 'HYPERLINK': v = arg(); break;
    case 'ASK': { const d = tk.findIndex((t) => t.v.toLowerCase() === '\\d'); if (d >= 0) ctx.bookmarks[arg()] = tk[d + 1]?.v; v = ''; break; }
    case 'FILLIN': { const d = tk.findIndex((t) => t.v.toLowerCase() === '\\d'); v = d >= 0 ? tk[d + 1]?.v : ''; break; }
    case 'SET': ctx.bookmarks[arg(0)] = arg(1); v = ''; break;
    case 'GOTOBUTTON': case 'MACROBUTTON': v = tk.slice(1).map((t) => t.v).join(' '); break;
    case 'ADDRESSBLOCK': v = `${ctx.record.Title} ${ctx.record.Contact}\n${ctx.record.ClientName}\n${ctx.record.City}`; break;
    case 'GREETINGLINE': v = `Dear ${ctx.record.Title} ${ctx.record.Contact.split(' ').pop()},`; break;
    case 'IF': case 'COMPARE': {
      const ops = ['<>', '<=', '>=', '=', '<', '>'];
      const at = tk.findIndex((t) => !t.q && ops.includes(t.v));
      if (at < 1) throw new Error('!Syntax Error');
      const ok = compare(tk.slice(0, at).map((t) => t.v).join(' '), tk[at].v, tk[at + 1]?.v ?? '');
      if (name === 'COMPARE') v = ok ? 1 : 0; else v = (ok ? tk[at + 2]?.v : tk[at + 3]?.v) ?? '';
      break;
    }
    default:
      if (DESCRIBE[name] !== undefined) return { text: DESCRIBE[name], note: !/^[(☐ ]/.test(DESCRIBE[name]) && DESCRIBE[name].startsWith('Word') };
      throw new Error('Error! Unknown field name.');
  }
  // Apply format switches in Word's order: date or number picture, then \* switches.
  let pre = ''; let post = '';
  if (v && typeof v === 'object' && !(v instanceof Date)) { pre = v.pre || ''; post = v.post || ''; v = v.val; }
  if (pic) { const d = asDate(v); if (!d) throw new Error('Error! Not a valid date.'); v = formatDate(d, pic); } else if (v instanceof Date) v = formatDate(v, name === 'TIME' ? 'h:mm am/pm' : 'd/M/yyyy');
  if (num) { const n = Number(String(v).replace(/,/g, '')); if (!Number.isFinite(n)) throw new Error('Error! Not a valid number.'); v = formatNumber(n, num); } else if (typeof v === 'number') v = String(Math.round(v * 1e10) / 1e10);
  for (const k of star) v = applyStar(v, k);
  return { text: `${pre}${v}${post}` };
}

// Works out every field in the text, innermost first. Text outside braces is kept as typed.
export function runFields(input, ctx = structuredClone(SAMPLE)) {
  let s = String(input); const seq = {}; let guard = 0; const notes = [];
  if (!s.includes('{')) s = `{ ${s} }`;
  for (;;) {
    const m = /\{([^{}]*)\}/.exec(s);
    if (!m || guard > 50) break;
    guard += 1;
    let out;
    try { const r = evalOne(m[1], ctx, seq); out = r.text; if (r.note) notes.push(r.text); } catch (e) { out = e.message; notes.push('error'); }
    s = s.slice(0, m.index) + out.replace(/\{|\}/g, '') + s.slice(m.index + m[0].length);
  }
  if (/[{}]/.test(s)) return { text: 'Error! Braces do not pair up. Each { needs its own }.', error: true };
  return { text: s, error: notes.includes('error'), described: notes.some((n) => n !== 'error') };
}
