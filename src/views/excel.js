// Excel reference (#/excel): every worksheet function (each opens its own page), advanced mixed formulas,
// Windows and Mac shortcuts, automation and the guides. Tabs: ?tab=functions | mixed | shortcuts | automation | guides.
import { excelFunctions, FUNCTION_CATEGORIES, VERSION_LABEL } from '../config/excel-functions.js';
import { SHORTCUT_GROUPS, RIBBON_KEYS } from '../config/excel-shortcuts.js';
import { moduleById } from '../config/modules.js';
import { articlesIn } from '../lib/content.js';
import { esc } from '../lib/dom.js';
import { pageHead, articleItem } from './_parts.js';
import { icon } from '../lib/icons.js';

const TABS = [['functions', 'Functions'], ['mixed', 'Advanced formulas'], ['shortcuts', 'Shortcuts'], ['automation', 'Automation'], ['guides', 'Guides']];
const VER_ORDER = ['', '2010', '2013', '2016', '2019', '2021', '2024', '365'];
// Everyday words that point to a function, so a search for "emi" or "duplicate" finds the right one.
const KEYWORDS = {
  PMT: 'emi instalment installment loan repayment monthly payment', IPMT: 'interest part emi loan schedule', PPMT: 'principal part emi loan schedule',
  CUMIPMT: 'interest for the year loan', NPV: 'present value project appraisal discount', IRR: 'return project yield', XIRR: 'return portfolio sip share investment irregular',
  XNPV: 'present value dates', RATE: 'interest rate flat rate hire purchase', NPER: 'months to repay time', FV: 'maturity deposit savings future', PV: 'present value lump sum',
  SLN: 'depreciation straight line', DB: 'depreciation declining reducing balance wdv', DDB: 'depreciation double declining', EFFECT: 'effective rate compounding',
  COUNTIF: 'duplicate count repeated how many', COUNTIFS: 'count conditions how many', UNIQUE: 'distinct remove duplicates list', SUMIFS: 'conditional sum total by party ledger month',
  SUMIF: 'conditional sum total', SUMPRODUCT: 'weighted multiply and add stock value', XLOOKUP: 'lookup find search vlookup replacement match', VLOOKUP: 'lookup find search',
  INDEX: 'lookup position', MATCH: 'lookup position find', FILTER: 'filter extract rows report criteria', SORT: 'sort order', SORTBY: 'sort order by', TAKE: 'top first last n',
  DATEDIF: 'age service period years months difference', NETWORKDAYS: 'working days business days', 'NETWORKDAYS.INTL': 'working days saturday weekend holidays',
  WORKDAY: 'due date working days', 'WORKDAY.INTL': 'due date working days saturday', EDATE: 'due date add months credit period maturity', EOMONTH: 'month end last day month start',
  TODAY: 'current date now ageing', WEEKDAY: 'day of week saturday', TEXTSPLIT: 'split text columns', TEXTBEFORE: 'split first name', TEXTAFTER: 'split last name',
  TEXTJOIN: 'join combine concatenate merge text', CONCAT: 'join combine', TRIM: 'clean spaces', CLEAN: 'clean non printing', PROPER: 'case capital names', SUBSTITUTE: 'replace remove commas',
  LEFT: 'extract first characters split', MID: 'extract middle characters', RIGHT: 'extract last characters', LEN: 'length count characters pan check', SEARCH: 'contains find text word',
  ROUND: 'round off paisa vat', ROUNDUP: 'round up ceiling', RANDARRAY: 'random sample audit', RAND: 'random sample', RANDBETWEEN: 'random sample number',
  'RANK.EQ': 'rank position league', LARGE: 'top highest kth', SMALL: 'lowest bottom kth', IFERROR: 'error hide blank div', IFNA: 'error not found lookup', ISBLANK: 'blank empty missing',
  SUBTOTAL: 'filtered total visible', AGGREGATE: 'ignore errors filtered total', SCAN: 'running balance cumulative', SEQUENCE: 'serial numbers list 1 to n', GROUPBY: 'pivot summary group total',
  PIVOTBY: 'pivot summary cross tab', LET: 'name variables long formula', LAMBDA: 'custom function', IFS: 'slab band grade multiple if', IF: 'condition if then else nested',
  AND: 'both conditions', OR: 'either condition', SWITCH: 'codes to names', CHOOSE: 'scenario pick', VSTACK: 'combine stack sheets append', HSTACK: 'side by side combine',
  MAXIFS: 'largest with condition', MINIFS: 'smallest earliest with condition', AVERAGEIFS: 'average with condition', GETPIVOTDATA: 'pivot value dashboard', CUBEVALUE: 'data model dashboard power pivot',
};
let SORTED;
// A to Z by name, so the letter rail jumps to the right place. Method names such as .Field go last.
const sortedFunctions = () => (SORTED ||= excelFunctions().slice().sort((a, b) => (a.name.startsWith('.') - b.name.startsWith('.')) || a.name.localeCompare(b.name)));
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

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
  return `<a class="list-item xf-row" href="#/excel/f/${encodeURIComponent(f.name)}" data-n="${esc(f.name)}" data-c="${esc(f.cat)}" data-e="${f.essential ? 1 : 0}" data-v="${VER_ORDER.indexOf(f.ver)}">
    <span class="grow">
      <span class="t"><code class="xf-name">${esc(f.name)}</code><span class="xf-tags">${f.essential ? '<span class="xf-tag">Essential</span>' : ''}<span class="xf-tag xf-live" hidden>Live example</span></span></span>
      <span class="s xf-syn"><code>${esc(call)}</code></span>
      <span class="s">${esc(f.desc)}</span>
      <span class="xsmall muted">${esc(f.cat)}</span>
    </span>
  </a>`;
}

