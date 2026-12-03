// Smart calculator and converter: a desk calculator with history and tax keys, every unit (Nepali land and
// tola included), every currency at NRB rates, and amounts in words. History stays on this device only.
import { evaluate } from '../lib/calc.js';
import { UNIT_GROUPS, groupById, convertUnit, landBreakdown } from '../lib/units.js';
import { amountInWords, toDevanagari, nepaliGroup } from '../lib/words.js';
import { loadForex, FX_SOURCE } from '../lib/forex.js';
import { RATES } from '../config/rates.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';

const HKEY = 'scil.calc';
const VAT = RATES.vat.standard;
const TABS = [['calc', 'Calculator'], ['units', 'Units'], ['fx', 'Currency'], ['words', 'In words']];

// [label, action]. Actions: text to insert, or a command starting with ':'.
const KEYS = [
  ['C', ':clear'], ['Del', ':back'], ['(', '('], [')', ')'],
  ['7', '7'], ['8', '8'], ['9', '9'], ['÷', '÷'],
  ['4', '4'], ['5', '5'], ['6', '6'], ['×', '×'],
  ['1', '1'], ['2', '2'], ['3', '3'], ['-', '-'],
  ['0', '0'], ['.', '.'], ['%', '%'], ['+', '+'],
];
const EXTRA = [
  [`+ VAT ${VAT * 100}%`, ':addvat'], ['Less VAT', ':lessvat'], ['VAT in it', ':vatpart'], ['TDS 1.5%', ':tds1.5'], ['TDS 15%', ':tds15'],
  ['lakh', ' lakh'], ['crore', ' crore'], ['√', 'sqrt('], ['x²', '^2'], ['^', '^'], ['ans', 'ans'], ['=', ':eq'],
];

const fmt = (v) => {
  if (!Number.isFinite(v)) return '';
  const a = Math.abs(v);
  if (a !== 0 && (a >= 1e15 || a < 1e-6)) return v.toExponential(6);
  const d = Math.abs(v - Math.round(v)) < 1e-9 ? 0 : Math.min(6, Math.max(2, 8 - String(Math.round(a)).length));
  return nepaliGroup(+v.toFixed(d), d).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
};

const readHist = () => { try { return JSON.parse(localStorage.getItem(HKEY)) || []; } catch { return []; } };
const writeHist = (h) => { try { localStorage.setItem(HKEY, JSON.stringify(h.slice(0, 40))); } catch { /* blocked */ } };

function calcPane() {
  return `<div class="cx-calc">
    <div class="card card-pad cx-screen">
      <input class="input cx-expr" id="cx-in" autocomplete="off" spellcheck="false" inputmode="decimal" placeholder="12 lakh + 13%" aria-label="Expression" enterkeyhint="done">
      <div class="cx-result num" id="cx-out" aria-live="polite">0</div>
      <div class="xsmall muted" id="cx-words"></div>
    </div>
    <div class="cx-extra">${EXTRA.map(([l, a]) => `<button type="button" class="btn cx-key cx-fn${a === ':eq' ? ' btn-primary' : ''}" data-k="${esc(a)}">${esc(l)}</button>`).join('')}</div>
    <div class="cx-pad">${KEYS.map(([l, a]) => `<button type="button" class="btn cx-key${/^\d|\.$/.test(l) ? ' cx-num' : ''}" data-k="${esc(a)}">${esc(l)}</button>`).join('')}</div>
    <div class="cx-hist-head"><h3 class="calc-h">History</h3><button class="btn" type="button" data-k=":clearhist">Clear</button></div>
    <div class="card"><div class="list" id="cx-hist"></div></div>
    <p class="xsmall muted">Type freely too: 500 + 13% gives 565, 500 x 13% gives 65, 1.5 crore / 12, 25k, sqrt(2), 5!, sin 30 (degrees). Tap a history line to use it again.</p>
  </div>`;
}

function unitsPane() {
  return `<div class="card card-pad stack">
    <div class="field"><label for="ux-g">What to convert</label><select class="input" id="ux-g">${UNIT_GROUPS.map((g) => `<option value="${g.id}">${esc(g.title)}</option>`).join('')}</select></div>
    <div class="cx-row">
      <div class="field"><label for="ux-v">Value</label><input class="input num" id="ux-v" inputmode="decimal" value="1"></div>
      <div class="field"><label for="ux-f">From</label><select class="input" id="ux-f"></select></div>
    </div>
    <button type="button" class="btn" id="ux-swap">${icon('ArrowLeftRight')} Swap</button>
  </div>
  <div id="ux-out" class="section"></div>`;
}

