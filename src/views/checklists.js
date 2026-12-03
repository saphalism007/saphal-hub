// Document checklists (#/checklists, ?l=listId, ?r=recordId): what to collect to open, change or close a
// business in Nepal. Open a list to read it, copy a request message for the client, or print it. Start it
// for a client to tick documents as they arrive; those records live in `doclists` and sync like Work.
import { store } from '../lib/store.js';
import { uid } from '../lib/work.js';
import { DOC_GROUPS, DOC_LISTS, docListById, docProgress, docMessage } from '../config/doc-checklists.js';
import { esc, toast, copyText } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const nameOf = (s, r) => s.clients.find((c) => c.id === r.clientId)?.name || r.name || 'Client';
const bar = (pct) => `<span class="pf-prog" title="${pct}% collected"><span style="width:${pct}%"></span></span><span class="xsmall muted">${pct}%</span>`;

function index(s) {
  const recs = [...(s.doclists || [])].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  return `${pageHead('Document checklists', 'What offices usually ask for when you open, change or close a business in Nepal. Open a list to copy a request for the client or print it, or start it for a client and tick documents as they come in.', '<a href="#/features">All features</a>')}
    ${recs.length ? `<h2 class="h3">In progress for clients</h2><ul class="card list">${recs.map((r) => { const l = docListById[r.list]; const p = docProgress(r); return l ? `<li class="list-item"><a class="grow" href="#/checklists?r=${esc(r.id)}"><span class="t">${esc(nameOf(s, r))}</span><span class="xsmall muted"> ${esc(l.title)}</span><div class="pf-progrow">${bar(p.pct)}<span class="xsmall muted">${p.done} of ${p.total}</span></div></a></li>` : ''; }).join('')}</ul>` : ''}
    <div class="lk-filter section"><input class="input" type="search" id="dl-q" placeholder="Search, for example ward, tax clearance, VAT, close" aria-label="Search checklists"></div>
    ${DOC_GROUPS.map(([g, gl]) => `<section class="dl-group"><h2 class="h3">${esc(gl)}</h2><div class="card list">${DOC_LISTS.filter((x) => x.group === g).map((x) => `<a class="list-item dl-row" href="#/checklists?l=${x.id}" data-t="${esc(`${x.title} ${x.office} ${x.docs.map((d) => d[1]).join(' ')}`.toLowerCase())}"><span class="grow"><span class="t">${esc(x.title)}${x.verify ? ' <span class="flag flag-verify">Verify</span>' : ''}</span><span class="s">${esc(x.office)}. ${x.docs.length} items</span></span>${icon('ChevronRight')}</a>`).join('')}</div></section>`).join('')}
    <p class="xsmall muted section">Lists show what offices usually ask for. Each office can add or drop items and forms change, so confirm the current list with the office before the visit.</p>`;
}

