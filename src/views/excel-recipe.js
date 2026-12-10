// One advanced formula (#/excel/m/<id>): the case, when to use it, the formula laid out bracket by bracket,
// how Excel works it out, a live Excel style example, errors, and versions for other Excel releases.
import { esc, copyText, toast } from '../lib/dom.js';
import { gridHTML, mountGrid, colourFormula, formulaTree, bracketCount, refNotesHTML } from '../components/xlgrid.js';
import { pageHead } from './_parts.js';
import { fnLink } from './excel-detail.js';

const section = (title, body) => (body ? `<section class="section"><div class="section-head"><h2 class="section-title">${title}</h2></div>${body}</section>` : '');
const ul = (items) => (items?.length ? `<ul class="xd-ul">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '');

export async function render({ params }) {
  const { MIXED, MIXED_GROUPS } = await import('../config/excel-mixed.js');
  const i = MIXED.findIndex((m) => m.id === params.id);
  if (i < 0) return { title: 'Advanced formula', html: `${pageHead('Formula not found')}<p><a class="btn" href="#/excel?tab=mixed">All advanced formulas</a></p>` };
  const m = MIXED[i];
  const group = MIXED_GROUPS.find(([k]) => k === m.g)?.[1] || '';
  const b = bracketCount(m.formula);
  const prev = MIXED[i - 1]; const next = MIXED[i + 1];
  const colours = new Map();
  const bar = colourFormula(m.formula, colours);

  return {
    title: m.t,
    html: `${pageHead(m.t, esc(m.s), esc(group))}
      <p class="xsmall muted xd-meta">${esc(m.level)}. Uses ${m.fns.map((f) => `<code>${esc(f)}</code>`).join(', ')}</p>
      <div class="xr-formula"><div class="xr-formula-code"><code>${bar}</code></div><button type="button" class="btn btn-sm" data-copy="${esc(m.formula)}">Copy formula</button></div>
      ${section('When to use it', `<p>${esc(m.when)}</p>`)}
      ${section('Where it helps in practice', ul(m.real))}
      ${section('Reading the brackets', `<p class="small">${b.open} opening and ${b.close} closing brackets, nested ${b.deepest} deep. Each function sits on its own line below, with its arguments indented under it. The coloured rail joins a bracket to its partner.</p>
        <div class="ft-wrap">${formulaTree(m.formula, new Map(colours))}</div>
        <p class="small">${esc(m.br)}</p>`)}
      ${section('How Excel works it out', `<ol class="xd-ol">${m.parts.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>`)}
      ${section('Try it in the sheet', `${gridHTML(m.grid)}${refNotesHTML(m.grid, m.formula, 'What each cell in the formula holds (tap a reference to find it in the sheet)')}`)}
      ${m.note ? `<p class="small xd-note">${esc(m.note)}</p>` : ''}
      ${section('Potential errors and fixes', `<div class="table-wrap"><table class="table"><thead><tr><th>What you see</th><th>Why, and the fix</th></tr></thead><tbody>${m.err.map(([a, c]) => `<tr><td>${esc(a)}</td><td>${esc(c)}</td></tr>`).join('')}</tbody></table></div>`)}
      ${m.vars?.length ? section('Other ways to write it', m.vars.map(([lbl, f]) => `<div class="xr-var"><span class="small muted">${esc(lbl)}</span><div class="xr-formula"><div class="xr-formula-code"><code>${f.startsWith('=') ? colourFormula(f) : esc(f)}</code></div>${f.startsWith('=') ? `<button type="button" class="btn btn-sm" data-copy="${esc(f.split('  (')[0])}">Copy</button>` : ''}</div></div>`).join('')) : ''}
      ${section('The functions used', `<div class="xd-chips">${m.fns.map(fnLink).join('')}</div>`)}
      <nav class="xd-pn">${prev ? `<a class="btn" href="#/excel/m/${prev.id}">Previous</a>` : '<span></span>'}<a class="btn" href="#/excel?tab=mixed">All ${MIXED.length}</a>${next ? `<a class="btn" href="#/excel/m/${next.id}">Next</a>` : '<span></span>'}</nav>`,
    mount(root) {
      const off = mountGrid(root, m.grid);
      const onCopy = async (e) => { const btn = e.target.closest('[data-copy]'); if (btn && await copyText(btn.dataset.copy)) toast('Formula copied'); };
      root.addEventListener('click', onCopy);
      return () => { off(); root.removeEventListener('click', onCopy); };
    },
  };
}
