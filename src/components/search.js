// Search: the Cmd+K palette and the full Search page share this engine.
import { MODULES, moduleById } from '../config/modules.js';
import { search, getSearch } from '../lib/content.js';
import { icon } from '../lib/icons.js';
import { esc, modVars } from '../lib/dom.js';

export function highlightTerms(text, terms) {
  let out = esc(text);
  const uniq = [...new Set(terms.filter((t) => t.length > 1))].sort((a, b) => b.length - a.length);
  if (!uniq.length) return out;
  const re = new RegExp(`(${uniq.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return out.replace(re, '<mark>$1</mark>');
}

export function resultHtml(r, i = -1) {
  const m = moduleById(r.module);
  return `<a class="result mod-scope" role="option" id="res-${i}" aria-selected="false" href="#/a/${r.id}" style="${modVars(m)}">
    <div class="r-mod">${esc(m?.short || r.module)}</div>
    <div class="r-title">${highlightTerms(r.title, r.terms)}</div>
    ${r.summary ? `<div class="r-snip">${highlightTerms(r.summary, r.terms)}</div>` : ''}
  </a>`;
}

export function filterChips(active) {
  return `<button class="chip" type="button" data-filter="" aria-pressed="${!active}">All</button>` +
    MODULES.map((m) => `<button class="chip" type="button" data-filter="${m.id}" aria-pressed="${active === m.id}">${esc(m.short)}</button>`).join('');
}

/** Wires an input, filter bar and results box together. Returns a function to run a query. */
export function bindSearch({ input, filters, results, onPick, emptyHtml = '' }) {
  let moduleId = '';
  let seq = 0;
  let sel = -1;
  const run = async () => {
    const mine = ++seq;
    const q = input.value;
    if (!q.trim()) { results.innerHTML = emptyHtml; sel = -1; return; }
    const res = await search(q, moduleId);
    if (mine !== seq) return;
    results.innerHTML = res.length ? res.map(resultHtml).join('') : `<div class="empty">No matches for “${esc(q)}”${moduleId ? ' in this module' : ''}. Try fewer words.</div>`;
    sel = -1;
  };
  input.addEventListener('input', run);
  filters?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    moduleId = b.dataset.filter;
    filters.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    run();
    input.focus();
  });
  input.addEventListener('keydown', (e) => {
    const items = [...results.querySelectorAll('.result')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!items.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((it, i) => it.setAttribute('aria-selected', String(i === sel)));
      items[sel].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      const it = items[Math.max(sel, 0)];
      if (it) { location.hash = it.getAttribute('href'); onPick?.(); }
    }
  });
  results.addEventListener('click', (e) => { if (e.target.closest('.result')) onPick?.(); });
  getSearch(); // warm the index
  return run;
}

let open = false;
export function openPalette() {
  if (open) return;
  open = true;
  const prevFocus = document.activeElement;
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `<div class="palette" role="dialog" aria-modal="true" aria-label="Search">
    <div class="palette-input">${icon('Search')}<input type="search" placeholder="Search sections, standards, topics" aria-label="Search" autocomplete="off" spellcheck="false" /><button class="icon-btn" data-close aria-label="Close">${icon('X')}</button></div>
    <div class="palette-filters">${filterChips('')}</div>
    <div class="palette-results" role="listbox"></div>
    <div class="palette-foot"><span><kbd>Up</kbd> <kbd>Down</kbd> to move</span><span><kbd>Enter</kbd> to open</span><span><kbd>Esc</kbd> to close</span></div>
  </div>`;
  document.body.appendChild(ov);
  const input = ov.querySelector('input');
  const close = () => { ov.remove(); open = false; document.removeEventListener('keydown', esc_); prevFocus?.focus?.(); };
  const esc_ = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc_);
  ov.addEventListener('click', (e) => { if (e.target === ov || e.target.closest('[data-close]')) close(); });
  bindSearch({
    input,
    filters: ov.querySelector('.palette-filters'),
    results: ov.querySelector('.palette-results'),
    onPick: close,
    emptyHtml: '<div class="empty">Type to search every module. Works offline.</div>',
  });
  ov.querySelector('.palette-results').innerHTML = '<div class="empty">Type to search every module. Works offline.</div>';
  requestAnimationFrame(() => input.focus());
}