function listView(s, l, rec) {
  const ticks = rec?.ticks || [];
  const p = rec ? docProgress(rec) : null;
  const head = rec ? `${nameOf(s, rec)}: ${l.title}` : l.title;
  return `${pageHead(head, `${esc(l.office)}.${l.verify ? ' Some items here could not be confirmed against an official list; check with the office.' : ''}`, '<a href="#/checklists">Document checklists</a>')}
    ${rec ? `<div class="card card-pad"><div class="pf-progrow" data-slot="prog">${bar(p.pct)}<span class="small">${p.done} of ${p.total} collected</span></div></div>` : ''}
    <ul class="card list section dl-docs">${l.docs.map(([id, t], i) => rec
      ? `<li class="list-item"><label class="chk grow"><input type="checkbox" data-doc="${esc(id)}"${ticks.includes(id) ? ' checked' : ''}> ${esc(t)}</label></li>`
      : `<li class="list-item"><span class="dl-n">${i + 1}</span><span class="grow">${esc(t)}</span></li>`).join('')}</ul>
    ${l.tips?.length ? `<div class="card card-pad section"><h2 class="h4">Before you go</h2><ul class="sd-list">${l.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
    ${rec ? `<div class="field section"><label for="dl-note">Notes</label><textarea class="input" id="dl-note" rows="3" placeholder="For example originals to collect, office visit date">${esc(rec.notes || '')}</textarea></div>` : ''}
    <div class="btn-row section no-print">
      <button class="btn" type="button" data-a="copy">${icon('Copy')} Copy request for client${rec ? ' (items still needed)' : ''}</button>
      <button class="btn" type="button" onclick="print()">${icon('Printer')} Print</button>
      ${l.article ? `<a class="btn" href="#/a/${esc(l.article)}">${icon('BookOpen')} Read the guide</a>` : ''}
      ${rec ? `<button class="btn" type="button" data-a="del">${icon('Trash2')} Remove</button>` : ''}
    </div>
    ${rec ? '' : `<form class="card card-pad stack section no-print" id="dl-new" autocomplete="off">
      <h2 class="h3">Track this for a client</h2>
      <div class="row2">
        <div class="field"><label for="dl-c">Client</label><select class="input" id="dl-c"><option value="">Type a name instead</option>${s.clients.filter((c) => !c.archived).map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="dl-n">Or name</label><input class="input" id="dl-n" placeholder="Client or proposed business name"></div>
      </div>
      <div class="btn-row"><button class="btn btn-primary" type="submit">${icon('Plus')} Start checklist</button></div>
    </form>`}`;
}

export function render({ query }) {
  const s = store.get();
  const rec = (s.doclists || []).find((x) => x.id === query.get('r'));
  const l = rec ? docListById[rec.list] : docListById[query.get('l')];
  return {
    title: l ? l.title : 'Document checklists',
    html: l ? listView(s, l, rec) : index(s),
    mount(root) {
      const edit = (fn) => store.update((st) => { const x = st.doclists.find((a) => a.id === rec.id); fn(x); x.updatedAt = Date.now(); });
      const onInput = (e) => {
        if (e.target.id === 'dl-q') {
          const t = e.target.value.trim().toLowerCase();
          root.querySelectorAll('.dl-row').forEach((r) => { r.hidden = !!t && !t.split(/\s+/).every((w) => r.dataset.t.includes(w)); });
          root.querySelectorAll('.dl-group').forEach((g) => { g.hidden = ![...g.querySelectorAll('.dl-row')].some((r) => !r.hidden); });
        }
      };
      const onChange = (e) => {
        const d = e.target.dataset.doc;
        if (d && rec) {
          edit((x) => { const set = new Set(x.ticks || []); if (e.target.checked) set.add(d); else set.delete(d); x.ticks = [...set]; });
          const p = docProgress(store.get().doclists.find((a) => a.id === rec.id));
          root.querySelector('[data-slot="prog"]').innerHTML = `${bar(p.pct)}<span class="small">${p.done} of ${p.total} collected</span>`;
        }
        if (e.target.id === 'dl-note' && rec) edit((x) => { x.notes = e.target.value; });
      };
      const onSubmit = (e) => {
        if (e.target.id !== 'dl-new') return;
        e.preventDefault();
        const clientId = root.querySelector('#dl-c').value; const name = root.querySelector('#dl-n').value.trim();
        if (!clientId && !name) { toast('Choose a client or type a name'); return; }
        const id = uid();
        store.update((st) => { st.doclists ||= []; st.doclists.push({ id, list: l.id, clientId, name, ticks: [], notes: '', updatedAt: Date.now() }); });
        location.hash = `#/checklists?r=${id}`;
      };
      const onClick = async (e) => {
        const a = e.target.closest('[data-a]')?.dataset.a;
        if (a === 'copy') { const st = store.get(); const r = rec && st.doclists.find((x) => x.id === rec.id); if (await copyText(docMessage(l, r?.ticks || [], r ? nameOf(st, r) : ''))) toast('Request copied'); }
        if (a === 'del' && rec && confirm('Remove this checklist for the client?')) {
          store.update((st) => { st.doclists = st.doclists.filter((x) => x.id !== rec.id); st.tombstones[rec.id] = Date.now(); });
          location.hash = '#/checklists';
        }
      };
      root.addEventListener('input', onInput); root.addEventListener('change', onChange); root.addEventListener('submit', onSubmit); root.addEventListener('click', onClick);
      return () => { root.removeEventListener('input', onInput); root.removeEventListener('change', onChange); root.removeEventListener('submit', onSubmit); root.removeEventListener('click', onClick); };
    },
  };
}
