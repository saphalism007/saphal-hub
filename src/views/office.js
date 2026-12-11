// Word and PowerPoint references (#/word, #/powerpoint) and their inner pages:
//   /<app>?tab=features | catalog | recipes | shortcuts | automation | guides
//   /<app>/f/<feature id>   one ribbon feature with steps
//   /<app>/x/<field or effect>  a Word field code with a live result, or a PowerPoint effect with a live preview
//   /<app>/m/<recipe id>    a practical recipe
import { appFromPath } from '../config/office-apps.js';
import { moduleById } from '../config/modules.js';
import { articlesIn } from '../lib/content.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { pageHead, articleItem } from './_parts.js';
import { icon } from '../lib/icons.js';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const dec = (s) => { try { return decodeURIComponent(s); } catch { return s; } };
const enc = encodeURIComponent;
const section = (title, body, extra = '') => (body ? `<section class="section"${extra}><div class="section-head"><h2 class="section-title">${title}</h2></div>${body}</section>` : '');
const ul = (items) => (items?.length ? `<ul class="xd-ul">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '');
const ol = (items) => (items?.length ? `<ol class="xd-ol">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : '');
const words = (q) => q.trim().toLowerCase().split(/\s+/).filter(Boolean);

// Keys: "Ctrl+Shift++" ends in the plus key itself, so split on a + only when a key name follows it.
const combo = (seq) => {
  const parts = seq.endsWith('++') ? [...seq.slice(0, -2).split('+'), '+'] : seq.split('+');
  return parts.map((x) => `<kbd>${esc(x.trim())}</kbd>`).join('+<wbr>');
};
const keys = (k) => (k
  ? k.split(/ (or|and) /).map((alt, i) => (i % 2 ? ` <span class="muted">${alt}</span> ` : /^(Type|Arrow)/.test(alt) ? esc(alt) : alt.split(/,\s*/).map(combo).join(', '))).join('')
  : '<span class="muted">None listed</span>');

// Ribbon path as "Insert, Header & Footer, Page Number".
const pathHTML = (p) => `<div class="of-path">${p.map((x, i) => `<span class="of-crumb${i === 0 ? ' tab' : ''}">${esc(x)}</span>`).join('<span class="of-sep" aria-hidden="true">/</span>')}</div>`;

// Word field playground: a box to type a field code, and its result against the sample document.
function fieldPlay(code, title = 'Try it: type or change the field code') {
  return `<div class="of-play" data-play>
    <label class="xg-notes-h" for="of-code">${esc(title)}</label>
    <textarea class="input of-code" id="of-code" rows="2" spellcheck="false" autocapitalize="off" autocomplete="off">${esc(code)}</textarea>
    <div class="of-result"><span class="xsmall muted">Result in the document</span><div class="of-out" aria-live="polite"></div></div>
    <p class="xsmall muted of-sample"></p>
  </div>`;
}
async function wirePlay(root) {
  const box = root.querySelector('[data-play]');
  if (!box) return () => {};
  const { runFields, SAMPLE_NOTE } = await import('../lib/wordfield.js');
  const ta = box.querySelector('textarea'); const out = box.querySelector('.of-out');
  box.querySelector('.of-sample').textContent = `${SAMPLE_NOTE} Type braces { } in place of the field braces Word makes with Ctrl+F9.`;
  const run = () => { const r = runFields(ta.value); out.textContent = r.text || '(nothing shown)'; out.classList.toggle('err', !!r.error); out.classList.toggle('desc', !!r.described); };
  ta.addEventListener('input', run);
  const onTry = (e) => { const b = e.target.closest('[data-try]'); if (!b) return; ta.value = b.dataset.try; run(); ta.focus(); };
  root.addEventListener('click', onTry);
  run();
  return () => root.removeEventListener('click', onTry);
}

