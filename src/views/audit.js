// Audit files (#/audit, #/audit/:id): one file per client and year with the full audit programme from acceptance
// to archive, plus the procedures for the sectors chosen. Each procedure can be assigned to a team member,
// marked done, reviewed or not applicable, and carry a working paper reference and a note. Progress shows
// by person and by area. Files are stored in `audits` and synced like the rest of Work.
import { store } from '../lib/store.js';
import { uid } from '../lib/work.js';
import { AUDIT_PHASES, AUDIT_AREAS, AUDIT_SECTORS, sectorById, auditProcs, auditProgress } from '../config/audit-programme.js';
import { adToBs } from '../lib/nepali-date.js';
import { esc, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const ST = { '': ['Open', 'st-none'], done: ['Done', 'st-done'], rev: ['Reviewed', 'st-filed'], na: ['N/A', 'st-na'] };
const NEXT = { '': 'done', done: 'rev', rev: 'na', na: '' };
const ui = { who: '', show: 'all' };
const curFy = () => { const b = adToBs(new Date()); const y = b.m >= 4 ? b.y : b.y - 1; return `${y}/${String((y + 1) % 100).padStart(2, '0')}`; };
const nameOf = (s, f) => s.clients.find((c) => c.id === f.clientId)?.name || f.name || 'Client';
const bar = (pct) => `<span class="pf-prog" title="${pct}% done"><span style="width:${pct}%"></span></span><span class="xsmall muted">${pct}%</span>`;

function listView(s) {
  const files = [...(s.audits || [])].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  const team = s.settings.team || [];
  return `${pageHead('Audit files', 'Run each audit from acceptance to archive: the full programme by area and sector, work assigned to each team member, and progress you can see at a glance.', '<a href="#/work">Work</a>')}
    ${files.length ? `<ul class="card list">${files.map((f) => { const p = auditProgress(f); return `<li class="list-item"><a class="grow" href="#/audit/${esc(f.id)}"><span class="t">${esc(nameOf(s, f))}</span><span class="xsmall muted"> FY ${esc(f.fy)}${f.sectors?.length ? `. ${esc(f.sectors.map((x) => sectorById[x]?.title).filter(Boolean).join(', '))}` : ''}</span><div class="pf-progrow">${bar(p.pct)}<span class="xsmall muted">${p.done} of ${p.total}</span></div></a></li>`; }).join('')}</ul>` : '<div class="card card-pad"><p class="small">No audit files yet. Start one below; the programme fills in by itself.</p></div>'}
    <form class="card card-pad stack section" id="au-new" autocomplete="off">
      <h2 class="h3">New audit file</h2>
      <div class="row2">
        <div class="field"><label for="au-c">Client</label><select class="input" id="au-c"><option value="">Type a name instead</option>${s.clients.filter((c) => !c.archived).map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="au-n">Or client name</label><input class="input" id="au-n" placeholder="Name if not in your client list"></div>
      </div>
      <div class="row2">
        <div class="field"><label for="au-fy">Fiscal year</label><input class="input" id="au-fy" value="${curFy()}" inputmode="numeric"></div>
        <div class="field"><label for="au-team">Team, separated by commas</label><input class="input" id="au-team" value="${esc(team.join(', '))}" placeholder="For example Me, Sita, Ram"></div>
      </div>
      <fieldset class="field"><legend>Sector procedures to add</legend><div class="au-sectors">${AUDIT_SECTORS.filter((x) => x.procs.length).map((x) => `<label class="chk"><input type="checkbox" name="sec" value="${x.id}"> ${esc(x.title)}</label>`).join('')}</div></fieldset>
      <div class="btn-row"><button class="btn btn-primary" type="submit">${icon('Plus')} Create audit file</button><a class="btn" href="#/a/audit/practice/01-running-an-audit-end-to-end">${icon('BookOpen')} How to run an audit</a></div>
    </form>`;
}

function procRow(p, it, team) {
  const [label, cls] = ST[it.st || ''];
  return `<li class="list-item au-row${it.st === 'done' || it.st === 'rev' ? ' is-done' : ''}${it.st === 'na' ? ' is-na' : ''}" data-p="${p.id}">
    <button type="button" class="pf-st ${cls}" data-a="st" aria-label="Status: ${label}. Tap for next">${label}</button>
    <div class="grow"><div class="t">${esc(p.text)}</div>
      <div class="au-meta"><select class="input input-sm" data-f="by" aria-label="Assigned to"><option value="">Unassigned</option>${team.map((n) => `<option${it.by === n ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>
      <input class="input input-sm au-wp" data-f="wp" value="${esc(it.wp || '')}" placeholder="WP ref" aria-label="Working paper reference">
      <input class="input input-sm grow" data-f="note" value="${esc(it.note || '')}" placeholder="Note or finding" aria-label="Note"></div></div></li>`;
}

function fileView(s, f) {
  const team = f.team?.length ? f.team : (s.settings.team || []);
  const P = auditProgress(f);
  const procs = auditProcs(f.sectors);
  const items = f.items || {};
  const keep = (p) => { const it = items[p.id] || {}; if (ui.who && (it.by || '') !== (ui.who === '-' ? '' : ui.who)) return false; if (ui.show === 'open') return !it.st; if (ui.show === 'review') return it.st === 'done'; return true; };
  const groups = [...AUDIT_AREAS.map((a) => ({ id: a.id, title: a.title, nsa: a.nsa, article: a.article, phase: a.phase })), ...(f.sectors || []).map((x) => ({ id: `s:${x}`, title: `Sector: ${sectorById[x]?.title || x}`, article: sectorById[x]?.article, phase: 'field' }))];
  const phases = AUDIT_PHASES.map(([pid, pl]) => {
    const gs = groups.filter((g) => g.phase === pid).map((g) => { const ps = procs.filter((p) => p.area === g.id); const shown = ps.filter(keep); if (!shown.length) return ''; const d = ps.filter((p) => ['done', 'rev'].includes(items[p.id]?.st)).length;
      return `<section class="au-area"><div class="au-area-h"><h3 class="h4">${esc(g.title)}</h3><span class="xsmall muted">${d} of ${ps.length}${g.nsa ? `. ${esc(g.nsa)}` : ''}</span>
        <span class="grow"></span>${g.article ? `<a class="xsmall" href="#/a/${esc(g.article)}">Guide</a>` : ''}<select class="input input-sm" data-assign="${esc(g.id)}" aria-label="Assign this area"><option value="">Assign area to</option>${team.map((n) => `<option>${esc(n)}</option>`).join('')}</select></div>
        <ul class="card list">${shown.map((p) => procRow(p, items[p.id] || {}, team)).join('')}</ul></section>`; }).join('');
    return gs ? `<h2 class="h3 au-phase">${esc(pl)}</h2>${gs}` : '';
  }).join('');
  const people = Object.entries(P.by).sort((a, b) => a[0].localeCompare(b[0]));
  return `${pageHead(`${nameOf(s, f)}, FY ${f.fy}`, 'Tap a status to move it from Open to Done to Reviewed to Not applicable. Assign areas or single procedures to team members, and write the working paper reference as you go.', '<a href="#/audit">Audit files</a>')}
    <div class="card card-pad"><div class="pf-progrow">${bar(P.pct)}<span class="small">${P.done} of ${P.total} done, ${P.rev} reviewed</span></div>
      <div class="au-people">${people.map(([n, v]) => `<button type="button" class="chip" data-who="${esc(n === 'Unassigned' ? '-' : n)}" aria-pressed="${ui.who === (n === 'Unassigned' ? '-' : n)}">${esc(n)} ${v.done}/${v.total}</button>`).join('')}${ui.who ? '<button type="button" class="chip" data-who="">Everyone</button>' : ''}</div>
      <div class="chips-row">${[['all', 'All'], ['open', 'Open only'], ['review', 'Waiting for review']].map(([k, l]) => `<button type="button" class="chip" data-show="${k}" aria-pressed="${ui.show === k}">${l}</button>`).join('')}</div>
      <div class="row2 section"><div class="field"><label for="au-mat">Overall materiality, NPR</label><input class="input" id="au-mat" data-file="materiality" inputmode="decimal" value="${esc(f.materiality || '')}"></div>
      <div class="field"><label for="au-due">Report due (BS or AD)</label><input class="input" id="au-due" data-file="due" value="${esc(f.due || '')}" placeholder="For example 2083-09-15"></div></div>
    </div>
    <div data-slot="au">${phases || '<p class="small muted section">Nothing matches this filter.</p>'}</div>
    <div class="btn-row section"><button class="btn" type="button" data-a="print">${icon('Printer')} Print programme</button><button class="btn" type="button" data-a="csv">${icon('Download')} Download as CSV</button><button class="btn" type="button" data-a="del">${icon('Trash2')} Delete file</button></div>`;
}

export function render({ params }) {
  const s = store.get();
  const f = params?.id ? (s.audits || []).find((x) => x.id === params.id) : null;
  if (params?.id && !f) return { title: 'Audit file', html: `${pageHead('Audit file not found', 'It may have been deleted on another device.', '<a href="#/audit">Audit files</a>')}` };
  return {
    title: f ? `Audit: ${nameOf(s, f)}` : 'Audit files',
    html: f ? fileView(s, f) : listView(s),
    mount(root) {
      const edit = (fn) => store.update((st) => { const x = st.audits.find((a) => a.id === f.id); fn(x); x.updatedAt = Date.now(); });
      const setItem = (pid, k, v) => edit((x) => { x.items ||= {}; x.items[pid] = { ...(x.items[pid] || {}), [k]: v, at: Date.now() }; });
      const redraw = () => { const n = fileView(store.get(), store.get().audits.find((a) => a.id === f.id)); const t = document.createElement('div'); t.innerHTML = n; root.querySelector('[data-slot="au"]').replaceWith(t.querySelector('[data-slot="au"]')); const c = root.querySelector('.card.card-pad'); c.replaceWith(t.querySelector('.card.card-pad')); };
      const onSubmit = (e) => {
        if (e.target.id !== 'au-new') return;
        e.preventDefault();
        const clientId = root.querySelector('#au-c').value; const name = root.querySelector('#au-n').value.trim();
        if (!clientId && !name) { toast('Choose a client or type a name'); return; }
        const team = root.querySelector('#au-team').value.split(',').map((x) => x.trim()).filter(Boolean);
        const sectors = [...root.querySelectorAll('input[name="sec"]:checked')].map((x) => x.value);
        const id = uid();
        store.update((st) => {
          (st.audits ||= []).push({ id, clientId, name, fy: root.querySelector('#au-fy').value.trim() || curFy(), sectors, team, items: {}, createdAt: Date.now(), updatedAt: Date.now() });
          st.settings.team ||= []; for (const n of team) if (!st.settings.team.includes(n)) st.settings.team.push(n);
        });
        location.hash = `#/audit/${id}`;
      };
      const onClick = (e) => {
        if (!f) return;
        const row = e.target.closest('[data-p]');
        if (e.target.closest('[data-a="st"]') && row) { const pid = row.dataset.p; const cur = store.get().audits.find((a) => a.id === f.id).items?.[pid]?.st || ''; setItem(pid, 'st', NEXT[cur]); redraw(); return; }
        const w = e.target.closest('[data-who]'); if (w) { ui.who = ui.who === w.dataset.who ? '' : w.dataset.who; redraw(); return; }
        const sh = e.target.closest('[data-show]'); if (sh) { ui.show = sh.dataset.show; redraw(); return; }
        const a = e.target.closest('[data-a]')?.dataset.a;
        if (a === 'print') window.print();
        if (a === 'csv') {
          const x = store.get().audits.find((y) => y.id === f.id);
          const rows = [['Area', 'Procedure', 'Status', 'Assigned to', 'WP ref', 'Note'], ...auditProcs(x.sectors).map((p) => { const it = x.items?.[p.id] || {}; const area = p.area.startsWith('s:') ? sectorById[p.area.slice(2)]?.title : AUDIT_AREAS.find((q) => q.id === p.area)?.title; return [area, p.text, ST[it.st || ''][0], it.by || '', it.wp || '', it.note || '']; })];
          const csv = rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
          const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); link.download = `audit-${nameOf(store.get(), x).replace(/\W+/g, '-')}-${x.fy.replace('/', '-')}.csv`; link.click();
        }
        if (a === 'del' && confirm('Delete this audit file? Its ticks and notes go too.')) {
          store.update((st) => { st.audits = st.audits.filter((y) => y.id !== f.id); st.tombstones[f.id] = Date.now(); });
          location.hash = '#/audit';
        }
      };
      const onChange = (e) => {
        if (!f) return;
        const row = e.target.closest('[data-p]');
        if (row && e.target.dataset.f) { setItem(row.dataset.p, e.target.dataset.f, e.target.value.trim()); if (e.target.dataset.f === 'by') redraw(); return; }
        if (e.target.dataset.assign) {
          const who = e.target.value; if (!who) return;
          const gid = e.target.dataset.assign; const x = store.get().audits.find((y) => y.id === f.id);
          const ids = auditProcs(x.sectors).filter((p) => p.area === gid).map((p) => p.id);
          edit((y) => { y.items ||= {}; for (const pid of ids) y.items[pid] = { ...(y.items[pid] || {}), by: who, at: Date.now() }; });
          toast(`Area assigned to ${who}`); redraw(); return;
        }
        if (e.target.dataset.file) edit((y) => { y[e.target.dataset.file] = e.target.value.trim(); });
      };
      root.addEventListener('submit', onSubmit); root.addEventListener('click', onClick); root.addEventListener('change', onChange);
      return () => { root.removeEventListener('submit', onSubmit); root.removeEventListener('click', onClick); root.removeEventListener('change', onChange); };
    },
  };
}
