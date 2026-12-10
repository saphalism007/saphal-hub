// One Excel function (#/excel/f/<NAME>): syntax with each argument explained, a live Excel style example
// where one exists, uses, common errors, tips, the mixed formulas that use it, and neighbours to browse.
import { excelFunctions, VERSION_LABEL } from '../config/excel-functions.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { gridHTML, mountGrid, colourFormula, callArgs, refsIn, refNotesHTML } from '../components/xlgrid.js';
import { parseRange, refOf, colName } from '../lib/xl.js';
import { pageHead } from './_parts.js';
import { splitArgs, helpFor } from '../config/excel-args.js';

const VER_ORDER = ['', '2010', '2013', '2016', '2019', '2021', '2024', '365'];
const list = (title, items) => (items?.length ? `<section class="section"><div class="section-head"><h2 class="section-title">${title}</h2></div><ul class="xd-ul">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : '');
export const fnLink = (name) => `<a class="chip xd-chip" href="#/excel/f/${encodeURIComponent(name)}"><code>${esc(name)}</code></a>`;

const pretty = (n) => n.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

// Which argument each part of a call fills. Extra parts in a list such as number1, number2 continue the
// numbering; a repeated pair such as criteria_range2, criteria2 repeats the last pair.
function partsFor(fnName, argDefs, formula) {
  const parts = callArgs(formula, fnName);
  if (!parts) return [];
  return parts.map((p, i) => {
    let def = argDefs[i];
    if (!def && argDefs.length) {
      const last = argDefs[argDefs.length - 1];
      const m = /^(.*?)(\d+)$/.exec(last.name);
      const pairLen = argDefs.length >= 2 && /\d+$/.test(argDefs[argDefs.length - 2].name) && m ? 2 : 1;
      const src = argDefs[argDefs.length - pairLen + ((i - argDefs.length) % pairLen)];
      const sm = /^(.*?)(\d+)$/.exec(src.name);
      def = { name: sm ? `${sm[1]}${Number(sm[2]) + Math.floor((i - argDefs.length) / pairLen) + 1}` : src.name, opt: true, base: src.name };
    }
    return { part: p, name: def?.name || `argument ${i + 1}`, opt: def?.opt, help: def ? helpFor(def.base || def.name, fnName) : '' };
  });
}

export function partsTableHTML(fnName, argDefs, formula, title) {
  const parts = partsFor(fnName, argDefs, formula);
  if (!parts.length) return '';
  const colours = new Map();
  colourFormula(formula, colours);
  return `<div class="xg-notes"><div class="xg-notes-h">${esc(title || `What each part of ${fnName}( ) is`)}</div><div class="table-wrap"><table class="table xg-notes-t"><thead><tr><th>In the example</th><th>What it is</th></tr></thead><tbody>${parts.map((x, i) => `<tr><td><code class="xg-part">${x.part === '' ? '<span class="muted">(left empty)</span>' : colourFormula(x.part, colours)}</code></td><td><code>${esc(x.name)}</code> <span class="xsmall muted">${i + 1}${['st', 'nd', 'rd'][i] || 'th'} argument${x.opt ? ', optional' : ''}</span><br>${esc(x.help)}</td></tr>`).join('')}</tbody></table></div></div>`;
}

// A plain example such as "=AMORLINC(B1,B2,B3,0,1,20%) gives 360" laid out as a sheet: each referenced
// cell is filled with the name of the figure that goes there, labelled beside it, and the formula sits in
// its own Result cell below, so it is clear what B1, B2 and B3 hold.
function staticSheet(f, argDefs) {
  const m = /^(=.*?)(?:\s+gives\s+(.+))?$/.exec(f.example || '');
  if (!m) return null;
  const formula = m[1]; const gives = m[2];
  const parts = partsFor(f.name, argDefs, formula);
  const refs = refsIn(formula).filter((r) => /\d/.test(r));
  const tooBig = refs.some((r) => { const g = parseRange(r); return g.r2 > 24 || g.c2 > 9 || (g.r2 - g.r1 + 1) * (g.c2 - g.c1 + 1) > 30; })
    || /[A-Za-z]+\[|!/.test(formula) || refsIn(formula).some((r) => !/\d/.test(r));
  if (!refs.length || tooBig) return { formula, gives, sheet: null };
  const sheet = []; const ph = []; const bold = []; const used = new Set();
  const put = (r, c, v) => { (sheet[r] ||= [])[c] = v; };
  const nameFor = (ref) => parts.find((p) => refsIn(p.part).includes(ref))?.name || 'value';
  for (const ref of refs) {
    const g = parseRange(ref);
    for (let r = g.r1; r <= g.r2; r += 1) for (let c = g.c1; c <= g.c2; c += 1) used.add(refOf(r, c));
  }
  for (const ref of refs) {
    const g = parseRange(ref); const nm = nameFor(ref);
    for (let r = g.r1; r <= g.r2; r += 1) for (let c = g.c1; c <= g.c2; c += 1) {
      const cell = refOf(r, c);
      if (!ph.includes(cell)) { put(r, c, g.r1 === g.r2 && g.c1 === g.c2 ? nm : `${nm} ${r - g.r1 + 1 + (c - g.c1) * (g.r2 - g.r1 + 1)}`); ph.push(cell); }
    }
    // A label to the left of a single cell, or above a column range, when that cell is free.
    const lr = g.r1 === g.r2 || g.c1 !== g.c2 ? g.r1 : g.r1 - 1; const lc = g.r1 === g.r2 || g.c1 !== g.c2 ? g.c1 - 1 : g.c1;
    if (lr >= 0 && lc >= 0 && !used.has(refOf(lr, lc)) && !sheet[lr]?.[lc]) { put(lr, lc, pretty(nm)); bold.push(refOf(lr, lc)); used.add(refOf(lr, lc)); }
  }
  let maxR = 0; let col = 1;
  refs.forEach((r) => { const g = parseRange(r); maxR = Math.max(maxR, g.r2); });
  const first = parseRange(refs[0]);
  col = first.c1 === 0 ? 1 : first.c1;
  const resR = maxR + 2; const res = refOf(resR, col);
  put(resR, col, ''); if (!sheet[resR][col - 1]) { put(resR, col - 1, 'Result'); bold.push(refOf(resR, col - 1)); }
  for (let r = 0; r <= resR; r += 1) sheet[r] ||= [];
  const widths = {}; for (let c = 0; c <= 9; c += 1) widths[colName(c)] = 96;
  return {
    formula, gives,
    sheet: { sheet: sheet.map((row) => Array.from({ length: Math.max(row.length, col + 1) }, (_, i) => row[i] ?? '')), head: false, ph, bold, widths,
      f: { [res]: formula }, select: res, calc: () => ({ [res]: gives || 'Result' }),
      hint: 'Grey italic cells stand for your own figures: each shows the name of the figure that goes there. Tap the Result cell to see the formula. The table below explains each part.' },
  };
}

function staticExample(f, argDefs) {
  const st = staticSheet(f, argDefs);
  if (!st) return { html: f.example ? `<p class="small">${esc(f.example)}</p>` : '<p class="small muted">No example is listed for this function.</p>', grid: null };
  const parts = partsTableHTML(f.name, argDefs, st.formula);
  if (st.sheet) return { html: `${gridHTML(st.sheet)}${parts}`, grid: st.sheet };
  return {
    html: `<div class="xg xg-static"><div class="xg-bar"><span class="xg-name">Cell</span><span class="xg-fx">fx</span><div class="xg-formula">${colourFormula(st.formula)}</div></div>
      ${st.gives ? `<div class="xg-result"><span class="muted xsmall">Result</span> <strong>${esc(st.gives)}</strong></div>` : ''}</div>
      ${parts}${refsIn(st.formula).length ? `<p class="xsmall muted">${refsIn(st.formula).map((r) => `<code>${esc(r)}</code>`).join(', ')} stand for the cells or ranges holding your own data; the table says what each must contain.</p>` : ''}`,
    grid: null,
  };
}

// The formula on a live sheet that shows this function best: the selected cell, or the first that calls it.
function mainFormula(ex, name) {
  const fs = Object.entries(ex.f || {});
  const sel = ex.select && ex.f[ex.select];
  if (sel && callArgs(sel, name)) return sel;
  return (fs.find(([, f]) => callArgs(f, name)) || fs[0] || [])[1] || '';
}

export async function render({ params }) {
  const all = excelFunctions();
  const name = params.name.toUpperCase();
  const i = all.findIndex((f) => f.name.toUpperCase() === name);
  if (i < 0) return { title: 'Excel function', html: `${pageHead('Function not found', `No worksheet function is called ${esc(params.name)}.`)}<p><a class="btn" href="#/excel">All functions</a></p>` };
  const f = all[i];
  const [{ EXAMPLES }, { MIXED }] = await Promise.all([import('../config/excel-examples.js'), import('../config/excel-mixed.js')]);
  const ex = EXAMPLES[f.name];
  const args = f.name.startsWith('.') ? [] : splitArgs(f.args);
  let mainF = ex ? mainFormula(ex, f.name) : '';
  // A shared live sheet (RIGHT uses the LEFT sheet) may not call this function; then the plain example is laid out too.
  const own = !ex || callArgs(mainF, f.name);
  const stat = own && ex ? null : staticExample(f, args);
  if (!own) mainF = '';
  const recipes = MIXED.filter((m) => m.fns.includes(f.name));
  const sameCat = all.filter((x) => x.cat === f.cat && x.name !== f.name);
  const near = [...sameCat.filter((x) => EXAMPLES[x.name]), ...sameCat.filter((x) => x.essential && !EXAMPLES[x.name])].slice(0, 10);
  const prev = all[i - 1]; const next = all[i + 1];
  const call = f.name.startsWith('.') ? f.name : `${f.name}(${f.args})`;

  const argTable = args.length ? `<div class="table-wrap"><table class="table xd-args"><thead><tr><th>Argument</th><th>Meaning</th></tr></thead><tbody>${args.map((a, k) => `<tr><td><code>${esc(a.name)}</code><br><span class="xsmall ${a.opt ? 'muted' : 'xd-req'}">${k + 1}${['st', 'nd', 'rd'][k] || 'th'}, ${a.opt ? 'optional' : 'required'}</span></td><td>${esc(helpFor(a.name, f.name))}</td></tr>`).join('')}</tbody></table></div>` : '';

  const exampleBlock = ex ? `<section class="section"><div class="section-head"><h2 class="section-title">Excel example: ${esc(ex.t)}</h2></div>
      <p class="small">${esc(ex.s)}</p>${gridHTML(ex)}
      ${mainF ? `<p class="small xd-fline">Formula in <code>${esc(ex.select && ex.f[ex.select] === mainF ? ex.select : Object.keys(ex.f).find((k) => ex.f[k] === mainF))}</code>: <code>${colourFormula(mainF)}</code></p>` : ''}
      ${mainF ? refNotesHTML(ex, mainF) : ''}${mainF ? partsTableHTML(f.name, args, mainF) : ''}</section>
      ${own ? '' : `<section class="section"><div class="section-head"><h2 class="section-title">${esc(f.name)} on its own</h2></div>${stat.html}</section>`}
      ${list('Where to use it', ex.use)}${list('Common errors', ex.err)}${list('Tips', ex.tip)}`
    : `<section class="section"><div class="section-head"><h2 class="section-title">Example</h2></div>${stat.html}</section>`;

  return {
    title: f.name,
    html: `${pageHead(f.name, esc(f.desc), `${esc(f.cat)}`)}
      <p class="xsmall muted xd-meta">${esc(VERSION_LABEL[f.ver] || VERSION_LABEL[''])}${f.essential ? '. Essential: worth knowing first' : ''}${ex ? '. Live example below' : ''}</p>
      <div class="xd-syntax"><code>${colourFormula(`=${call}`.replace(/^=\./, '.'))}</code><button type="button" class="btn btn-sm" data-copy="${esc(`=${call}`)}">Copy</button></div>
      ${argTable}
      ${exampleBlock}
      ${recipes.length ? `<section class="section"><div class="section-head"><h2 class="section-title">Advanced formulas that use ${esc(f.name)}</h2></div><div class="card"><div class="list">${recipes.map((m) => `<a class="list-item" href="#/excel/m/${m.id}"><span class="grow"><span class="t">${esc(m.t)}</span><span class="s"><code>${esc(m.formula)}</code></span></span></a>`).join('')}</div></div></section>` : ''}
      ${near.length ? `<section class="section"><div class="section-head"><h2 class="section-title">Also in ${esc(f.cat)}</h2></div><div class="xd-chips">${near.map((x) => fnLink(x.name)).join('')}</div></section>` : ''}
      <nav class="xd-pn">${prev ? `<a class="btn" href="#/excel/f/${encodeURIComponent(prev.name)}">Previous: ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a class="btn" href="#/excel/f/${encodeURIComponent(next.name)}">Next: ${esc(next.name)}</a>` : ''}</nav>
      <p class="xsmall muted">Syntax: arguments in square brackets are optional. Some regional settings use a semicolon between arguments. ${VER_ORDER.indexOf(f.ver) >= 5 ? 'Files using this function show #NAME? in older Excel.' : ''}</p>`,
    mount(root) {
      const offs = [];
      if (ex) offs.push(mountGrid(root, ex));
      if (stat?.grid) { const holder = [...root.querySelectorAll('[data-xg]')].pop(); const box = document.createElement('div'); holder.replaceWith(box); box.appendChild(holder); offs.push(mountGrid(box, stat.grid)); }
      const off = () => offs.forEach((x) => x());
      const onCopy = async (e) => { const b = e.target.closest('[data-copy]'); if (b && await copyText(b.dataset.copy)) toast('Formula copied'); };
      root.addEventListener('click', onCopy);
      return () => { off(); root.removeEventListener('click', onCopy); };
    },
  };
}
