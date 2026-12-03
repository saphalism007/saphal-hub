// A safe calculator: parses the expression itself (no eval). Understands
//   + - * / ^ and the keys x and the division sign, brackets, 12,34,567 with commas,
//   percent the way a desk calculator does it (500 + 13% is 565, 500 * 13% is 65),
//   lakh, crore, arab and k as multipliers (12 lakh, 1.5 crore, 25k),
//   sqrt, ln, log, abs, round, floor, ceil, sin, cos, tan (degrees), factorial (!), pi, e and ans.

const WORDS = { lakh: 1e5, lac: 1e5, lakhs: 1e5, crore: 1e7, crores: 1e7, cr: 1e7, arab: 1e9, k: 1e3, thousand: 1e3, million: 1e6, m: 1e6, billion: 1e9, bn: 1e9 };
const FUNCS = {
  sqrt: Math.sqrt, ln: Math.log, log: Math.log10, abs: Math.abs, round: Math.round, floor: Math.floor, ceil: Math.ceil,
  sin: (d) => Math.sin(d * Math.PI / 180), cos: (d) => Math.cos(d * Math.PI / 180), tan: (d) => Math.tan(d * Math.PI / 180), exp: Math.exp,
};
const CONSTS = { pi: Math.PI, e: Math.E };

function tokenize(src) {
  const s = String(src).replace(/[×xX]/g, (c, i, all) => (c === 'x' || c === 'X') && /[a-z]/i.test(all[i - 1] || '') ? c : '*')
    .replace(/÷/g, '/').replace(/−/g, '-').replace(/√/g, 'sqrt').replace(/π/g, 'pi');
  const out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const num = /^(\d[\d,]*\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i));
    if (num) { out.push({ t: 'n', v: parseFloat(num[0].replace(/,/g, '')) }); i += num[0].length; continue; }
    const id = /^[a-z]+/i.exec(s.slice(i));
    if (id) { out.push({ t: 'id', v: id[0].toLowerCase() }); i += id[0].length; continue; }
    if ('+-*/^%()!'.includes(c)) { out.push({ t: c }); i++; continue; }
    throw new Error(`Cannot read "${c}"`);
  }
  return out;
}

function fact(n) {
  if (n < 0 || !Number.isInteger(n) || n > 170) throw new Error('Factorial needs a whole number up to 170');
  let r = 1; for (let k = 2; k <= n; k++) r *= k; return r;
}

/** Evaluates an expression. ans is the previous answer. Throws Error with a plain message. */
export function evaluate(src, ans = 0) {
  const tk = tokenize(src);
  if (!tk.length) throw new Error('Empty');
  let p = 0;
  const peek = () => tk[p];
  const take = (t) => (tk[p] && tk[p].t === t ? tk[p++] : null);

  function expr() {
    let a = term();
    for (;;) {
      if (take('+')) { const b = term(); a = { v: b.pct ? a.v * (1 + b.v) : a.v + b.v }; } else if (take('-')) { const b = term(); a = { v: b.pct ? a.v * (1 - b.v) : a.v - b.v }; } else return a;
    }
  }
  function term() {
    let a = unary();
    for (;;) {
      if (take('*')) a = { v: a.v * unary().v };
      else if (take('/')) { const b = unary().v; if (b === 0) throw new Error('Cannot divide by zero'); a = { v: a.v / b }; } else if (peek() && (peek().t === '(' || peek().t === 'n' || (peek().t === 'id' && !(peek().v in WORDS)))) a = { v: a.v * unary().v }; // 2(3) or 2pi
      else return a;
    }
  }
  function unary() {
    if (take('-')) { const r = unary(); return { v: -r.v, pct: r.pct }; }
    if (take('+')) return unary();
    return power();
  }
  function power() {
    const base = postfix();
    if (take('^')) { const ex = unary(); return { v: base.v ** ex.v }; }
    return base;
  }
  function postfix() {
    let r = primary();
    for (;;) {
      if (take('%')) r = { v: r.v / 100, pct: true };
      else if (take('!')) r = { v: fact(r.v) };
      else if (peek()?.t === 'id' && peek().v in WORDS) r = { v: r.v * WORDS[tk[p++].v], pct: r.pct };
      else return r;
    }
  }
  function primary() {
    const t = tk[p++];
    if (!t) throw new Error('Incomplete');
    if (t.t === 'n') return { v: t.v };
    if (t.t === '(') { const r = expr(); if (!take(')')) throw new Error('Close the bracket'); return r; }
    if (t.t === 'id') {
      if (t.v === 'ans') return { v: ans };
      if (t.v in CONSTS) return { v: CONSTS[t.v] };
      if (t.v in FUNCS) {
        const arg = take('(') ? (() => { const r = expr(); if (!take(')')) throw new Error('Close the bracket'); return r; })() : postfix();
        return { v: FUNCS[t.v](arg.v) };
      }
      throw new Error(`Unknown word "${t.v}"`);
    }
    throw new Error('Incomplete');
  }
  // Let an unclosed bracket at the end count as closed, as phone calculators do.
  const open = tk.filter((x) => x.t === '(').length - tk.filter((x) => x.t === ')').length;
  for (let k = 0; k < open; k++) tk.push({ t: ')' });
  const r = expr();
  if (p < tk.length) throw new Error('Check the expression');
  if (!Number.isFinite(r.v)) throw new Error('Result is not a number');
  return r.v;
}