function fxPane() {
  return `<div class="card card-pad stack">
    <div class="small muted" id="fx-st">Fetching NRB rates.</div>
    <div class="cx-row">
      <div class="field"><label for="fx-v">Amount</label><input class="input num" id="fx-v" inputmode="decimal" value="100"></div>
      <div class="field"><label for="fx-f">From</label><select class="input" id="fx-f"></select></div>
      <div class="field"><label for="fx-t">To</label><select class="input" id="fx-t"></select></div>
    </div>
    <div class="field"><label for="fx-s">Rate</label><select class="input" id="fx-s"><option value="mid">Middle of buying and selling</option><option value="buy">Buying</option><option value="sell">Selling</option></select></div>
    <button type="button" class="btn" id="fx-swap">${icon('ArrowLeftRight')} Swap</button>
  </div>
  <div id="fx-out" class="section"></div>
  <p class="xsmall muted">Nepal Rastra Bank reference rates, <a href="${FX_SOURCE}" target="_blank" rel="noopener">nrb.org.np/forex</a>. Cross rates between two foreign currencies go through NPR. The last rates fetched stay on this device for offline use.</p>`;
}

function wordsPane() {
  return `<div class="card card-pad stack">
    <div class="field"><label for="wd-v">Amount (NPR)</label><input class="input num" id="wd-v" inputmode="decimal" value="12,34,567.50"></div>
    <div id="wd-out" class="stack"></div>
  </div>`;
}

