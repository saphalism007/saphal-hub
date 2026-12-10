// Excel reference (#/excel): every worksheet function with syntax and an example, Windows and Mac shortcuts,
// and the guides in the Excel module. Tabs: ?tab=functions | shortcuts | guides.
import { excelFunctions, FUNCTION_CATEGORIES, VERSION_LABEL } from '../config/excel-functions.js';
import { SHORTCUT_GROUPS, RIBBON_KEYS } from '../config/excel-shortcuts.js';
import { moduleById } from '../config/modules.js';
import { articlesIn } from '../lib/content.js';
import { esc } from '../lib/dom.js';
import { pageHead, articleItem } from './_parts.js';

const TABS = [['functions', 'Functions'], ['shortcuts', 'Shortcuts'], ['guides', 'Guides']];
// "Ctrl+Shift++" ends in the plus key itself, so split on a + only when a key name follows it.
const combo = (seq) => {
  const parts = seq.endsWith('++') ? [...seq.slice(0, -2).split('+'), '+'] : seq.split('+');
  return parts.map((x) => `<kbd>${esc(x.trim())}</kbd>`).join('+<wbr>');
};
const keys = (k) => (k
  ? k.split(/ (or|and) /).map((alt, i) => (i % 2 ? ` <span class="muted">${alt}</span> ` : alt.split(/,\s*/).map(combo).join(', '))).join('')
  : '<span class="muted">None listed</span>');

function fnRow(f) {
  const call = f.name.startsWith('.') ? f.name : `${f.name}(${f.args})`;
  const hay = `${f.name} ${f.cat} ${f.desc} ${f.example}`.toLowerCase();
  return `<div class="list-item xf-row" data-t="${esc(hay)}" data-c="${esc(f.cat)}" data-e="${f.essential ? 1 : 0}">
    <span class="grow">
      <span class="t"><code class="xf-name">${esc(f.name)}</code>${f.essential ? ' <span class="xsmall muted">Essential</span>' : ''}</span>
      <span class="s xf-syn"><code>${esc(call)}</code></span>
      <span class="s">${esc(f.desc)}</span>
      ${f.example && f.example.startsWith('=') ? `<span class="s xf-ex"><code>${esc(f.example)}</code></span>` : ''}
      <span class="xsmall muted">${esc(f.cat)}. ${esc(VERSION_LABEL[f.ver] || VERSION_LABEL[''])}</span>
    </span>
  </div>`;
}

function functionsPane() {
  const all = excelFunctions();
  const cats = FUNCTION_CATEGORIES();
  return `<div class="xf-bar">
      <input class="input" type="search" id="xf-q" placeholder="Search, for example lookup, EMI, date, VAT" aria-label="Search functions">
      <select class="input" id="xf-cat" aria-label="Category"><option value="">All categories (${all.length})</option>${cats.map((c) => `<option>${esc(c)}</option>`).join('')}</select>
      <label class="xf-ess"><input type="checkbox" id="xf-ess"> Essentials only</label>
    </div>
    <p class="xsmall muted" id="xf-count" aria-live="polite"></p>
    <div class="card"><div class="list" id="xf-list">${all.map(fnRow).join('')}</div></div>
    <p class="xsmall muted" style="margin-top:var(--s-2)">Names, categories and versions follow Microsoft's function list. Syntax: arguments in square brackets are optional. Some regional settings use a semicolon instead of a comma between arguments.</p>`;
}