// PowerPoint preview: a small slide that plays the effect in the browser.
function fxStage(fx, label) {
  if (!fx) return '';
  const trans = fx.startsWith('t-');
  return `<div class="of-fx">
    <div class="pv-stage${trans ? ' trans' : ''}" data-fx="${esc(fx)}" role="img" aria-label="Preview of ${esc(label)}">
      ${trans ? '<div class="pv-a"><b>Slide 4</b><span>Revenue by year</span></div><div class="pv-b"><b>Slide 5</b><span>Profit grew 18 percent</span></div>' : '<div class="pv-title">Results FY 2082/83</div>'}
      <div class="pv-o"${trans && fx !== 't-morph' ? ' hidden' : ''}>NPR 42 lakh</div>
    </div>
    <button type="button" class="btn btn-sm" data-fx-play>${icon('Play')} Play the preview</button>
    <p class="xsmall muted">Drawn in the browser to show the movement. PowerPoint's own effect looks similar, with more options. Previews are switched off if your device is set to reduce motion.</p>
  </div>`;
}
function wireFx(root) {
  const onPlay = (e) => {
    const b = e.target.closest('[data-fx-play]'); if (!b) return;
    const st = b.parentElement.querySelector('.pv-stage');
    st.classList.remove('run'); void st.offsetWidth; st.classList.add('run');
  };
  root.addEventListener('click', onPlay);
  const first = root.querySelector('.pv-stage');
  if (first) setTimeout(() => first.classList.add('run'), 300);
  return () => root.removeEventListener('click', onPlay);
}

function copyWire(root) {
  const onCopy = async (e) => { const b = e.target.closest('[data-copy]'); if (b && await copyText(b.dataset.copy)) toast('Copied'); };
  root.addEventListener('click', onCopy);
  return () => root.removeEventListener('click', onCopy);
}

const chip = (href, text, code = false) => `<a class="chip xd-chip" href="${href}">${code ? `<code>${esc(text)}</code>` : esc(text)}</a>`;