function functionsPane() {
  const all = sortedFunctions();
  const cats = FUNCTION_CATEGORIES();
  const letters = [...new Set(all.map((f) => f.name.replace(/^\./, '')[0]))].sort();
  return `<div class="xf-bar">
      <div class="xf-search"><input class="input" type="search" id="xf-q" placeholder="Search: emi, age, duplicate, vat" aria-label="Search functions by name, task or word" autocomplete="off" spellcheck="false"></div>
    </div>
    <div class="xf-filters">
      <select class="input" id="xf-cat" aria-label="Category"><option value="">All categories</option>${cats.map((c) => `<option>${esc(c)}</option>`).join('')}</select>
      <select class="input" id="xf-ver" aria-label="Works in"><option value="7">Any version</option><option value="0">Works in 2007</option><option value="1">Works in 2010</option><option value="2">Works in 2013</option><option value="3">Works in 2016</option><option value="4">Works in 2019</option><option value="5">Works in 2021</option><option value="6">Works in 2024</option></select>
      <label class="xf-ess"><input type="checkbox" id="xf-ess"> Essentials</label>
      <label class="xf-ess"><input type="checkbox" id="xf-live"> Live examples</label>
    </div>
    <p class="xsmall muted" id="xf-count" aria-live="polite"></p>
    <div class="xf-wrap">
      <div class="card"><div class="list" id="xf-list">${all.map(fnRow).join('')}</div></div>
      <nav class="xf-rail" id="xf-rail" aria-label="Jump to letter">${letters.map((l) => `<button type="button" data-l="${l}">${l}</button>`).join('')}</nav>
    </div>
    <p class="xsmall muted" style="margin-top:var(--s-2)">Tap any function to open its page: syntax, each argument explained, and for the most used ones a working Excel sheet you can change. Names, categories and versions follow Microsoft's function list.</p>`;
}

function mixedPane(MIXED, MIXED_GROUPS) {
  return `<div class="xf-bar"><div class="xf-search"><input class="input" type="search" id="xm-q" placeholder="Search: nested IF, TDS, duplicate" aria-label="Search advanced formulas" autocomplete="off"></div>
    <div class="segmented" role="group" aria-label="Level" id="xm-lvl"><button type="button" data-l="" aria-pressed="true">All</button>${LEVELS.map((l) => `<button type="button" data-l="${l}" aria-pressed="false">${l}</button>`).join('')}</div></div>
    <p class="small muted">${MIXED.length} formulas that combine several functions. Each opens with the case, when to use it, the brackets laid out one by one, a live sheet, errors and other ways to write it.</p>
    <div id="xm-list">${MIXED_GROUPS.map(([g, title]) => {
      const items = MIXED.filter((m) => m.g === g);
      return `<section class="section xm-group"><div class="section-head"><h2 class="section-title">${esc(title)}</h2></div><div class="card"><div class="list">${items.map((m) => `<a class="list-item xm-row" href="#/excel/m/${m.id}" data-l="${m.level}" data-t="${esc(`${m.t} ${m.s} ${m.fns.join(' ')} ${m.formula} ${m.real.join(' ')}`.toLowerCase())}">
        <span class="grow"><span class="t">${esc(m.t)}</span><span class="s xm-f"><code>${esc(m.formula)}</code></span><span class="xsmall muted">${esc(m.level)}. ${m.fns.join(', ')}</span></span>${icon('ChevronRight', 'i chev')}</a>`).join('')}</div></div></section>`;
    }).join('')}</div>`;
}