function shortcutsPane() {
  const table = (g) => `<section class="section xs-group"><div class="section-head"><h2 class="section-title">${esc(g.title)}</h2></div>
    <div class="table-wrap"><table class="table xs-table"><thead><tr><th>Action</th><th class="xs-win">Windows</th><th class="xs-mac">Mac</th></tr></thead>
    <tbody>${g.rows.map(([a, w, m]) => `<tr class="xs-row" data-t="${esc(`${a} ${w} ${m} ${g.title}`.toLowerCase())}"><td>${esc(a)}</td><td class="xs-win">${keys(w)}</td><td class="xs-mac">${keys(m)}</td></tr>`).join('')}</tbody></table></div></section>`;
  const n = SHORTCUT_GROUPS.reduce((s, g) => s + g.rows.length, 0);
  return `<div class="xf-bar">
      <input class="input" type="search" id="xs-q" placeholder="Search, for example paste values, filter, F4" aria-label="Search shortcuts">
      <div class="segmented" role="group" aria-label="Platform" id="xs-plat"><button type="button" data-p="both" aria-pressed="true">Both</button><button type="button" data-p="win" aria-pressed="false">Windows</button><button type="button" data-p="mac" aria-pressed="false">Mac</button></div>
    </div>
    <p class="xsmall muted">${n} shortcuts. On a Mac laptop, press Fn with F1 to F12, or set the function keys as standard keys in System Settings, Keyboard.</p>
    <div id="xs-groups">${SHORTCUT_GROUPS.map(table).join('')}
    <section class="section xs-group xs-ribbon"><div class="section-head"><h2 class="section-title">Ribbon key sequences (Windows)</h2></div>
      <p class="small muted" style="margin-bottom:var(--s-2)">Press Alt and let go, then press each letter in turn. Any ribbon command can be reached this way, so these work even without a direct shortcut.</p>
      <div class="table-wrap"><table class="table xs-table"><tbody>${RIBBON_KEYS.map(([a, k]) => `<tr class="xs-row" data-t="${esc(`${a} ${k}`.toLowerCase())}"><td>${esc(a)}</td><td>${keys(k)}</td></tr>`).join('')}</tbody></table></div></section>
    </div>`;
}

function guidesPane() {
  const m = moduleById('excel');
  return m.sections.map((s) => {
    const list = articlesIn('excel', s.id);
    if (!list.length) return '';
    return `<section class="section"><div class="section-head"><h2 class="section-title">${esc(s.title)}</h2></div>
      <div class="card"><div class="list">${list.map((a) => articleItem(a)).join('')}</div></div></section>`;
  }).join('');
}

export function render() {
  const tab = new URLSearchParams(location.hash.split('?')[1] || '').get('tab') || 'functions';
  const cur = TABS.some(([k]) => k === tab) ? tab : 'functions';
  return {
    title: 'Excel reference',
    html: `${pageHead('Excel reference', `All ${excelFunctions().length} worksheet functions with syntax and examples, keyboard shortcuts for Windows and Mac, and the guides from beginner to automation.`)}
      <div class="segmented xr-tabs" role="tablist" aria-label="Excel reference">${TABS.map(([k, l]) => `<button type="button" role="tab" data-tab="${k}" aria-pressed="${k === cur}">${l}</button>`).join('')}</div>
      <div id="xr-body"></div>`,
    mount(root) {
      const body = root.querySelector('#xr-body');
      const show = (t) => {
        root.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === t)));
        body.innerHTML = t === 'shortcuts' ? shortcutsPane() : t === 'guides' ? guidesPane() : functionsPane();
        history.replaceState(null, '', `#/excel?tab=${t}`);
        window.dispatchEvent(new Event('saphal-mark'));
        if (t === 'functions') wireFunctions(body);
        if (t === 'shortcuts') wireShortcuts(body);
      };
      root.querySelector('.xr-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) show(b.dataset.tab); });
      show(cur);
    },
  };
}

function wireFunctions(body) {
  const q = body.querySelector('#xf-q');
  const cat = body.querySelector('#xf-cat');
  const ess = body.querySelector('#xf-ess');
  const count = body.querySelector('#xf-count');
  const rows = [...body.querySelectorAll('.xf-row')];
  const apply = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const c = cat.value;
    let n = 0;
    for (const r of rows) {
      const hit = (!c || r.dataset.c === c) && (!ess.checked || r.dataset.e === '1') && words.every((w) => r.dataset.t.includes(w));
      r.hidden = !hit;
      if (hit) n += 1;
    }
    count.textContent = `${n} function${n === 1 ? '' : 's'} shown`;
  };
  q.addEventListener('input', apply);
  cat.addEventListener('change', apply);
  ess.addEventListener('change', apply);
  apply();
}

function wireShortcuts(body) {
  const q = body.querySelector('#xs-q');
  const wrap = body.querySelector('#xs-groups');
  const apply = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    wrap.querySelectorAll('.xs-group').forEach((g) => {
      let any = false;
      g.querySelectorAll('.xs-row').forEach((r) => { const hit = words.every((w) => r.dataset.t.includes(w)); r.hidden = !hit; any ||= hit; });
      g.hidden = !any;
    });
  };
  q.addEventListener('input', apply);
  body.querySelector('#xs-plat').addEventListener('click', (e) => {
    const b = e.target.closest('[data-p]');
    if (!b) return;
    body.querySelectorAll('#xs-plat [data-p]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    wrap.dataset.p = b.dataset.p;
  });
}