// ---------- Home with tabs ----------
function featureRow(app, f) {
  return `<a class="list-item of-row" href="#${app.base}/f/${f.id}" data-t="${esc(`${f.name} ${f.tab} ${f.path.join(' ')} ${f.what} ${f.use}`.toLowerCase())}" data-n="${esc(f.name.toLowerCase())}">
    <span class="grow"><span class="t">${esc(f.name)}</span><span class="s">${esc(f.what)}</span><span class="xsmall muted">${esc(f.path.join(', '))}${f.ver ? `. ${f.ver === '365' ? 'Microsoft 365' : `Word ${f.ver} and later`.replace('Word', app.short)}` : ''}</span></span>${icon('ChevronRight', 'i chev')}</a>`;
}
function featuresPane(app, d) {
  const tabs = [...new Set(d.features.map((f) => f.tab))];
  return `<div class="xf-bar"><div class="xf-search"><input class="input" type="search" id="of-q" placeholder="${esc(app.featureSearch)}" aria-label="Search features" autocomplete="off"></div>
      <select class="input" id="of-tab" aria-label="Ribbon tab"><option value="">All ribbon tabs</option>${tabs.map((t) => `<option>${esc(t)}</option>`).join('')}</select></div>
    <p class="xsmall muted" id="of-count" aria-live="polite"></p>
    <div id="of-list">${tabs.map((t) => `<section class="section of-group" data-g="${esc(t)}"><div class="section-head"><h2 class="section-title">${esc(t)} tab</h2></div><div class="card"><div class="list">${d.features.filter((f) => f.tab === t).map((f) => featureRow(app, f)).join('')}</div></div></section>`).join('')}</div>
    <p class="xsmall muted">Paths are for ${esc(app.short)} for Microsoft 365 on Windows. On a Mac the ribbon is the same for most commands; File menu items sit under the app menu or File.</p>`;
}
function catalogRow(app, c) {
  if (app.id === 'word') {
    return `<a class="list-item of-row" href="#${app.base}/x/${enc(c.name)}" data-t="${esc(`${c.name} ${c.cat} ${c.what} ${c.syntax}`.toLowerCase())}" data-n="${esc(c.name.toLowerCase())}" data-e="${c.essential ? 1 : 0}">
      <span class="grow"><span class="t"><code class="xf-name">${esc(c.name)}</code>${c.essential ? '<span class="xf-tags"><span class="xf-tag">Essential</span></span>' : ''}</span><span class="s xf-syn"><code>${esc(c.example)}</code></span><span class="s">${esc(c.what)}</span><span class="xsmall muted">${esc(c.cat)}</span></span>${icon('ChevronRight', 'i chev')}</a>`;
  }
  return `<a class="list-item of-row of-fxrow" href="#${app.base}/x/${c.id}" data-t="${esc(`${c.name} ${c.grp} ${c.what} ${c.when}`.toLowerCase())}" data-n="${esc(c.name.toLowerCase())}">
    <span class="pv-mini" data-fx="${esc(c.fx)}" aria-hidden="true"><i></i></span>
    <span class="grow"><span class="t">${esc(c.name)}</span><span class="s">${esc(c.what)}</span><span class="xsmall muted">${esc(c.grp)}. ${esc(c.when)}</span></span>${icon('ChevronRight', 'i chev')}</a>`;
}
function catalogPane(app, d) {
  const key = app.id === 'word' ? 'cat' : 'grp';
  const groups = [...new Set(d.catalog.map((c) => c[key]))];
  return `<div class="xf-bar"><div class="xf-search"><input class="input" type="search" id="of-q" placeholder="${esc(app.catalogSearch)}" aria-label="Search ${esc(app.catalogTab)}" autocomplete="off"></div>
      <select class="input" id="of-tab" aria-label="Group"><option value="">All groups</option>${groups.map((t) => `<option>${esc(t)}</option>`).join('')}</select>
      ${app.id === 'word' ? '<label class="xf-ess"><input type="checkbox" id="of-ess"> Essentials</label>' : ''}</div>
    ${app.id === 'word' ? `<p class="small">Fields are Word's formulas: page numbers, dates, totals, merge values and cross references that update themselves. Press Ctrl+F9 (Cmd+F9 on a Mac) for a pair of field braces, type the code inside, then F9 to see the result. Alt+F9 switches every field between code and result. Each field below opens with a box where you can type the code and see the result straight away.</p>
      ${section('Format switches that work on most fields', `<div class="table-wrap"><table class="table xd-args"><tbody>${d.general.map(([s, m]) => `<tr><td><code>${esc(s)}</code></td><td>${esc(m)}</td></tr>`).join('')}</tbody></table></div>`)}`
    : '<p class="small">Animations move objects on a slide; transitions move from one slide to the next. Tap any effect for what it does, its options, when it suits a business presentation, and a live preview.</p>'}
    <p class="xsmall muted" id="of-count" aria-live="polite"></p>
    <div id="of-list">${groups.map((g) => `<section class="section of-group" data-g="${esc(g)}"><div class="section-head"><h2 class="section-title">${esc(g)}</h2></div><div class="card"><div class="list">${d.catalog.filter((c) => c[key] === g).map((c) => catalogRow(app, c)).join('')}</div></div></section>`).join('')}</div>`;
}
function recipesPane(app, d) {
  return `<div class="xf-bar"><div class="xf-search"><input class="input" type="search" id="of-q" placeholder="${esc(app.recipeSearch)}" aria-label="Search recipes" autocomplete="off"></div>
    <div class="segmented" role="group" aria-label="Level" id="of-lvl"><button type="button" data-l="" aria-pressed="true">All</button>${LEVELS.map((l) => `<button type="button" data-l="${l}" aria-pressed="false">${l}</button>`).join('')}</div></div>
    <p class="small muted">${d.recipes.length} tasks done start to finish: when to use each, the steps, ${app.id === 'word' ? 'a live field example where one helps' : 'a live preview where motion is involved'}, errors and fixes.</p>
    <p class="xsmall muted" id="of-count" aria-live="polite"></p>
    <div id="of-list">${d.groups.map(([g, title]) => {
      const items = d.recipes.filter((r) => r.g === g);
      return items.length ? `<section class="section of-group" data-g="${g}"><div class="section-head"><h2 class="section-title">${esc(title)}</h2></div><div class="card"><div class="list">${items.map((r) => `<a class="list-item of-row" href="#${app.base}/m/${r.id}" data-l="${r.level}" data-t="${esc(`${r.t} ${r.s} ${r.real.join(' ')} ${(r.uses || []).join(' ')} ${(r.fields || r.effects || []).join(' ')}`.toLowerCase())}" data-n="${esc(r.t.toLowerCase())}">
        <span class="grow"><span class="t">${esc(r.t)}</span><span class="s">${esc(r.s)}</span><span class="xsmall muted">${esc(r.level)}</span></span>${icon('ChevronRight', 'i chev')}</a>`).join('')}</div></div></section>` : '';
    }).join('')}</div>`;
}
function shortcutsPane(app, d) {
  const n = d.shortcuts.reduce((s, g) => s + g.rows.length, 0);
  const table = (g) => `<section class="section xs-group"><div class="section-head"><h2 class="section-title">${esc(g.title)}</h2></div>
    <div class="table-wrap"><table class="table xs-table"><thead><tr><th>Action</th><th class="xs-win">Windows</th><th class="xs-mac">Mac</th></tr></thead>
    <tbody>${g.rows.map(([a, w, m]) => `<tr class="xs-row" data-t="${esc(`${a} ${w} ${m} ${g.title}`.toLowerCase())}"><td>${esc(a)}</td><td class="xs-win">${keys(w)}</td><td class="xs-mac">${keys(m)}</td></tr>`).join('')}</tbody></table></div></section>`;
  return `<div class="xf-bar"><input class="input" type="search" id="xs-q" placeholder="${esc(app.shortcutSearch)}" aria-label="Search shortcuts">
      <div class="segmented" role="group" aria-label="Platform" id="xs-plat"><button type="button" data-p="both" aria-pressed="true">Both</button><button type="button" data-p="win" aria-pressed="false">Windows</button><button type="button" data-p="mac" aria-pressed="false">Mac</button></div></div>
    <p class="xsmall muted">${n} shortcuts from Microsoft's own lists. On a Mac laptop, press Fn with F1 to F12, or set the function keys as standard keys in System Settings, Keyboard.</p>
    <div id="xs-groups">${d.shortcuts.map(table).join('')}
      <section class="section xs-group"><div class="section-head"><h2 class="section-title">Ribbon key sequences (Windows)</h2></div>
      <p class="small muted" style="margin-bottom:var(--s-2)">Press Alt and let go, then press each letter in turn. Every ribbon command can be reached this way.</p>
      <div class="table-wrap"><table class="table xs-table"><tbody>${d.ribbon.map(([a, k]) => `<tr class="xs-row" data-t="${esc(`${a} ${k}`.toLowerCase())}"><td>${esc(a)}</td><td>${keys(k)}</td></tr>`).join('')}</tbody></table></div></section></div>`;
}
function automationPane(app) {
  const list = articlesIn(app.module, 'automation');
  return `<p class="small">Ways to make ${esc(app.short)} do the repeated work, from the simplest to the most technical.</p>
    <div class="xa-steps card"><ol class="xd-ol">${app.automation.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>
    ${list.length ? section('Automation guides', `<div class="card"><div class="list">${list.map((a) => articleItem(a)).join('')}</div></div>`) : ''}`;
}
function guidesPane(app) {
  const m = moduleById(app.module);
  return (m?.sections || []).map((s) => {
    const list = articlesIn(app.module, s.id);
    return list.length ? section(esc(s.title), `<div class="card"><div class="list">${list.map((a) => articleItem(a)).join('')}</div></div>`) : '';
  }).join('') || '<p class="muted">Guides are being written.</p>';
}

