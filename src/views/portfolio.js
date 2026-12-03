// Client portfolio (#/portfolio): every client in one organised view for a fiscal year, with fee, billing,
// collections, hours, open and overdue work and the next deadline; and the engagement tracker, a board of
// services by client where each cell moves through Not started, Documents awaited, In progress, For review,
// Done, Filed. Statuses are stored per fiscal year and synced.
import { store } from '../lib/store.js';
import { portfolio, SERVICES, ENG_STATUS, engId, nextStatus, fyText } from '../lib/portfolio.js';
import { CLIENT_TYPES } from '../config/compliance.js';
import { adToBs, formatBs } from '../lib/nepali-date.js';
import { esc, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { npr } from '../tools/_ui.js';
import { pageHead } from './_parts.js';

const SORTS = [['name', 'A to Z'], ['overdue', 'Overdue first'], ['due', 'Next deadline'], ['outstanding', 'Outstanding'], ['fee', 'Fee']];
const ST_LABEL = Object.fromEntries(ENG_STATUS);
const ST_SHORT = { '': 'Not started', docs: 'Docs awaited', doing: 'In progress', review: 'Review', done: 'Done', filed: 'Filed', na: 'N/A' };
const ui = { sort: 'name', group: '' };

function sorted(rows) {
  const by = {
    name: (a, b) => a.c.name.localeCompare(b.c.name),
    overdue: (a, b) => b.overdue - a.overdue || a.c.name.localeCompare(b.c.name),
    due: (a, b) => (a.next?.dueAd || Infinity) - (b.next?.dueAd || Infinity),
    outstanding: (a, b) => b.outstanding - a.outstanding,
    fee: (a, b) => b.fee - a.fee,
  };
  return [...rows].sort(by[ui.sort] || by.name);
}

function overview(s, P, fy) {
  const groups = [...new Set(s.clients.filter((c) => !c.archived).map((c) => c.group).filter(Boolean))].sort();
  const rows = sorted(P.rows.filter((r) => !ui.group || (r.c.group || '') === ui.group));
  const T = P.totals;
  const typeLabel = (c) => CLIENT_TYPES.find(([v]) => v === c.type)?.[1] || '';
  const card = (r) => {
    const pct = r.progress == null ? null : Math.round(r.progress * 100);
    const stats = [
      r.fee && ['Fee', npr(r.fee)], ['Billed', npr(r.billed)], ['Received', npr(r.received)],
      r.outstanding && ['Outstanding', npr(r.outstanding)], r.hours && ['Hours', r.hours.toFixed(1)],
      ['Open tasks', String(r.open)],
    ].filter(Boolean);
    return `<li class="pf-card${r.overdue ? ' is-late' : ''}"><a href="#/work/client/${esc(r.c.id)}" class="pf-link">
      <div class="pf-top"><span class="t">${r.overdue ? '<span class="flag flag-high">Overdue</span> ' : ''}${esc(r.c.name)}</span><span class="s">${esc([r.c.group, typeLabel(r.c), r.c.pan && `PAN ${r.c.pan}`].filter(Boolean).join('. '))}</span></div>
      <dl class="pf-stats">${stats.map(([k, v]) => `<div><dt>${k}</dt><dd class="num">${v}</dd></div>`).join('')}</dl>
      <div class="pf-foot"><span class="small">${r.next ? `Next: ${esc(r.next.title)}, ${esc(formatBs(adToBs(r.next.dueAd)))}` : '<span class="muted">No deadline ticked for this client</span>'}</span>
        ${pct == null ? '' : `<span class="pf-prog" title="${pct}% of this year's engagements done"><span style="width:${pct}%"></span></span><span class="xsmall muted">${pct}%</span>`}</div></a></li>`;
  };
  return `${`<div class="headline section">
      <div class="hl-item main"><div class="k">Clients</div><div class="v num">${T.clients}</div></div>
      <div class="hl-item"><div class="k">Billed FY ${fyText(fy)}</div><div class="v num">${npr(T.billed)}</div></div>
      <div class="hl-item"><div class="k">Received</div><div class="v num">${npr(T.received)}</div></div>
      <div class="hl-item"><div class="k">Outstanding, all years</div><div class="v num">${npr(T.outstanding)}</div></div>
      <div class="hl-item"><div class="k">Hours</div><div class="v num">${T.hours.toFixed(1)}</div></div>
      <div class="hl-item"><div class="k">Billed per hour</div><div class="v num">${T.perHour ? npr(T.perHour) : 'n/a'}</div></div>
      <div class="hl-item"><div class="k">Agreed fees</div><div class="v num">${npr(T.fee)}</div></div>
      <div class="hl-item"><div class="k">Overdue items</div><div class="v num">${T.overdue}</div></div></div>`}
    <div class="dl-filters section">
      <div class="segmented" role="group" aria-label="Sort clients">${SORTS.map(([k, l]) => `<button type="button" data-sort="${k}" aria-pressed="${ui.sort === k}">${l}</button>`).join('')}</div>
      ${groups.length ? `<select class="input" data-pf-group aria-label="Group"><option value="">All groups</option>${groups.map((g) => `<option${g === ui.group ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select>` : ''}
    </div>
    ${rows.length ? `<ul class="pf-list">${rows.map(card).join('')}</ul>` : `<div class="card card-pad"><p class="small muted">No clients yet. Add clients in <a href="#/work?v=clients">Work, Clients</a>; their bills, time, tasks and deadlines then gather here.</p></div>`}
    <div class="btn-row section"><button class="btn" type="button" data-a="csv">${icon('Download')} Download as CSV</button><a class="btn" href="#/work?v=clients">${icon('UserPlus')} Add or edit clients</a></div>`;
}

function tracker(s, P, fy) {
  const rows = [...P.rows].sort((a, b) => a.c.name.localeCompare(b.c.name));
  const label = fyText(fy);
  const counts = SERVICES.map((_, i) => { const v = rows.map((r) => r.engs[i]).filter((x) => x && x !== 'na'); return `${v.filter((x) => x === 'done' || x === 'filed').length}/${v.length}`; });
  return `<p class="small muted">Tap a cell to move it to the next stage; after Not applicable it starts again. On a Mac, right click moves it back. Use Not applicable for services you do not do for that client.</p>
    <div class="pf-legend">${ENG_STATUS.map(([k, l]) => `<span class="pf-st st-${k || 'none'}">${esc(l)}</span>`).join('')}</div>
    ${rows.length ? `<div class="table-wrap card pf-board"><table class="working"><thead><tr><th>Client</th>${SERVICES.map(([, l], i) => `<th class="pf-th">${esc(l)}<div class="xsmall muted">${counts[i]}</div></th>`).join('')}</tr></thead><tbody>
      ${rows.map((r) => `<tr><th scope="row"><a href="#/work/client/${esc(r.c.id)}">${esc(r.c.name)}</a></th>${SERVICES.map(([k], i) => `<td><button type="button" class="pf-st st-${r.engs[i] || 'none'}" data-eng="${esc(engId(r.c.id, label, k))}" data-cid="${esc(r.c.id)}" data-svc="${k}" aria-label="${esc(`${r.c.name}, ${SERVICES[i][1]}: ${ST_LABEL[r.engs[i]]}`)}">${ST_SHORT[r.engs[i] || '']}</button></td>`).join('')}</tr>`).join('')}
    </tbody></table></div>` : '<div class="card card-pad"><p class="small muted">Add clients in Work to track their engagements here.</p></div>'}`;
}

export function render({ query }) {
  const s = store.get();
  const cur = (() => { const b = adToBs(new Date()); return b.m >= 4 ? b.y : b.y - 1; })();
  const fy = +query.get('fy') || cur;
  const v = query.get('v') === 'tracker' ? 'tracker' : 'overview';
  const P = portfolio(s, fy);
  const link = (o) => `#/portfolio?${new URLSearchParams({ v, fy, ...o })}`;
  return {
    title: 'Client portfolio',
    html: `${pageHead('Client portfolio', 'All your clients in one place for the fiscal year: fees, billing, collections, hours, open work and the next deadline, and a tracker for every engagement.', '<a href="#/work">Work</a>')}
      <div class="chips-row"><a class="chip" href="${link({ v: 'overview' })}" aria-pressed="${v === 'overview'}">Overview</a><a class="chip" href="${link({ v: 'tracker' })}" aria-pressed="${v === 'tracker'}">Engagement tracker</a>
        <span class="pf-fy"><a class="icon-btn" href="${link({ fy: fy - 1 })}" aria-label="Previous fiscal year">${icon('ChevronLeft')}</a><span class="small">FY ${fyText(fy)}</span><a class="icon-btn" href="${link({ fy: fy + 1 })}" aria-label="Next fiscal year">${icon('ChevronRight')}</a></span></div>
      <div class="section" data-slot="pf">${v === 'tracker' ? tracker(s, P, fy) : overview(s, P, fy)}</div>`,
    mount(root) {
      const slot = root.querySelector('[data-slot="pf"]');
      const redraw = () => { const st = store.get(); const p = portfolio(st, fy); slot.innerHTML = v === 'tracker' ? tracker(st, p, fy) : overview(st, p, fy); };
      const setEng = (el, back) => {
        const id = el.dataset.eng;
        store.update((st) => {
          st.engagements ||= [];
          let e = st.engagements.find((x) => x.id === id);
          if (!e) { e = { id, clientId: el.dataset.cid, fy: fyText(fy), service: el.dataset.svc, status: '' }; st.engagements.push(e); }
          if (back) { const i = ENG_STATUS.findIndex(([k]) => k === (e.status || '')); e.status = ENG_STATUS[(i - 1 + ENG_STATUS.length) % ENG_STATUS.length][0]; } else e.status = nextStatus(e.status);
          e.updatedAt = Date.now();
        });
        const st = store.get().engagements.find((x) => x.id === id).status;
        el.className = `pf-st st-${st || 'none'}`; el.textContent = ST_SHORT[st];
        el.setAttribute('aria-label', el.getAttribute('aria-label').replace(/: [^:]*$/, `: ${ST_LABEL[st]}`));
        const i = SERVICES.findIndex(([k]) => k === el.dataset.svc);
        const cells = [...root.querySelectorAll(`button.pf-st[data-svc="${el.dataset.svc}"]`)].map((b) => [...b.classList].find((c) => c.startsWith('st-')).slice(3)).filter((x) => x !== 'none' && x !== 'na');
        const count = root.querySelectorAll('.pf-th .xsmall')[i];
        if (count) count.textContent = `${cells.filter((x) => x === 'done' || x === 'filed').length}/${cells.length}`;
      };
      const onClick = async (e) => {
        const eng = e.target.closest('[data-eng]');
        if (eng) { setEng(eng, false); return; }
        const so = e.target.closest('[data-sort]');
        if (so) { ui.sort = so.dataset.sort; redraw(); return; }
        if (e.target.closest('[data-a="csv"]')) {
          const p = portfolio(store.get(), fy);
          const q = (x) => `"${String(x ?? '').replace(/"/g, '""')}"`;
          const lines = [['Client', 'Group', 'PAN', 'Agreed fee', 'Billed', 'Received', 'Outstanding', 'Hours', 'Open tasks', 'Overdue', 'Next deadline', ...SERVICES.map(([, l]) => l)].map(q).join(',')]
            .concat(p.rows.map((r) => [r.c.name, r.c.group, r.c.pan, r.fee, r.billed, r.received, r.outstanding, r.hours.toFixed(1), r.open, r.overdue, r.next ? `${r.next.title} ${formatBs(adToBs(r.next.dueAd))}` : '', ...r.engs.map((x) => ST_LABEL[x || ''])].map(q).join(',')));
          const { downloadFile } = await import('../lib/share.js');
          downloadFile(`client-portfolio-${fyText(fy).replace('/', '-')}.csv`, 'text/csv', lines.join('\n'));
          toast('CSV saved');
        }
      };
      const onCtx = (e) => { const eng = e.target.closest('[data-eng]'); if (eng) { e.preventDefault(); setEng(eng, true); } };
      const onChange = (e) => { if (e.target.matches('[data-pf-group]')) { ui.group = e.target.value; redraw(); } };
      root.addEventListener('click', onClick); root.addEventListener('contextmenu', onCtx); root.addEventListener('change', onChange);
      return () => { root.removeEventListener('click', onClick); root.removeEventListener('contextmenu', onCtx); root.removeEventListener('change', onChange); };
    },
  };
}