export function render() {
  return {
    title: 'Smart calculator',
    html: `<header class="page-head"><div class="eyebrow"><a href="#/tools">Tools</a></div><h1 class="page-title">Smart calculator and converter</h1>
      <p class="page-lede">Calculator with VAT and TDS keys, every unit including ropani, bigha and tola, every currency at today's NRB rate, and amounts in words.</p></header>
      <div class="chips-row cx-tabs" role="tablist">${TABS.map(([id, l], i) => `<button class="chip" type="button" role="tab" data-tab="${id}" aria-pressed="${!i}">${esc(l)}</button>`).join('')}</div>
      <section data-pane="calc">${calcPane()}</section>
      <section data-pane="units" hidden>${unitsPane()}</section>
      <section data-pane="fx" hidden>${fxPane()}</section>
      <section data-pane="words" hidden>${wordsPane()}</section>`,
    mount(root) {
      const $ = (s) => root.querySelector(s);
      // ---- tabs
      let fxLoaded = false;
      const show = (id) => {
        root.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === id)));
        root.querySelectorAll('[data-pane]').forEach((p) => { p.hidden = p.dataset.pane !== id; });
        try { sessionStorage.setItem('scil.cxtab', id); } catch { /* blocked */ }
        // Keep the address and the highlighted sidebar link in step with the tab.
        if (location.hash.startsWith('#/tools/calc')) { history.replaceState(null, '', `#/tools/calc?tab=${id}`); window.dispatchEvent(new Event('saphal-mark')); }
        if (id === 'fx' && !fxLoaded) { fxLoaded = true; loadFx(); }
      };

      // ---- calculator
      const inp = $('#cx-in'); const out = $('#cx-out'); const words = $('#cx-words');
      let hist = readHist(); let ans = hist[0]?.v || 0; let last = null;
      const drawHist = () => {
        $('#cx-hist').innerHTML = hist.length ? hist.map((h, i) => `<button type="button" class="list-item cx-h" data-h="${i}"><span class="grow"><span class="s">${esc(h.e)}</span><span class="t num">= ${esc(fmt(h.v))}</span></span></button>`).join('') : '<div class="empty">Answers appear here.</div>';
      };
      const live = () => {
        const e = inp.value.trim();
        if (!e) { out.textContent = '0'; words.textContent = ''; last = null; return; }
        try { last = evaluate(e, ans); out.textContent = fmt(last); out.classList.remove('muted'); words.textContent = Math.abs(last) < 1e15 && Math.abs(last) >= 1 ? amountInWords(last) : ''; } catch (err) { last = null; out.textContent = err.message; out.classList.add('muted'); words.textContent = ''; }
      };
      const commit = () => {
        live();
        if (last == null) return;
        hist.unshift({ e: inp.value.trim(), v: last }); hist = hist.slice(0, 40); writeHist(hist); drawHist();
        ans = last; inp.value = String(+last.toFixed(10)); live();
      };
      const apply = (fn, label) => { live(); if (last == null) return; inp.value = `${label}(${inp.value})`; const v = fn(last); hist.unshift({ e: `${label} of ${fmt(last)}`, v }); hist = hist.slice(0, 40); writeHist(hist); drawHist(); ans = v; inp.value = String(+v.toFixed(10)); live(); };
      const insert = (t) => {
        const s = inp.selectionStart ?? inp.value.length; const e2 = inp.selectionEnd ?? s;
        inp.value = inp.value.slice(0, s) + t + inp.value.slice(e2);
        const pos = s + t.length; inp.setSelectionRange?.(pos, pos); live();
      };
      const key = (k) => {
        if (!k.startsWith(':')) return insert(k);
        const cmd = k.slice(1);
        if (cmd === 'clear') { inp.value = ''; live(); } else if (cmd === 'back') { inp.value = inp.value.slice(0, -1); live(); } else if (cmd === 'eq') commit();
        else if (cmd === 'clearhist') { hist = []; writeHist(hist); drawHist(); } else if (cmd === 'addvat') apply((v) => v * (1 + VAT), 'Add VAT');
        else if (cmd === 'lessvat') apply((v) => v / (1 + VAT), 'Amount before VAT');
        else if (cmd === 'vatpart') apply((v) => v - v / (1 + VAT), 'VAT included in');
        else if (cmd.startsWith('tds')) { const r = parseFloat(cmd.slice(3)) / 100; apply((v) => v * r, `TDS ${cmd.slice(3)}%`); }
      };
      inp.addEventListener('input', live);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); commit(); } else if (e.key === 'Escape') { inp.value = ''; live(); } });

      // ---- units
      const ug = $('#ux-g'); const uf = $('#ux-f'); const uv = $('#ux-v');
      const fillUnits = (keep) => {
        const g = groupById(ug.value);
        uf.innerHTML = g.units.map(([id, l]) => `<option value="${id}"${id === keep ? ' selected' : ''}>${esc(l)}</option>`).join('');
        if (!keep && g.id === 'area') uf.value = 'ropani';
      };
      const drawUnits = () => {
        const g = groupById(ug.value); const v = parseFloat(uv.value.replace(/,/g, ''));
        if (!Number.isFinite(v)) { $('#ux-out').innerHTML = '<div class="card card-pad muted">Enter a number.</div>'; return; }
        const rows = g.units.filter(([id]) => id !== uf.value).map(([id, l]) => {
          let r; try { r = convertUnit(g.id, v, uf.value, id); } catch { r = NaN; }
          return `<button type="button" class="list-item cx-u" data-copy="${esc(fmt(r))}"><span class="grow"><span class="t">${esc(l)}</span></span><span class="num">${esc(fmt(r))}</span></button>`;
        }).join('');
        let land = '';
        if (g.id === 'area') {
          const b = landBreakdown(convertUnit('area', v, uf.value, 'm2'));
          land = `<div class="card card-pad small"><strong>${b.ropani.join('-')}</strong> ropani-aana-paisa-daam, and <strong>${b.bigha.join('-')}</strong> bigha-kattha-dhur, the way a lalpurja writes it.</div>`;
        }
        $('#ux-out').innerHTML = `${land}<div class="card"><div class="list">${rows}</div></div><p class="xsmall muted">Tap a line to copy it. ${g.id === 'area' ? '1 ropani = 16 aana = 5,476 sq ft; 1 bigha = 20 kattha = 72,900 sq ft (Survey Department relations). ' : ''}${g.id === 'mass' ? 'Tola, pau and dharni are customary market units and can differ slightly by market. ' : ''}${g.id === 'volume' ? 'Mana and pathi vary by region; the figures here are common approximations. ' : ''}</p>`;
      };
      ug.addEventListener('change', () => { fillUnits(); drawUnits(); });
      uf.addEventListener('change', drawUnits); uv.addEventListener('input', drawUnits);

      // ---- currency
      let fx = null;
      const ff = $('#fx-f'); const ft = $('#fx-t'); const fv = $('#fx-v'); const fs = $('#fx-s');
      const perNpr = (iso, side) => {
        if (iso === 'NPR') return 1;
        const r = fx.rates.find((x) => x.iso === iso); if (!r) return NaN;
        const q = side === 'buy' ? r.buy : side === 'sell' ? r.sell : (r.buy + r.sell) / 2;
        return q / r.unit;
      };
      const drawFx = () => {
        if (!fx) return;
        const v = parseFloat(fv.value.replace(/,/g, '')) || 0;
        const a = perNpr(ff.value, fs.value); const b = perNpr(ft.value, fs.value);
        const res = v * a / b;
        const others = ['NPR', ...fx.rates.map((x) => x.iso)].filter((c) => c !== ff.value).map((c) => `<button type="button" class="list-item cx-u" data-copy="${esc(fmt(v * a / perNpr(c, fs.value)))}"><span class="grow"><span class="t">${esc(c)}</span></span><span class="num">${esc(fmt(v * a / perNpr(c, fs.value)))}</span></button>`).join('');
        $('#fx-out').innerHTML = `<div class="headline"><div class="hl-item main"><div class="k">${esc(fmt(v))} ${esc(ff.value)} in ${esc(ft.value)}</div><div class="v num">${esc(fmt(res))}</div></div><div class="hl-item"><div class="k">1 ${esc(ff.value)}</div><div class="v num">${esc(fmt(a / b))} ${esc(ft.value)}</div></div></div>
          <h3 class="calc-h">${esc(fmt(v))} ${esc(ff.value)} in every currency</h3><div class="card"><div class="list">${others}</div></div>`;
      };
      async function loadFx() {
        try {
          fx = await loadForex();
          const list = ['NPR', ...fx.rates.map((x) => x.iso)];
          const name = (c) => (c === 'NPR' ? 'Nepalese Rupee' : fx.rates.find((x) => x.iso === c)?.name || c);
          const opts = (sel) => list.map((c) => `<option value="${c}"${c === sel ? ' selected' : ''}>${c}, ${esc(name(c))}</option>`).join('');
          ff.innerHTML = opts('USD'); ft.innerHTML = opts('NPR');
          $('#fx-st').textContent = `${fx.stale ? 'Offline, last saved rates of ' : 'NRB rates of '}${fx.date}.`;
          drawFx();
        } catch (e) { $('#fx-st').textContent = e.message; fxLoaded = false; }
      }
      [ff, ft, fs].forEach((el) => el.addEventListener('change', drawFx)); fv.addEventListener('input', drawFx);

      // ---- words
      const wv = $('#wd-v');
      const drawWords = () => {
        const v = parseFloat(wv.value.replace(/,/g, ''));
        if (!Number.isFinite(v)) { $('#wd-out').innerHTML = ''; return; }
        const items = [['In words', amountInWords(v)], ['Grouped', `NPR ${nepaliGroup(v)}`], ['Devanagari digits', `रु ${toDevanagari(nepaliGroup(v))}`], ['Plain', String(v)]];
        $('#wd-out').innerHTML = items.map(([k, t]) => `<button type="button" class="list-item cx-u" data-copy="${esc(t)}"><span class="grow"><span class="s">${esc(k)}</span><span class="t">${esc(t)}</span></span>${icon('Copy')}</button>`).join('');
      };
      wv.addEventListener('input', drawWords);

      // ---- clicks
      const onClick = async (e) => {
        const tab = e.target.closest('[data-tab]'); if (tab) return show(tab.dataset.tab);
        const k = e.target.closest('[data-k]'); if (k) { key(k.dataset.k); if (!matchMedia('(pointer: coarse)').matches) inp.focus(); return; }
        const h = e.target.closest('[data-h]'); if (h) { inp.value = hist[+h.dataset.h].e; live(); return; }
        const c = e.target.closest('[data-copy]'); if (c) { if (await copyText(c.dataset.copy)) toast('Copied'); return; }
        if (e.target.closest('#ux-swap')) { const cur = uf.value; const first = root.querySelector('#ux-out [data-copy]'); if (first) { uv.value = first.dataset.copy.replace(/,/g, ''); } const g = groupById(ug.value); const next = g.units.find(([id]) => id !== cur)?.[0]; fillUnits(next); drawUnits(); return; }
        if (e.target.closest('#fx-swap')) { const a = ff.value; ff.value = ft.value; ft.value = a; drawFx(); }
      };
      root.addEventListener('click', onClick);

      fillUnits(); drawUnits(); drawWords(); drawHist(); live();
      let start = 'calc'; try { start = sessionStorage.getItem('scil.cxtab') || 'calc'; } catch { /* blocked */ }
      const asked = new URLSearchParams(location.hash.split('?')[1] || '').get('tab');
      if (TABS.some(([id]) => id === asked)) start = asked;
      show(start);
      return () => root.removeEventListener('click', onClick);
    },
  };
}