function automationPane() {
  const list = articlesIn('excel', 'automation');
  return `<p class="small">Step by step guides to make workbooks refresh, calculate and report by themselves: from one click refresh to a dashboard that is rebuilt and emailed on a schedule.</p>
    <div class="xa-steps card"><ol class="xd-ol">
      <li>Get the data in once: Power Query connects to the export folder and cleans it the same way every month.</li>
      <li>Model it: load to the Data Model, relate the tables, write measures.</li>
      <li>Show it: pivots, charts and slicers on one sheet, KPIs pulled with GETPIVOTDATA or CUBEVALUE.</li>
      <li>Refresh it: refresh on open, a Refresh All button, or a scheduled Office Script.</li>
      <li>Send it: export to PDF and draft the email by macro or Power Automate.</li>
    </ol></div>
    <section class="section"><div class="section-head"><h2 class="section-title">Automation guides</h2></div><div class="card"><div class="list">${list.map((a) => articleItem(a)).join('')}</div></div></section>`;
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

export function render({ query } = {}) {
  const tab = query?.get('tab') || 'functions';
  const cur = TABS.some(([k]) => k === tab) ? tab : 'functions';
  return {
    title: 'Excel reference',
    html: `<div class="xr-page">${pageHead('Excel reference', `All ${excelFunctions().length} worksheet functions, advanced formulas with live examples, shortcuts for Windows and Mac, automation and guides.`)}
      <div class="xr-tabs-wrap"><div class="segmented xr-tabs" role="tablist" aria-label="Excel reference">${TABS.map(([k, l]) => `<button type="button" role="tab" data-tab="${k}" aria-pressed="${k === cur}">${l}</button>`).join('')}</div></div>
      <div id="xr-body"></div>
      <button type="button" class="xr-top" id="xr-top" hidden aria-label="Back to top">${icon('ChevronUp')}</button></div>`,
    mount(root) {
      const body = root.querySelector('#xr-body');
      let off = () => {};
      const show = async (t) => {
        off();
        root.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === t)));
        history.replaceState(null, '', `#/excel?tab=${t}`);
        window.dispatchEvent(new Event('saphal-mark'));
        if (t === 'mixed') {
          const { MIXED, MIXED_GROUPS } = await import('../config/excel-mixed.js');
          body.innerHTML = mixedPane(MIXED, MIXED_GROUPS); off = wireMixed(body);
        } else if (t === 'shortcuts') { body.innerHTML = shortcutsPane(); off = wireShortcuts(body); }
        else if (t === 'automation') { body.innerHTML = automationPane(); off = () => {}; }
        else if (t === 'guides') { body.innerHTML = guidesPane(); off = () => {}; }
        else { body.innerHTML = functionsPane(); off = wireFunctions(body); }
      };
      const onTab = (e) => { const b = e.target.closest('[data-tab]'); if (b) show(b.dataset.tab); };
      root.querySelector('.xr-tabs').addEventListener('click', onTab);
      const top = root.querySelector('#xr-top');
      let ticking = false;
      const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { top.hidden = window.scrollY < 600; ticking = false; }); };
      top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
      window.addEventListener('scroll', onScroll, { passive: true });
      show(cur);
      return () => { off(); window.removeEventListener('scroll', onScroll); };
    },
  };
}

// Search score: exact name, then name start, then name contains, then keywords, then description.
function scorer(words) {
  return (f, hay, kw) => {
    let total = 0;
    const n = f.name.toLowerCase();
    for (const w of words) {
      let s = 0;
      if (n === w) s = 100; else if (n.startsWith(w)) s = 60; else if (kw.startsWith(`${w} `) || kw === w) s = 50; else if (n.includes(w)) s = 40;
      else if (kw.includes(w)) s = 30; else if (hay.includes(w)) s = 10;
      if (!s) return 0;
      total += s;
    }
    return total + (f.essential ? 5 : 0);
  };
}