function wireList(body) {
  const q = body.querySelector('#of-q'); const tab = body.querySelector('#of-tab'); const ess = body.querySelector('#of-ess');
  const count = body.querySelector('#of-count'); let lvl = '';
  const rows = [...body.querySelectorAll('.of-row')];
  const apply = () => {
    const w = words(q.value); let n = 0;
    body.querySelectorAll('.of-group').forEach((g) => {
      let any = false;
      g.querySelectorAll('.of-row').forEach((r) => {
        const hit = (!tab || !tab.value || g.dataset.g === tab.value) && (!ess?.checked || r.dataset.e === '1') && (!lvl || r.dataset.l === lvl) && w.every((x) => r.dataset.t.includes(x));
        r.hidden = !hit; any ||= hit; if (hit) n += 1;
      });
      g.hidden = !any;
    });
    count.textContent = `${n} of ${rows.length}`;
  };
  q.addEventListener('input', apply);
  tab?.addEventListener('change', apply); ess?.addEventListener('change', apply);
  body.querySelector('#of-lvl')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-l]'); if (!b) return; lvl = b.dataset.l;
    body.querySelectorAll('#of-lvl [data-l]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); apply();
  });
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const f = body.querySelector('.of-row:not([hidden])'); if (f) location.hash = f.getAttribute('href'); } });
  apply();
  return () => {};
}
function wireShortcuts(body) {
  const q = body.querySelector('#xs-q'); const wrap = body.querySelector('#xs-groups');
  q.addEventListener('input', () => {
    const w = words(q.value);
    wrap.querySelectorAll('.xs-group').forEach((g) => { let any = false; g.querySelectorAll('.xs-row').forEach((r) => { const hit = w.every((x) => r.dataset.t.includes(x)); r.hidden = !hit; any ||= hit; }); g.hidden = !any; });
  });
  body.querySelector('#xs-plat').addEventListener('click', (e) => {
    const b = e.target.closest('[data-p]'); if (!b) return;
    body.querySelectorAll('#xs-plat [data-p]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); wrap.dataset.p = b.dataset.p;
  });
  return () => {};
}

async function homePage(app, query) {
  const d = await app.load();
  const TABS = [['features', 'Features'], ['catalog', app.catalogTab], ['recipes', 'Recipes'], ['shortcuts', 'Shortcuts'], ['automation', 'Automation'], ['guides', 'Guides']];
  const want = query?.get('tab') || 'features';
  const cur = TABS.some(([k]) => k === want) ? want : 'features';
  return {
    title: app.title,
    html: `<div class="xr-page">${pageHead(app.title, esc(app.lede({ features: d.features.length, catalog: d.catalog.length, recipes: d.recipes.length })))}
      <div class="xr-tabs-wrap"><div class="segmented xr-tabs" role="tablist" aria-label="${esc(app.title)}">${TABS.map(([k, l]) => `<button type="button" role="tab" data-tab="${k}" aria-pressed="${k === cur}">${esc(l)}</button>`).join('')}</div></div>
      <div id="xr-body"></div></div>`,
    mount(root) {
      const body = root.querySelector('#xr-body');
      let off = () => {};
      const show = (t) => {
        off();
        root.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === t)));
        history.replaceState(null, '', `#${app.base}?tab=${t}`);
        window.dispatchEvent(new Event('saphal-mark'));
        if (t === 'catalog') { body.innerHTML = catalogPane(app, d); off = wireList(body); }
        else if (t === 'recipes') { body.innerHTML = recipesPane(app, d); off = wireList(body); }
        else if (t === 'shortcuts') { body.innerHTML = shortcutsPane(app, d); off = wireShortcuts(body); }
        else if (t === 'automation') { body.innerHTML = automationPane(app); off = () => {}; }
        else if (t === 'guides') { body.innerHTML = guidesPane(app); off = () => {}; }
        else { body.innerHTML = featuresPane(app, d); off = wireList(body); }
      };
      root.querySelector('.xr-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) show(b.dataset.tab); });
      show(cur);
      return () => off();
    },
  };
}

