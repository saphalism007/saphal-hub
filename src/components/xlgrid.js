// Excel style worked example: Name Box, formula bar, column letters, row numbers, blue input cells that
// recalculate as you type, and the cells a formula refers to outlined in colour, as Excel does.
import { parseRef, parseRange, refOf, colName, show, isErr, parseEntry } from '../lib/xl.js';
import { esc } from '../lib/dom.js';

const REF_RE = /(\$?[A-Z]{1,3}\$?\d+(?::\$?[A-Z]{1,3}\$?\d+)?)/y;
const FN_RE = /([A-Z][A-Z0-9.]*)(?=\()/y;

// Colour a formula: strings, cell references (one colour per reference), functions, and brackets by depth.
export function colourFormula(formula, refColours = new Map()) {
  let out = ''; let depth = 0; let i = 0;
  const s = String(formula);
  while (i < s.length) {
    const ch = s[i];
    if (ch === '"') {
      const j = s.indexOf('"', i + 1); const end = j < 0 ? s.length : j + 1;
      out += `<span class="fx-str">${esc(s.slice(i, end))}</span>`; i = end; continue;
    }
    if (ch === '(') { out += `<span class="fx-b fx-b${depth % 4}">(</span>`; depth += 1; i += 1; continue; }
    if (ch === ')') { depth -= 1; out += `<span class="fx-b fx-b${((depth % 4) + 4) % 4}">)</span>`; i += 1; continue; }
    const prev = s[i - 1] || '';
    if (/[A-Z$]/.test(ch) && !/[A-Za-z0-9_.\[]/.test(prev)) {
      FN_RE.lastIndex = i;
      const fm = FN_RE.exec(s);
      if (fm) { out += `<span class="fx-fn">${fm[1]}</span>`; i += fm[1].length; continue; }
      REF_RE.lastIndex = i;
      const rm = REF_RE.exec(s);
      if (rm && !/[A-Za-z0-9_(]/.test(s[i + rm[1].length] || '')) {
        const key = rm[1].replace(/\$/g, '');
        if (!refColours.has(key)) refColours.set(key, refColours.size % 6);
        out += `<span class="fx-ref fx-r${refColours.get(key)}">${rm[1]}</span>`; i += rm[1].length; continue;
      }
    }
    out += esc(ch); i += 1;
  }
  return out;
}

function fmtTable(fmt = {}) {
  const map = new Map();
  for (const [range, f] of Object.entries(fmt)) {
    const { r1, c1, r2, c2 } = parseRange(range);
    for (let r = r1; r <= r2; r += 1) for (let c = c1; c <= c2; c += 1) map.set(refOf(r, c), f);
  }
  return map;
}

function accessor(values) {
  const get = (ref) => { const p = parseRef(ref); const v = values[p.r]?.[p.c]; return v === undefined || v === null ? '' : v; };
  const table = (range) => {
    const { r1, c1, r2, c2 } = parseRange(range);
    const out = [];
    for (let r = r1; r <= r2; r += 1) { const row = []; for (let c = c1; c <= c2; c += 1) row.push(values[r]?.[c] ?? ''); out.push(row); }
    return out;
  };
  return { v: get, t: table, r: (range) => table(range).flat() };
}

// Work out every result. Returns the full value grid, which cells are formulas or spill children.
export function evaluate(ex, base) {
  const values = base.map((row) => row.slice());
  const spill = new Map(); // ref -> anchor ref
  let out = {};
  try { out = ex.calc ? ex.calc(accessor(values)) : {}; } catch { out = Object.fromEntries(Object.keys(ex.f || {}).map((k) => [k, '#VALUE!'])); }
  for (const [ref, v] of Object.entries(out)) {
    const p = parseRef(ref);
    const put = (r, c, val) => { (values[r] ||= [])[c] = val; };
    if (Array.isArray(v)) {
      const rows = Array.isArray(v[0]) ? v : v.map((x) => [x]);
      rows.forEach((row, i) => row.forEach((val, j) => { put(p.r + i, p.c + j, val); if (i || j) spill.set(refOf(p.r + i, p.c + j), ref); }));
    } else put(p.r, p.c, v);
  }
  return { values, spill };
}

export function gridHTML(ex) {
  return `<div class="xg" data-xg>
    <div class="xg-bar"><span class="xg-name" data-name></span><span class="xg-fx">fx</span><div class="xg-formula" data-formula></div></div>
    <div class="xg-scroll"><table class="xg-t" data-table></table></div>
    ${ex.hint ? `<p class="xg-hint">${esc(ex.hint)}</p>` : ex.input?.length ? '<p class="xg-hint">Blue cells are inputs. Tap one and type a new value; the results recalculate. Tap any cell to see what it holds.</p>' : '<p class="xg-hint">Tap any cell to see what it holds.</p>'}
  </div>`;
}

export function mountGrid(root, ex) {
  const wrap = root.querySelector('[data-xg]');
  if (!wrap) return () => {};
  const tableEl = wrap.querySelector('[data-table]');
  const nameEl = wrap.querySelector('[data-name]');
  const barEl = wrap.querySelector('[data-formula]');
  const fmts = fmtTable(ex.fmt);
  const inputs = new Set(ex.input || []);
  const formulas = ex.f || {};
  const base = ex.sheet.map((row) => row.slice());
  const bold = new Set(ex.bold || []);
  let state = evaluate(ex, base);
  let selected = ex.select || Object.keys(formulas)[0] || 'A1';

  const size = () => {
    let rows = state.values.length; let cols = 0;
    state.values.forEach((row) => { if (row) cols = Math.max(cols, row.length); });
    Object.keys(formulas).forEach((r) => { const p = parseRef(r); rows = Math.max(rows, p.r + 1); cols = Math.max(cols, p.c + 1); });
    return { rows: Math.max(rows, ex.minRows || 0), cols: Math.max(cols, ex.minCols || 0) };
  };

  const cellText = (ref, v) => (isErr(v) ? v : show(v, fmts.get(ref)));
  const cellClass = (ref, v, r) => {
    const cls = [];
    if (typeof v === 'number') cls.push('num');
    if (typeof v === 'boolean') cls.push('bool');
    if (isErr(v)) cls.push('err');
    if (formulas[ref]) cls.push('fx');
    if (state.spill.has(ref)) cls.push('sp');
    if (inputs.has(ref)) cls.push('in');
    if (ex.ph?.includes(ref)) cls.push('ph');
    if ((r === 0 && ex.head !== false) || bold.has(ref)) cls.push('hd');
    return cls.join(' ');
  };

  function draw() {
    const { rows, cols } = size();
    let html = `<thead><tr><th class="xg-c"></th>${Array.from({ length: cols }, (_, c) => `<th>${colName(c)}</th>`).join('')}</tr></thead><tbody>`;
    for (let r = 0; r < rows; r += 1) {
      html += `<tr><th>${r + 1}</th>`;
      for (let c = 0; c < cols; c += 1) {
        const ref = refOf(r, c);
        const v = state.values[r]?.[c] ?? '';
        const w = ex.widths?.[colName(c)];
        html += `<td data-ref="${ref}" class="${cellClass(ref, v, r)}"${w ? ` style="min-width:${w}px"` : ''}>${inputs.has(ref)
          ? `<input class="xg-in" size="${Math.max(5, cellText(ref, v).length + 1)}" value="${esc(cellText(ref, v))}" aria-label="Cell ${ref}" inputmode="text" autocomplete="off" spellcheck="false">`
          : esc(cellText(ref, v))}</td>`;
      }
      html += '</tr>';
    }
    tableEl.innerHTML = `${html}</tbody>`;
    select(selected);
  }

  function refresh() {
    state = evaluate(ex, base);
    tableEl.querySelectorAll('td[data-ref]').forEach((td) => {
      const ref = td.dataset.ref;
      if (inputs.has(ref)) return;
      const p = parseRef(ref);
      const v = state.values[p.r]?.[p.c] ?? '';
      const t = cellText(ref, v);
      if (td.textContent !== t) td.textContent = t;
      td.className = cellClass(ref, v, p.r);
    });
    select(selected);
  }

  function select(ref) {
    selected = ref;
    tableEl.querySelectorAll('.sel, [data-hl]').forEach((td) => { td.classList.remove('sel'); td.removeAttribute('data-hl'); });
    const td = tableEl.querySelector(`td[data-ref="${ref}"]`);
    td?.classList.add('sel');
    nameEl.textContent = ref;
    const anchor = state.spill.get(ref);
    const f = formulas[ref] || (anchor ? formulas[anchor] : null);
    if (f) {
      const colours = new Map();
      barEl.innerHTML = `<span class="${anchor ? 'xg-ghost' : ''}">${colourFormula(f, colours)}</span>`;
      for (const [key, k] of colours) {
        if (!/^[A-Z]+\d+(:[A-Z]+\d+)?$/.test(key)) continue;
        const { r1, c1, r2, c2 } = parseRange(key);
        for (let r = r1; r <= r2; r += 1) for (let c = c1; c <= c2; c += 1) tableEl.querySelector(`td[data-ref="${refOf(r, c)}"]`)?.setAttribute('data-hl', k);
      }
    } else {
      const p = parseRef(ref);
      const v = state.values[p.r]?.[p.c] ?? '';
      barEl.textContent = typeof v === 'number' && fmts.get(ref) === 'date' ? show(v, 'date') : show(v);
    }
  }

  const onClick = (e) => { const td = e.target.closest('td[data-ref]'); if (td) select(td.dataset.ref); };
  const onChip = (e) => {
    const chip = e.target.closest('.xg-refchip'); if (!chip) return;
    const ref = chip.textContent.split(':')[0];
    if (!parseRef(ref)) return;
    select(ref);
    const td = tableEl.querySelector(`td[data-ref="${ref}"]`);
    td?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    wrap.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    td?.classList.add('flash'); setTimeout(() => { td?.classList.remove('flash'); }, 1200);
  };
  root.addEventListener('click', onChip);
  let raf = 0;
  const onInput = (e) => {
    const input = e.target.closest('.xg-in'); if (!input) return;
    const ref = input.closest('td').dataset.ref; const p = parseRef(ref);
    (base[p.r] ||= [])[p.c] = parseEntry(input.value, fmts.get(ref));
    cancelAnimationFrame(raf); raf = requestAnimationFrame(refresh);
  };
  const onFocus = (e) => { const td = e.target.closest('td[data-ref]'); if (td) select(td.dataset.ref); };
  tableEl.addEventListener('click', onClick);
  tableEl.addEventListener('input', onInput);
  tableEl.addEventListener('focusin', onFocus);
  draw();
  return () => { root.removeEventListener('click', onChip); tableEl.removeEventListener('click', onClick); tableEl.removeEventListener('input', onInput); tableEl.removeEventListener('focusin', onFocus); };
}

// Formula laid out as a tree: each function on its own line with its arguments indented under it, and a
// coloured rail joining each opening bracket to its closing bracket. Short calls stay on one line.
function parseSeq(s, st) {
  const segs = []; let buf = '';
  const flush = () => { if (buf) segs.push(buf); buf = ''; };
  while (st.i < s.length) {
    const ch = s[st.i];
    if (ch === '"') { const j = s.indexOf('"', st.i + 1); const end = j < 0 ? s.length : j + 1; buf += s.slice(st.i, end); st.i = end; continue; }
    if (ch === '{') { const j = s.indexOf('}', st.i); const end = j < 0 ? s.length : j + 1; buf += s.slice(st.i, end); st.i = end; continue; }
    if (ch === ',' || ch === ')') break;
    const prev = s[st.i - 1] || '';
    FN_RE.lastIndex = st.i;
    const fm = /[A-Z]/.test(ch) && !/[A-Za-z0-9_.]/.test(prev) ? FN_RE.exec(s) : null;
    if (fm || ch === '(') {
      flush();
      const fn = fm ? fm[1] : '';
      st.i += fn.length + 1;
      const args = [];
      while (st.i <= s.length) {
        args.push(parseSeq(s, st));
        if (s[st.i] === ',') { st.i += 1; continue; }
        if (s[st.i] === ')') st.i += 1;
        break;
      }
      segs.push({ fn, args });
      continue;
    }
    buf += ch; st.i += 1;
  }
  flush();
  return segs;
}
const flat = (segs) => segs.map((x) => (typeof x === 'string' ? x : `${x.fn}(${x.args.map(flat).join(',')})`)).join('');
const simple = (node) => node.args.every((a) => a.every((x) => typeof x === 'string' || simple(x))) && flat([node]).length <= 34;

export function formulaTree(formula, refColours = new Map()) {
  const src = String(formula).replace(/^=/, '');
  const segs = parseSeq(src, { i: 0 });
  const seq = (list, d) => list.map((x) => (typeof x === 'string' ? `<span>${colourFormula(x, refColours)}</span>` : call(x, d))).join('');
  const inline = (node, d) => `${node.fn ? `<span class="fx-fn">${node.fn}</span>` : ''}<span class="fx-b fx-b${d % 4}">(</span>${node.args.map((a) => seq(a, d + 1)).join(',')}<span class="fx-b fx-b${d % 4}">)</span>`;
  function call(node, d) {
    if (simple(node)) return inline(node, d);
    return `<span class="ft-call ft-d${d % 4}">${node.fn ? `<span class="fx-fn">${node.fn}</span>` : ''}<span class="fx-b fx-b${d % 4}">(</span><span class="ft-args">${node.args.map((a, i) => `<span class="ft-arg">${seq(a, d + 1)}${i < node.args.length - 1 ? '<span class="ft-comma">,</span>' : ''}</span>`).join('')}</span><span class="fx-b fx-b${d % 4}">)</span></span>`;
  }
  return `<div class="ft"><span class="ft-eq">=</span>${seq(segs, 0)}</div>`;
}

// Bracket count for a formula, ignoring brackets inside quotes.
export function bracketCount(formula) {
  const s = String(formula).replace(/"[^"]*"/g, '');
  let open = 0; let close = 0; let deepest = 0; let d = 0;
  for (const ch of s) { if (ch === '(') { open += 1; d += 1; deepest = Math.max(deepest, d); } if (ch === ')') { close += 1; d -= 1; } }
  return { open, close, deepest };
}

// The arguments of the first call to fnName inside a formula, as typed: "=ROUND(A2*13%,2)" gives
// ["A2*13%", "2"]. Returns null when the function is not called in it.
export function callArgs(formula, fnName) {
  const segs = parseSeq(String(formula).replace(/^=/, ''), { i: 0 });
  const find = (list) => {
    for (const x of list) {
      if (typeof x === 'string') continue;
      if (x.fn.toUpperCase() === fnName.toUpperCase()) return x;
      for (const a of x.args) { const hit = find(a); if (hit) return hit; }
    }
    return null;
  };
  const node = find(segs);
  return node ? node.args.map((a) => flat(a)).filter((a, i, all) => a !== '' || i < all.length - 1) : null;
}

// Cell references in a formula, in order, without repeats: ["B2:B7", "F2"].
export function refsIn(formula) {
  const s = String(formula).replace(/"[^"]*"/g, '""');
  const out = []; const re = /(?<![A-Za-z0-9_.[])(\$?[A-Z]{1,3}\$?\d+(?::\$?[A-Z]{1,3}\$?\d+)?)(?![A-Za-z0-9_(])/g;
  let m;
  while ((m = re.exec(s))) { const k = m[1].replace(/\$/g, ''); if (!out.includes(k)) out.push(k); }
  const cols = /(?<![A-Za-z0-9_.[$])(\$?[A-Z]{1,3}:\$?[A-Z]{1,3})(?![A-Za-z0-9_(])/g;
  while ((m = cols.exec(s))) { const k = m[1].replace(/\$/g, ''); if (!out.includes(k)) out.push(k); }
  return out;
}

// What each reference in a formula points at on the example sheet, worded from the sheet's own labels.
export function refNotes(ex, formula) {
  const base = ex.sheet;
  const fmts = fmtTable(ex.fmt);
  const at = (r, c) => base[r]?.[c] ?? '';
  const head = (c) => (ex.head !== false && typeof at(0, c) === 'string' ? at(0, c) : '');
  const left = (r, c) => { for (let k = c - 1; k >= 0; k -= 1) { const v = at(r, k); if (typeof v === 'string' && v && !/^[A-Z]-?\d/.test(v)) return v; if (v !== '') break; } return ''; };
  const colours = new Map();
  colourFormula(formula, colours);
  const state = evaluate(ex, base);
  return refsIn(formula).map((ref) => {
    const k = colours.get(ref) ?? 0;
    const { r1, c1, r2, c2 } = parseRange(ref);
    let text;
    if (r1 === r2 && c1 === c2) {
      const label = r1 > 0 && head(c1) ? head(c1) : left(r1, c1) || head(c1);
      const v = state.values[r1]?.[c1] ?? '';
      const shown = isErr(v) ? v : show(v, fmts.get(ref));
      const where = ex.input?.includes(ref) ? 'an input you can change' : ex.f?.[ref] ? 'a formula result' : '';
      text = `${label ? `${label}` : 'The cell'}${shown !== '' ? `, now ${shown}` : ''}${where ? ` (${where})` : ''}`;
    } else if (c1 === c2) {
      const label = head(c1) || left(r1, c1);
      text = `${label ? `The ${label} column` : `Column ${colName(c1)}`}, rows ${r1 + 1} to ${r2 + 1} (${r2 - r1 + 1} cells)`;
    } else if (r1 === r2) {
      text = `${left(r1, c1) || `Row ${r1 + 1}`}, columns ${colName(c1)} to ${colName(c2)}`;
    } else {
      const heads = Array.from({ length: c2 - c1 + 1 }, (_, i) => head(c1 + i)).filter(Boolean);
      text = `The table in rows ${r1 + 1} to ${r2 + 1}${heads.length ? `, columns ${heads.join(', ')}` : ''}`;
    }
    return { ref, k, text };
  });
}

export function refNotesHTML(ex, formula, title = 'What each cell in the formula holds') {
  const notes = refNotes(ex, formula);
  if (!notes.length) return '';
  return `<div class="xg-notes"><div class="xg-notes-h">${esc(title)}</div><table class="table xg-notes-t"><tbody>${notes.map((n) => `<tr><td><code class="fx-ref fx-r${n.k} xg-refchip" data-k="${n.k}">${n.ref}</code></td><td>${esc(n.text)}</td></tr>`).join('')}</tbody></table></div>`;
}
