// Journal entries (#/journal): a library of Nepal practice entries that fill in with your own amounts and
// balance themselves. Search, filter by area, open an entry, change the figures, copy or print.
import { JOURNALS, JOURNAL_CATS } from '../config/journals.js';
import { post } from '../lib/journal.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { npr, parseAmount } from '../tools/_ui.js';
import { formatNumber } from '../lib/format.js';
import { pageHead } from './_parts.js';

const catName = Object.fromEntries(JOURNAL_CATS);
const fmt = (v) => npr(v, Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2);

function table(r) {
  return `<div class="table-wrap"><table class="working je-table"><thead><tr><th>Account</th><th class="num">Debit</th><th class="num">Credit</th></tr></thead><tbody>
    ${r.lines.map((l) => `<tr><td class="${l.side === 'cr' ? 'je-cr' : ''}">${l.side === 'cr' ? 'To ' : ''}${esc(l.account)}</td><td class="num">${l.side === 'dr' ? fmt(l.amount) : ''}</td><td class="num">${l.side === 'cr' ? fmt(l.amount) : ''}</td></tr>`).join('')}
    <tr class="total"><td>Total${r.balanced ? '' : ' (does not balance)'}</td><td class="num">${fmt(r.dr)}</td><td class="num">${fmt(r.cr)}</td></tr></tbody></table></div>`;
}

const asText = (e, r) => [e.title, ...r.lines.map((l) => `${l.side === 'dr' ? 'Dr' : '   Cr'} ${l.account}  ${fmt(l.amount)}`), `Total Dr ${fmt(r.dr)} Cr ${fmt(r.cr)}`, e.note ? `Note: ${e.note}` : '', e.ref ? `Ref: ${e.ref}` : ''].filter(Boolean).join('\n');

function detail(e) {
  const r = post(e, {});
  return `<article class="card card-pad stack je-detail" id="je-detail" data-id="${e.id}">
    <div class="small muted">${esc(catName[e.cat])}${e.verify ? ' <span class="flag flag-verify">Verify</span>' : ''}</div>
    <h2 class="section-title">${esc(e.title)}</h2>
    <p class="small">${esc(e.when)}</p>
    <form class="je-vars" autocomplete="off" onsubmit="return false">${e.vars.map(([id, label, def, suf]) => `<div class="field"><label for="jv-${id}">${esc(label)}${suf ? ` <span class="muted">(${esc(suf)})</span>` : ''}</label><input class="input num" id="jv-${id}" data-v="${id}" inputmode="decimal" value="${esc(Math.abs(def) >= 1000 ? formatNumber(def, 0) : String(def))}"></div>`).join('')}</form>
    <div id="je-out">${table(r)}</div>
    ${e.note ? `<p class="small">${esc(e.note)}</p>` : ''}
    ${e.ref ? `<p class="xsmall muted">${esc(e.ref)}</p>` : ''}
    <div class="btn-row no-print"><button class="btn" type="button" data-a="copy">${icon('Copy')} Copy entry</button><button class="btn" type="button" onclick="print()">${icon('Printer')} Print</button><a class="btn" href="#/journal">All entries</a></div>
  </article>`;
}

export function render({ query }) {
  const open = JOURNALS.find((x) => x.id === query.get('e'));
  const cat = query.get('c') || '';
  return {
    title: open ? open.title : 'Journal entries',
    html: `${pageHead('Journal entries', `${JOURNALS.length} entries for Nepal practice: VAT, TDS, SSF payroll, assets, year end, imports, equity, deferred tax, NFRS, cooperatives and NGOs. Open one, put in your amounts, and it balances itself.`, '<a href="#/tools">Tools</a>')}
      ${open ? detail(open) : ''}
      <div class="lk-filter no-print${open ? ' section' : ''}"><input class="input" type="search" id="je-q" placeholder="Search, for example rent, SSF, import, lease" aria-label="Search entries"></div>
      <div class="chips-row no-print"><a class="chip" href="#/journal" aria-pressed="${!cat}">All</a>${JOURNAL_CATS.map(([k, l]) => `<a class="chip" href="#/journal?c=${k}" aria-pressed="${cat === k}">${esc(l)}</a>`).join('')}</div>
      <div id="je-list" class="no-print">${JOURNAL_CATS.filter(([k]) => !cat || k === cat).map(([k, l]) => `<section class="section"><div class="section-head"><h2 class="section-title">${esc(l)}</h2></div>
        <div class="card"><div class="list">${JOURNALS.filter((x) => x.cat === k).map((x) => `<a class="list-item je-row" href="#/journal?e=${x.id}${cat ? `&c=${cat}` : ''}" data-t="${esc(`${x.title} ${x.when} ${x.lines.map((y) => y[1]).join(' ')} ${x.ref}`.toLowerCase())}"><span class="grow"><span class="t">${esc(x.title)}</span><span class="s">${esc(x.when)}</span></span>${icon('ChevronRight')}</a>`).join('')}</div></div></section>`).join('')}</div>`,
    mount(root) {
      const q = root.querySelector('#je-q');
      const onInput = (ev) => {
        if (ev.target === q) {
          const t = q.value.trim().toLowerCase();
          root.querySelectorAll('#je-list .section').forEach((sec) => {
            let any = false;
            sec.querySelectorAll('.je-row').forEach((r) => { const hit = !t || t.split(/\s+/).every((w) => r.dataset.t.includes(w)); r.hidden = !hit; any ||= hit; });
            sec.hidden = !any;
          });
          return;
        }
        if (!open || !ev.target.dataset.v) return;
        const vals = {};
        root.querySelectorAll('[data-v]').forEach((el) => { if (el.value.trim() !== '') vals[el.dataset.v] = parseAmount(el.value); });
        try { root.querySelector('#je-out').innerHTML = table(post(open, vals)); } catch { /* keep the last good table */ }
      };
      const onClick = async (ev) => {
        if (ev.target.closest('[data-a="copy"]') && open) {
          const vals = {};
          root.querySelectorAll('[data-v]').forEach((el) => { if (el.value.trim() !== '') vals[el.dataset.v] = parseAmount(el.value); });
          if (await copyText(asText(open, post(open, vals)))) toast('Entry copied');
        }
      };
      root.addEventListener('input', onInput); root.addEventListener('click', onClick);
      if (open) root.querySelector('#je-detail')?.scrollIntoView({ block: 'start' });
      return () => { root.removeEventListener('input', onInput); root.removeEventListener('click', onClick); };
    },
  };
}