// ---------- Feature page ----------
function featurePage(app, d, id) {
  const all = d.features; const i = all.findIndex((f) => f.id === id);
  if (i < 0) return notFound(app, 'feature');
  const f = all[i]; const prev = all[i - 1]; const next = all[i + 1];
  const recipes = d.recipes.filter((r) => (r.uses || []).includes(f.name));
  const same = all.filter((x) => x.tab === f.tab && x.id !== f.id);
  return {
    title: f.name,
    html: `${pageHead(f.name, esc(f.what), `${esc(app.short)}, ${esc(f.tab)} tab`)}
      ${f.ver ? `<p class="xsmall muted xd-meta">${f.ver === '365' ? 'Microsoft 365 and the web version' : `${esc(app.short)} ${esc(f.ver)} and later`}</p>` : ''}
      ${section('Where to find it', `${pathHTML(f.path)}<p class="xsmall muted">On Windows, press Alt to see the key letters for each tab and button.</p>`)}
      ${section('Steps', ol(f.steps))}
      ${section('In practice', `<p>${esc(f.use)}</p>`)}
      ${f.tip ? `<p class="small xd-note">${esc(f.tip)}</p>` : ''}
      ${recipes.length ? section('Recipes that use it', `<div class="card"><div class="list">${recipes.map((r) => `<a class="list-item" href="#${app.base}/m/${r.id}"><span class="grow"><span class="t">${esc(r.t)}</span><span class="s">${esc(r.s)}</span></span>${icon('ChevronRight', 'i chev')}</a>`).join('')}</div></div>`) : ''}
      ${same.length ? section(`Also on the ${esc(f.tab)} tab`, `<div class="xd-chips">${same.map((x) => chip(`#${app.base}/f/${x.id}`, x.name)).join('')}</div>`) : ''}
      <nav class="xd-pn">${prev ? `<a class="btn" href="#${app.base}/f/${prev.id}">Previous: ${esc(prev.name)}</a>` : '<span></span>'}<a class="btn" href="#${app.base}?tab=features">All features</a>${next ? `<a class="btn" href="#${app.base}/f/${next.id}">Next: ${esc(next.name)}</a>` : '<span></span>'}</nav>`,
  };
}