function wireFunctions(body) {
  const all = sortedFunctions();
  const q = body.querySelector('#xf-q');
  const cat = body.querySelector('#xf-cat');
  const ver = body.querySelector('#xf-ver');
  const ess = body.querySelector('#xf-ess');
  const live = body.querySelector('#xf-live');
  const count = body.querySelector('#xf-count');
  const listEl = body.querySelector('#xf-list');
  const rows = [...listEl.children];
  const hay = all.map((f) => `${f.cat} ${f.desc} ${f.example} ${f.args}`.toLowerCase());
  const kws = all.map((f) => (KEYWORDS[f.name] || '').toLowerCase());
  let hasEx = new Set();
  import('../config/excel-examples.js').then(({ EXAMPLES }) => {
    hasEx = new Set(Object.keys(EXAMPLES));
    rows.forEach((r) => { if (hasEx.has(r.dataset.n)) r.querySelector('.xf-live').hidden = false; });
    if (live.checked) apply();
  });
  let raf = 0; let lastOrder = 'base';
  function apply() {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const c = cat.value; const v = Number(ver.value);
    const score = scorer(words);
    const shown = [];
    all.forEach((f, i) => {
      const r = rows[i];
      let ok = (!c || f.cat === c) && Number(r.dataset.v) <= v && (!ess.checked || f.essential) && (!live.checked || hasEx.has(f.name));
      let s = 1;
      if (ok && words.length) { s = score(f, hay[i], kws[i]); ok = s > 0; }
      r.hidden = !ok;
      if (ok) shown.push([s, i]);
    });
    const order = words.length ? shown.sort((a, b) => b[0] - a[0] || a[1] - b[1]).map((x) => x[1]).join() : 'base';
    if (order !== lastOrder) {
      const frag = document.createDocumentFragment();
      const seq = order === 'base' ? rows : [...shown.map(([, i]) => rows[i]), ...rows.filter((r) => r.hidden)];
      seq.forEach((r) => frag.appendChild(r));
      listEl.appendChild(frag);
      lastOrder = order;
    }
    count.textContent = `${shown.length} of ${all.length} function${shown.length === 1 ? '' : 's'}${words.length ? ', best match first' : ''}`;
  }
  const later = () => { clearTimeout(raf); raf = setTimeout(apply, 40); };
  q.addEventListener('input', later);
  [cat, ver, ess, live].forEach((el) => el.addEventListener('change', apply));
  const onKey = (e) => { if (e.key === 'Enter') { const first = listEl.querySelector('.xf-row:not([hidden])'); if (first) location.hash = first.getAttribute('href'); } };
  q.addEventListener('keydown', onKey);

  // A to Z rail: tap or drag down the letters to jump.
  const rail = body.querySelector('#xf-rail');
  const jump = (l) => {
    const r = [...listEl.children].find((x) => !x.hidden && x.dataset.n.replace(/^\./, '').startsWith(l));
    if (!r) return;
    const bar = body.querySelector('.xf-bar').getBoundingClientRect().bottom;
    const y = r.getBoundingClientRect().top + window.scrollY - bar - 8;
    window.scrollTo({ top: y, behavior: 'instant' });
    // Rows off screen are laid out at an estimated height until drawn; settle on the exact spot.
    let n = 0;
    const settle = () => { const d = r.getBoundingClientRect().top - bar - 8; if (Math.abs(d) > 2 && n < 4) { n += 1; window.scrollBy({ top: d, behavior: 'instant' }); setTimeout(settle, 30); } };
    setTimeout(settle, 30);
  };
  const atPoint = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); const b = el?.closest?.('[data-l]'); if (b && rail.contains(b)) { rail.querySelectorAll('.on').forEach((x) => x.classList.remove('on')); b.classList.add('on'); jump(b.dataset.l); } };
  const down = (e) => {
    try { rail.setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ }
    atPoint(e); e.preventDefault();
  };
  const move = (e) => { if (e.buttons || e.pointerType === 'touch') atPoint(e); };
  const up = () => setTimeout(() => rail.querySelectorAll('.on').forEach((x) => x.classList.remove('on')), 400);
  const fit = () => { rail.style.top = `${Math.round(body.querySelector('.xf-bar').getBoundingClientRect().height + (document.getElementById('topbar')?.getBoundingClientRect().height || 56) + 4)}px`; };
  fit();
  const ro = new ResizeObserver(fit); ro.observe(body.querySelector('.xf-bar'));
  rail.addEventListener('pointerdown', down);
  rail.addEventListener('pointermove', move);
  rail.addEventListener('pointerup', up);
  apply();
  return () => { clearTimeout(raf); ro.disconnect(); };
}

function wireMixed(body) {
  const q = body.querySelector('#xm-q');
  let lvl = '';
  const apply = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    body.querySelectorAll('.xm-group').forEach((g) => {
      let any = false;
      g.querySelectorAll('.xm-row').forEach((r) => { const hit = (!lvl || r.dataset.l === lvl) && words.every((w) => r.dataset.t.includes(w)); r.hidden = !hit; any ||= hit; });
      g.hidden = !any;
    });
  };
  q.addEventListener('input', apply);
  body.querySelector('#xm-lvl').addEventListener('click', (e) => {
    const b = e.target.closest('[data-l]'); if (!b) return;
    lvl = b.dataset.l;
    body.querySelectorAll('#xm-lvl [data-l]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    apply();
  });
  return () => {};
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
  return () => {};
}
