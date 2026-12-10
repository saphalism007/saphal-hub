// Search: the Cmd+K palette and the full Search page share this engine (src/lib/finder.js).
// Results show from the first letter, grouped by kind, and narrow with each letter typed.
import { findAll, FILTERS, KIND_LABEL, KIND_ICON } from '../lib/finder.js';
import { getSearch } from '../lib/content.js';
import { moduleById } from '../config/modules.js';
import { icon } from '../lib/icons.js';
import { esc, modVars } from '../lib/dom.js';

export function highlightTerms(text, terms) {
  const out = esc(text);
  const uniq = [...new Set(terms.filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!uniq.length) return out;
  // Mark the start of words for one letter terms, anywhere for longer ones.
  const re = new RegExp(uniq.map((t) => { const e = esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return t.length === 1 ? `(?<![\\p{L}\\p{N}])${e}` : e; }).join('|'), 'giu');
  return out.replace(re, (m) => `<mark>${m}</mark>`);
}

function itemHtml(x, terms) {
  const m = x.mod ? moduleById(x.mod) : null;
  const where = x.kind === 'article' ? (x.where || '') : KIND_LABEL[x.kind];
  const snip = x.sub ? x.sub.slice(0, 180) : '';
  return `<a class="result${m ? ' mod-scope' : ''}" role="option" aria-selected="false" href="${esc(x.href)}"${x.external ? ' target="_blank" rel="noopener"' : ''}${m ? ` style="${modVars(m)}"` : ''}>
    <span class="r-ic">${icon(KIND_ICON[x.kind] || 'FileText')}</span>
    <span class="r-main"><span class="r-mod">${esc(where)}${x.body ? ', found in the text' : ''}</span>
    <span class="r-title">${highlightTerms(x.title, terms)}</span>
    ${snip ? `<span class="r-snip">${highlightTerms(snip, terms)}</span>` : ''}</span>
  </a>`;
}

export function filterChips(active = '') {
  return FILTERS.map(([v, l]) => `<button class="chip" type="button" data-filter="${v}" aria-pressed="${active === v}">${l}</button>`).join('');
}

// The last few searches that led somewhere, kept on this device only (a separate key from the app data).
const RECENT_KEY = 'scil.recent-searches';
const recent = () => { try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; } catch { return []; } };
const remember = (q) => {
  const t = q.trim(); if (t.length < 2) return;
  try { localStorage.setItem(RECENT_KEY, JSON.stringify([t, ...recent().filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 8))); } catch { /* storage full or blocked */ }
};
const recentHtml = () => { const r = recent(); return r.length ? `<div class="r-recent"><div class="r-group-head">Recent searches <button type="button" class="r-clear" data-clear-recent>Clear</button></div><div class="r-recent-list">${r.map((x) => `<button type="button" class="chip" data-recent="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>` : ''; };

/** Wires an input, filter bar and results box together. Returns a function to run a query. */
export function bindSearch({ input, filters, results, onPick, emptyHtml = '', perGroup = 5 }) {
  let filter = '';
  let seq = 0;
  let sel = -1;
  const expanded = new Set();
  let last = [];
  const draw = (q) => {
    const terms = q.toLowerCase().trim().split(/\s+/);
    const total = last.reduce((n, g) => n + g.items.length, 0);
    results.innerHTML = total ? `<div class="r-count">${total} result${total === 1 ? '' : 's'}</div>` + last.map((g) => {
      const show = expanded.has(g.kind) || last.length === 1 ? g.items.slice(0, 60) : g.items.slice(0, perGroup);
      return `<div class="r-group"><div class="r-group-head">${esc(KIND_LABEL[g.kind])} <span class="muted">${g.items.length}</span></div>
        ${show.map((x) => itemHtml(x, terms)).join('')}
        ${g.items.length > show.length ? `<button type="button" class="r-more" data-more="${g.kind}">Show all ${g.items.length} in ${esc(KIND_LABEL[g.kind])}</button>` : ''}</div>`;
    }).join('') : `<div class="empty">No matches for “${esc(q)}”. Try fewer letters or another word.</div>`;
    sel = -1;
  };
  const run = async () => {
    const mine = ++seq;
    const q = input.value;
    if (!q.trim()) { results.innerHTML = recentHtml() + emptyHtml; sel = -1; return; }
    const res = await findAll(q, filter);
    if (mine !== seq) return;
    last = res;
    draw(q);
  };
  input.addEventListener('input', () => { expanded.clear(); run(); });
  filters?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    filter = b.dataset.filter;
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
      if (it) { remember(input.value); if (it.target === '_blank') window.open(it.href, '_blank', 'noopener'); else location.hash = it.getAttribute('href'); onPick?.(); }
    }
  });
  results.addEventListener('click', (e) => {
    const more = e.target.closest('[data-more]');
    if (more) { expanded.add(more.dataset.more); draw(input.value); return; }
    const rec = e.target.closest('[data-recent]');
    if (rec) { input.value = rec.dataset.recent; run(); input.focus(); return; }
    if (e.target.closest('[data-clear-recent]')) { try { localStorage.removeItem(RECENT_KEY); } catch { /* blocked */ } run(); return; }
    if (e.target.closest('.result')) { remember(input.value); onPick?.(); }
  });
  getSearch(); // warm the full text index
  return run;
}

const HINT = '<div class="empty">Type a letter or a word. Searches the library, tools, every rate, penalties, all Excel functions and formulas, your clients, tasks, diary and notes, links and pages. Works offline.</div>';

let open = false;
export function openPalette() {
  if (open) return;
  open = true;
  const prevFocus = document.activeElement;
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `<div class="palette" role="dialog" aria-modal="true" aria-label="Search">
    <div class="palette-input">${icon('Search')}<input type="search" placeholder="Search everything" aria-label="Search" autocomplete="off" spellcheck="false" enterkeyhint="search" /><button class="icon-btn" data-close aria-label="Close">${icon('X')}</button></div>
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
  bindSearch({ input, filters: ov.querySelector('.palette-filters'), results: ov.querySelector('.palette-results'), onPick: close, emptyHtml: HINT });
  ov.querySelector('.palette-results').innerHTML = recentHtml() + HINT;
  requestAnimationFrame(() => input.focus());
}

export { HINT as SEARCH_HINT };

/** Builds the search pool and the full text index ahead of the first search. */
export function warmSearch() { getSearch(); import('../lib/finder.js').then((f) => f.findAll('a')).catch(() => {}); }