// ---------- Field page (Word) ----------
function fieldPage(app, d, name) {
  const all = d.catalog; const i = all.findIndex((f) => f.name.toUpperCase() === name.toUpperCase());
  if (i < 0) return notFound(app, 'field');
  const f = all[i]; const prev = all[i - 1]; const next = all[i + 1];
  const sw = d.switches[f.name] || [];
  const recipes = d.recipes.filter((r) => (r.fields || []).includes(f.name));
  const same = all.filter((x) => x.cat === f.cat && x.name !== f.name);
  const tries = [f.example];
  if (/DATE|TIME/.test(f.name)) tries.push(`{ ${f.name} \\@ "dd/MM/yyyy" }`, `{ ${f.name} \\@ "dddd, d MMMM yyyy" }`);
  if (['PAGE', 'NUMPAGES', 'SECTION', 'SEQ'].includes(f.name)) tries.push(`{ ${f.name === 'SEQ' ? 'SEQ Table' : f.name} \\* ROMAN }`, `{ ${f.name === 'SEQ' ? 'SEQ Table' : f.name} \\* Ordinal }`);
  if (f.name === '=') tries.push('{ = ROUND(Fee*1.13,0) \\# "#,##0" }', '{ = Fee-90000 \\# "#,##0.00;(#,##0.00)" }', '{ = Total \\* CardText }');
  if (f.name === 'MERGEFIELD') tries.push('{ MERGEFIELD ClientName \\* Upper }', '{ MERGEFIELD Due \\@ "d MMMM yyyy" }', '{ MERGEFIELD Advance \\b "Advance received: " }');
  if (f.name === 'IF') tries.push('{ IF { MERGEFIELD Fee } > 50000 "Two instalments" "One payment" }', '{ IF { MERGEFIELD City } = "Kath*" "Inside the valley" "Outside the valley" }');
  return {
    title: f.name === '=' ? '= (Formula) field' : `${f.name} field`,
    html: `${pageHead(f.name === '=' ? '= (Formula) field' : `${f.name} field`, esc(f.what), `Word field code, ${esc(f.cat)}`)}
      <p class="xsmall muted xd-meta">${f.essential ? 'Essential: worth knowing first. ' : ''}${f.ver ? `Word ${esc(f.ver)} and later.` : 'Works in every current version of Word.'}</p>
      <div class="xd-syntax"><code>{ ${esc(f.syntax)} }</code><button type="button" class="btn btn-sm" data-copy="${esc(f.syntax)}">Copy</button></div>
      ${sw.length ? `<div class="table-wrap"><table class="table xd-args"><thead><tr><th>Part or switch</th><th>Meaning</th></tr></thead><tbody>${sw.map(([s, m]) => `<tr><td><code>${esc(s)}</code></td><td>${esc(m)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="small muted">This field takes no switches of its own. The general format switches (\\* \\# \\@) still work on its result.</p>'}
      ${section('Live example', `${fieldPlay(f.example)}${tries.length > 1 ? `<div class="xd-chips of-tries"><span class="xsmall muted">Try:</span>${tries.map((t) => `<button type="button" class="chip xd-chip" data-try="${esc(t)}"><code>${esc(t)}</code></button>`).join('')}</div>` : ''}`)}
      ${section('How to insert it', ol(['Press Ctrl+F9 (Cmd+F9 on a Mac) for a pair of field braces. Typed braces do not work.', `Type the code inside, such as ${f.example.replace(/[{}]/g, '').trim()}.`, 'Press F9 to update and see the result. Shift+F9 switches between code and result.', 'Or use Insert, Quick Parts, Field, pick the field, and set options in the dialog.']))}
      ${recipes.length ? section('Recipes that use it', `<div class="card"><div class="list">${recipes.map((r) => `<a class="list-item" href="#${app.base}/m/${r.id}"><span class="grow"><span class="t">${esc(r.t)}</span><span class="s">${esc(r.s)}</span></span>${icon('ChevronRight', 'i chev')}</a>`).join('')}</div></div>`) : ''}
      ${same.length ? section(`Also in ${esc(f.cat)}`, `<div class="xd-chips">${same.map((x) => chip(`#${app.base}/x/${enc(x.name)}`, x.name, true)).join('')}</div>`) : ''}
      <nav class="xd-pn">${prev ? `<a class="btn" href="#${app.base}/x/${enc(prev.name)}">Previous: ${esc(prev.name)}</a>` : '<span></span>'}<a class="btn" href="#${app.base}?tab=catalog">All fields</a>${next ? `<a class="btn" href="#${app.base}/x/${enc(next.name)}">Next: ${esc(next.name)}</a>` : '<span></span>'}</nav>`,
    mount(root) { const offs = [copyWire(root)]; wirePlay(root).then((o) => offs.push(o)); return () => offs.forEach((o) => o()); },
  };
}

// ---------- Effect page (PowerPoint) ----------
function effectPage(app, d, id) {
  const all = d.catalog; const i = all.findIndex((e) => e.id === id);
  if (i < 0) return notFound(app, 'effect');
  const e = all[i]; const prev = all[i - 1]; const next = all[i + 1];
  const recipes = d.recipes.filter((r) => (r.effects || []).includes(e.name));
  const same = all.filter((x) => x.grp === e.grp && x.id !== e.id);
  const where = e.kind === 'Transition' ? ['Transitions', 'Transition to This Slide', e.name.split(',')[0]] : ['Animations', 'Animation', e.name.split(',')[0]];
  return {
    title: e.name,
    html: `${pageHead(e.name, esc(e.what), `PowerPoint ${e.kind === 'Transition' ? 'transition' : 'animation'}, ${esc(e.grp)}`)}
      ${fxStage(e.fx, e.name)}
      ${section('Where to find it', `${pathHTML(where)}${e.kind === 'Transition' ? '<p class="xsmall muted">Select the slide the transition leads into, then pick the effect.</p>' : '<p class="xsmall muted">Select the object first. Use Add Animation to add a second effect without replacing the first.</p>'}`)}
      ${section('Effect options', `<p>${esc(e.options)}</p>`)}
      ${section('When it suits', `<p>${esc(e.when)}</p>`)}
      ${section('Timing', ul(e.kind === 'Transition' ? ['Duration: 0.5 to 1 second for most transitions; Morph about 1 to 1.5 seconds.', 'Advance Slide: On Mouse Click for a speaker, After a number of seconds for a self running show.', 'Apply To All uses the same transition on every slide.'] : ['Start: On Click waits for you; With Previous runs with the last effect; After Previous runs straight after it.', 'Duration: 0.5 seconds feels quick and calm; above 1 second feels slow.', 'Delay: a short delay with After Previous makes items follow one another.']))}
      ${recipes.length ? section('Recipes that use it', `<div class="card"><div class="list">${recipes.map((r) => `<a class="list-item" href="#${app.base}/m/${r.id}"><span class="grow"><span class="t">${esc(r.t)}</span><span class="s">${esc(r.s)}</span></span>${icon('ChevronRight', 'i chev')}</a>`).join('')}</div></div>`) : ''}
      ${same.length ? section(`Also in ${esc(e.grp)}`, `<div class="xd-chips">${same.map((x) => chip(`#${app.base}/x/${x.id}`, x.name)).join('')}</div>`) : ''}
      <nav class="xd-pn">${prev ? `<a class="btn" href="#${app.base}/x/${prev.id}">Previous: ${esc(prev.name)}</a>` : '<span></span>'}<a class="btn" href="#${app.base}?tab=catalog">All effects</a>${next ? `<a class="btn" href="#${app.base}/x/${next.id}">Next: ${esc(next.name)}</a>` : '<span></span>'}</nav>`,
    mount(root) { return wireFx(root); },
  };
}

// ---------- Recipe page ----------
function recipePage(app, d, id) {
  const all = d.recipes; const i = all.findIndex((r) => r.id === id);
  if (i < 0) return notFound(app, 'recipe');
  const r = all[i]; const prev = all[i - 1]; const next = all[i + 1];
  const feats = (r.uses || []).map((n) => d.features.find((f) => f.name === n)).filter(Boolean);
  const items = app.id === 'word' ? (r.fields || []).map((n) => d.catalog.find((f) => f.name === n)).filter(Boolean) : (r.effects || []).map((n) => d.catalog.find((e) => e.name === n)).filter(Boolean);
  const group = d.groups.find(([g]) => g === r.g)?.[1] || '';
  return {
    title: r.t,
    html: `${pageHead(r.t, esc(r.s), `${esc(app.short)} recipe, ${esc(group)}`)}
      <p class="xsmall muted xd-meta">${esc(r.level)}</p>
      ${section('When to use it', `<p>${esc(r.when)}</p>`)}
      ${section('Where it helps in practice', ul(r.real))}
      ${section('Steps', ol(r.steps))}
      ${r.demo ? section('Live field example', `${fieldPlay(r.demo, 'The fields this recipe builds. Change anything to see the result.')}`) : ''}
      ${r.fx ? section('Preview', fxStage(r.fx, r.t)) : ''}
      ${r.code ? section(esc(r.codeLabel || 'Code'), `<div class="xr-formula"><pre class="of-pre"><code>${esc(r.code)}</code></pre><button type="button" class="btn btn-sm" data-copy="${esc(r.code)}">Copy</button></div>`) : ''}
      ${r.errors?.length ? section('Potential errors and fixes', `<div class="table-wrap"><table class="table"><thead><tr><th>What you see</th><th>Why, and the fix</th></tr></thead><tbody>${r.errors.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>`) : ''}
      ${r.tips?.length ? section('Tips', ul(r.tips)) : ''}
      ${feats.length ? section('Features used', `<div class="xd-chips">${feats.map((f) => chip(`#${app.base}/f/${f.id}`, f.name)).join('')}</div>`) : ''}
      ${items.length ? section(app.id === 'word' ? 'Field codes used' : 'Effects used', `<div class="xd-chips">${items.map((x) => (app.id === 'word' ? chip(`#${app.base}/x/${enc(x.name)}`, x.name, true) : chip(`#${app.base}/x/${x.id}`, x.name))).join('')}</div>`) : ''}
      <nav class="xd-pn">${prev ? `<a class="btn" href="#${app.base}/m/${prev.id}">Previous</a>` : '<span></span>'}<a class="btn" href="#${app.base}?tab=recipes">All ${all.length}</a>${next ? `<a class="btn" href="#${app.base}/m/${next.id}">Next</a>` : '<span></span>'}</nav>`,
    mount(root) { const offs = [copyWire(root), wireFx(root)]; wirePlay(root).then((o) => offs.push(o)); return () => offs.forEach((o) => o()); },
  };
}

function notFound(app, what) {
  return { title: app.title, html: `${pageHead(`No such ${what}`, `This ${what} is not in the ${esc(app.short)} reference.`)}<p><a class="btn" href="#${app.base}">${esc(app.title)}</a></p>` };
}

export async function render({ params = {}, query, path = '' } = {}) {
  const app = appFromPath(path);
  const kind = path.split('/')[2];
  if (!kind) return homePage(app, query);
  const d = await app.load();
  const id = dec(params.id || '');
  if (kind === 'f') return featurePage(app, d, id);
  if (kind === 'x') return app.id === 'word' ? fieldPage(app, d, id) : effectPage(app, d, id);
  if (kind === 'm') return recipePage(app, d, id);
  return notFound(app, 'page');
}

