// Journal entry engine: each entry line holds a small formula in the entry's own variables (a, v, t ...).
// A tiny parser handles numbers, names, + - * / and brackets only, so no code from data is ever run.

export function evalExpr(src, scope) {
  const s = String(src).replace(/\s+/g, '');
  let i = 0;
  const peek = () => s[i];
  const num = () => {
    const m = /^(\d+(\.\d+)?|\.\d+)/.exec(s.slice(i));
    if (m) { i += m[0].length; return parseFloat(m[0]); }
    const n = /^[a-zA-Z_]\w*/.exec(s.slice(i));
    if (n) { i += n[0].length; const v = scope[n[0]]; if (typeof v !== 'number' || !Number.isFinite(v)) throw new Error(`Unknown ${n[0]}`); return v; }
    if (peek() === '(') { i++; const v = add(); if (s[i++] !== ')') throw new Error('Bracket'); return v; }
    if (peek() === '-') { i++; return -num(); }
    throw new Error('Formula');
  };
  const mul = () => { let v = num(); while (peek() === '*' || peek() === '/') { const op = s[i++]; const r = num(); v = op === '*' ? v * r : r === 0 ? 0 : v / r; } return v; };
  const add = () => { let v = mul(); while (peek() === '+' || peek() === '-') { const op = s[i++]; const r = mul(); v = op === '+' ? v + r : v - r; } return v; };
  const v = add();
  if (i !== s.length) throw new Error('Formula');
  return v;
}

/** Posts an entry with the given values: lines with amounts rounded to paisa, negative amounts moved to the other side. */
export function post(entry, values) {
  const scope = {};
  for (const [id, , def] of entry.vars) scope[id] = Number.isFinite(values[id]) ? values[id] : def;
  const lines = entry.lines.map(([side, account, expr]) => {
    let amt = Math.round(evalExpr(expr, scope) * 100) / 100;
    let sd = side;
    if (amt < 0) { amt = -amt; sd = side === 'dr' ? 'cr' : 'dr'; }
    return { side: sd, account, amount: amt };
  }).filter((l) => l.amount !== 0);
  const dr = lines.filter((l) => l.side === 'dr').reduce((n, l) => n + l.amount, 0);
  const cr = lines.filter((l) => l.side === 'cr').reduce((n, l) => n + l.amount, 0);
  // Debits first, as in a journal.
  lines.sort((x, y) => (x.side === y.side ? 0 : x.side === 'dr' ? -1 : 1));
  return { lines, dr: Math.round(dr * 100) / 100, cr: Math.round(cr * 100) / 100, balanced: Math.abs(dr - cr) < 0.011 };
}
