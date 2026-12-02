// Deadlines: clients, the compliances that apply to each, and every due date for the FY in BS with AD dates.
// Everything is stored on this device (store: clients, deadlines, deadlineDone) and included in Settings, Export.
import { pageHead } from './_parts.js';
import { store } from '../lib/store.js';
import { icon } from '../lib/icons.js';
import { esc, toast } from '../lib/dom.js';
import { adToBs, formatBs, formatAd, MONTHS_EN, daysInBsMonth, formatBsIso, BS_START, BS_END } from '../lib/nepali-date.js';
import { COMPLIANCES, CLIENT_TYPES, DEFAULT_TICKS, complianceById } from '../config/compliance.js';
import { buildDeadlines, fyStartOf, fyLabel, parseBsIso, daysLeft } from '../lib/deadlines.js';

const STATUS = [
  ['open', 'All open'],
  ['overdue', 'Overdue'],
  ['soon', 'Within 7 days'],
  ['upcoming', 'Upcoming'],
  ['done', 'Done'],
  ['all', 'Everything'],
];
const STATUS_LABEL = { overdue: 'Overdue', soon: 'Due soon', upcoming: 'Upcoming', done: 'Done' };

const ui = { fy: null, status: 'open', client: '', type: '' };
const uid = () => (crypto.randomUUID?.() || `${Date.now()}${Math.random()}`).slice(0, 13);

function bsPicker(name, value) {
  const v = parseBsIso(value) || adToBs(new Date());
  const years = [];
  for (let y = Math.max(BS_START, v.y - 2); y <= Math.min(BS_END, v.y + 3); y++) years.push(y);
  return `<div class="bs-pick" data-bs="${name}">
    <select class="input" aria-label="Day" data-part="d">${Array.from({ length: 32 }, (_, i) => `<option${i + 1 === v.d ? ' selected' : ''}>${i + 1}</option>`).join('')}</select>
    <select class="input" aria-label="Month" data-part="m">${MONTHS_EN.map((m, i) => `<option value="${i + 1}"${i + 1 === v.m ? ' selected' : ''}>${m}</option>`).join('')}</select>
    <select class="input" aria-label="Year" data-part="y">${years.map((y) => `<option${y === v.y ? ' selected' : ''}>${y}</option>`).join('')}</select>
  </div>`;
}
function readBs(form, name) {
  const box = form.querySelector(`[data-bs="${name}"]`);
  const [d, m, y] = ['d', 'm', 'y'].map((p) => +box.querySelector(`[data-part="${p}"]`).value);
  const max = daysInBsMonth(y, m);
  if (!max) return null;
  return formatBsIso({ y, m, d: Math.min(d, max) });
}

function clientForm(c) {
  const isNew = !c;
  c ||= { name: '', pan: '', type: 'private', ticks: DEFAULT_TICKS.private, startBs: formatBsIso({ ...adToBs(new Date()), d: 1 }), notes: '' };
  return `<form class="card card-pad stack dl-form" data-form="client" data-id="${esc(c.id || '')}">
    <h2 class="section-title">${isNew ? 'Add a client' : `Edit ${esc(c.name)}`}</h2>
    <div class="row2">
      <div class="field"><label for="cf-name">Client name</label><input class="input" id="cf-name" name="name" required value="${esc(c.name)}" autocomplete="off" /></div>
      <div class="field"><label for="cf-pan">PAN <span class="muted">(optional)</span></label><input class="input" id="cf-pan" name="pan" inputmode="numeric" value="${esc(c.pan || '')}" autocomplete="off" /></div>
    </div>
    <div class="row2">
      <div class="field"><label for="cf-type">Type</label><select class="input" id="cf-type" name="type">${CLIENT_TYPES.map(([v, l]) => `<option value="${v}"${v === c.type ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="field"><span class="label">Track deadlines due on or after</span>${bsPicker('start', c.startBs)}</div>
    </div>
    <fieldset class="dl-ticks"><legend class="label">Compliances that apply</legend>
      ${COMPLIANCES.map((x) => `<label class="checkline"><input type="checkbox" name="tick" value="${x.id}"${c.ticks.includes(x.id) ? ' checked' : ''} /> <span>${esc(x.label)}</span></label>`).join('')}
    </fieldset>
    <div class="field"><label for="cf-notes">Notes <span class="muted">(optional)</span></label><textarea class="input" id="cf-notes" name="notes" rows="2">${esc(c.notes || '')}</textarea></div>
    <div class="btn-row"><button class="btn btn-primary" type="submit">${icon('Check')}${isNew ? 'Add client' : 'Save'}</button><button class="btn btn-quiet" type="button" data-a="close">Cancel</button></div>
  </form>`;
}

function customForm(s, item) {
  const clients = (s.clients || []).filter((c) => !c.archived);
  item ||= { title: '', clientId: ui.client || '', due: formatBsIso(adToBs(new Date())), notes: '' };
  return `<form class="card card-pad stack dl-form" data-form="custom" data-id="${esc(item.id || '')}">
    <h2 class="section-title">${item.id ? 'Edit item' : 'Add your own item'}</h2>
    <div class="field"><label for="xf-title">What is due</label><input class="input" id="xf-title" name="title" required value="${esc(item.title)}" placeholder="Excise licence renewal" autocomplete="off" /></div>
    <div class="row2">
      <div class="field"><label for="xf-client">Client</label><select class="input" id="xf-client" name="clientId"><option value="">No client</option>${clients.map((c) => `<option value="${esc(c.id)}"${c.id === item.clientId ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
      <div class="field"><span class="label">Due date (BS)</span>${bsPicker('due', item.due)}</div>
    </div>
    <div class="field"><label for="xf-notes">Notes <span class="muted">(optional)</span></label><input class="input" id="xf-notes" name="notes" value="${esc(item.notes || '')}" autocomplete="off" /></div>
    <div class="btn-row"><button class="btn btn-primary" type="submit">${icon('Check')}${item.id ? 'Save' : 'Add item'}</button><button class="btn btn-quiet" type="button" data-a="close">Cancel</button>${item.id ? `<button class="btn btn-danger" type="button" data-a="del-custom" data-id="${esc(item.id)}">${icon('Trash2')}Delete</button>` : ''}</div>
  </form>`;
}

function row(d, today) {
  const n = daysLeft(d.dueAd, today);
  const when = d.done ? 'Done' : n < 0 ? `${-n} day${n === -1 ? '' : 's'} overdue` : n === 0 ? 'Due today' : `${n} day${n === 1 ? '' : 's'} left`;
  return `<li class="dl-row is-${d.status}">
    <label class="dl-tick" title="Mark as done"><input type="checkbox" data-done="${esc(d.key)}"${d.done ? ' checked' : ''} aria-label="Done: ${esc(d.title)}${d.client ? `, ${esc(d.client)}` : ''}" /></label>
    <div class="grow">
      <div class="t">${esc(d.title)}${d.verify ? ' <span class="flag flag-verify">Verify</span>' : ''}${d.target ? ' <span class="muted xsmall">firm target</span>' : ''}</div>
      <div class="s">${d.client ? `${esc(d.client)}. ` : ''}${esc(formatBs(d.dueBs))} (${esc(formatAd(d.dueAd))})</div>
    </div>
    <div class="dl-when">${esc(when)}</div>
    ${d.customId ? `<button class="icon-btn" type="button" data-a="edit-custom" data-id="${esc(d.customId)}" aria-label="Edit ${esc(d.title)}">${icon('Pencil')}</button>` : `<span class="icon-btn" title="${esc(d.law)}" aria-hidden="true">${icon('Info')}</span>`}
  </li>`;
}

function body(s) {
  const today = new Date();
  const all = buildDeadlines(s, ui.fy, today);
  const scoped = all.filter((d) => (!ui.client || d.clientId === ui.client) && (!ui.type || d.type === ui.type));
  const count = (st) => scoped.filter((d) => d.status === st).length;
  const shown = scoped.filter((d) => ui.status === 'all' || (ui.status === 'open' ? !d.done : d.status === ui.status));
  const clients = (s.clients || []).filter((c) => !c.archived);

  const groups = [];
  for (const d of shown) {
    const k = `${d.dueBs.y}-${d.dueBs.m}`;
    let g = groups.find((x) => x.k === k);
    if (!g) groups.push((g = { k, label: `${MONTHS_EN[d.dueBs.m - 1]} ${d.dueBs.y}`, items: [] }));
    g.items.push(d);
  }

  const summary = `<div class="dl-summary">
    ${[['overdue', 'Overdue'], ['soon', 'Within 7 days'], ['upcoming', 'Upcoming'], ['done', 'Done']].map(([k, l]) =>
      `<button type="button" class="dl-stat is-${k}" data-status="${k}" aria-pressed="${ui.status === k}"><span class="v num">${count(k)}</span><span class="k">${l}</span></button>`).join('')}
  </div>`;

  const filters = `<div class="dl-filters">
    <div class="dl-fy"><button class="icon-btn" type="button" data-a="fy-prev" aria-label="Previous fiscal year">${icon('ChevronLeft')}</button><span>FY ${fyLabel(ui.fy)}</span><button class="icon-btn" type="button" data-a="fy-next" aria-label="Next fiscal year">${icon('ChevronRight')}</button>${ui.fy !== fyStartOf(adToBs(today)) ? `<button class="btn btn-quiet" type="button" data-a="fy-now">This year</button>` : ''}</div>
    <select class="input" data-filter="status" aria-label="Status">${STATUS.map(([v, l]) => `<option value="${v}"${v === ui.status ? ' selected' : ''}>${l}</option>`).join('')}</select>
    <select class="input" data-filter="client" aria-label="Client"><option value="">All clients</option>${clients.map((c) => `<option value="${esc(c.id)}"${c.id === ui.client ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select>
    <select class="input" data-filter="type" aria-label="Compliance"><option value="">All compliances</option>${COMPLIANCES.map((c) => `<option value="${c.id}"${c.id === ui.type ? ' selected' : ''}>${esc(c.short)}</option>`).join('')}<option value="custom"${ui.type === 'custom' ? ' selected' : ''}>Your own items</option></select>
  </div>`;

  const list = !clients.length && !(s.deadlines || []).length
    ? `<div class="card card-pad stack"><p>Add your first client and tick the compliances that apply. The tracker then lists every due date for the fiscal year in BS with the AD date, and shows what is overdue or due within 7 days.</p><div class="btn-row"><button class="btn btn-primary" type="button" data-a="add-client">${icon('UserPlus')}Add a client</button></div></div>`
    : groups.length
      ? groups.map((g) => `<section class="dl-group"><h3 class="dl-month">${esc(g.label)}</h3><ul class="card list dl-list">${g.items.map((d) => row(d, today)).join('')}</ul></section>`).join('')
      : `<div class="card"><p class="empty">Nothing matches these filters for FY ${fyLabel(ui.fy)}.</p></div>`;

  const clientList = clients.length
    ? `<ul class="card list">${clients.map((c) => {
        const open = all.filter((d) => d.clientId === c.id && !d.done);
        const late = open.filter((d) => d.status === 'overdue').length;
        return `<li class="list-item">
          <div class="grow"><div class="t">${esc(c.name)}</div><div class="s">${esc(CLIENT_TYPES.find(([v]) => v === c.type)?.[1] || '')}${c.pan ? `, PAN ${esc(c.pan)}` : ''}. ${c.ticks.map((t) => complianceById(t)?.short).filter(Boolean).join(', ')}. ${open.length} open${late ? `, ${late} overdue` : ''}.</div></div>
          <button class="icon-btn" type="button" data-a="edit-client" data-id="${esc(c.id)}" aria-label="Edit ${esc(c.name)}">${icon('Pencil')}</button>
          <button class="icon-btn" type="button" data-a="del-client" data-id="${esc(c.id)}" aria-label="Delete ${esc(c.name)}">${icon('Trash2')}</button>
        </li>`;
      }).join('')}</ul>`
    : '';

  return `${summary}${filters}<div class="dl-body">${list}</div>
    <section class="section">
      <div class="section-head"><h2 class="section-title">Clients</h2>${clients.length ? `<button class="btn btn-quiet" type="button" data-a="add-client">${icon('UserPlus')}Add client</button>` : ''}</div>
      ${clientList || '<p class="small muted">No clients yet.</p>'}
    </section>
    <section class="section small muted stack">
      <p>Due dates follow the statutory rules: TDS, VAT and excise by the 25th of the following month, SSF within 15 days of month end, advance tax at the end of Poush, Chaitra and Ashadh, the income tax return by Ashwin end, and the AGM and OCR filing by Poush end. When a due date falls on a public holiday it moves to the next working day. The audit date is a firm target, not a legal deadline. Tap the information mark on any row for the law behind it.</p>
      <p>Client data stays on this device. Export a backup from <a href="#/settings">Settings</a>. See the <a href="#/m/reference">Due Date Calendar</a> for the full statutory list.</p>
    </section>`;
}

export function render() {
  const s = store.get();
  if (ui.fy == null) ui.fy = fyStartOf(adToBs(new Date()));
  return {
    title: 'Deadlines',
    html: `${pageHead('Deadlines', `Every client's compliance due dates for the fiscal year, in BS with AD equivalents.`)}
      <div class="btn-row dl-actions">
        <button class="btn btn-primary" type="button" data-a="add-client">${icon('UserPlus')}Add client</button>
        <button class="btn" type="button" data-a="add-custom">${icon('Plus')}Add your own item</button>
      </div>
      <div data-slot="form"></div>
      <div data-slot="body">${body(s)}</div>`,
    mount(root) {
      const slot = root.querySelector('[data-slot="body"]');
      const formSlot = root.querySelector('[data-slot="form"]');
      const redraw = () => { slot.innerHTML = body(store.get()); };
      const openForm = (html) => {
        formSlot.innerHTML = html;
        formSlot.querySelector('input, select')?.focus();
        formSlot.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      };

      const onClick = (e) => {
        const st = e.target.closest('[data-status]');
        if (st) { ui.status = ui.status === st.dataset.status ? 'open' : st.dataset.status; redraw(); return; }
        const el = e.target.closest('[data-a]');
        if (!el) return;
        const a = el.dataset.a;
        const s = store.get();
        if (a === 'add-client') openForm(clientForm());
        else if (a === 'edit-client') openForm(clientForm(s.clients.find((c) => c.id === el.dataset.id)));
        else if (a === 'add-custom') openForm(customForm(s));
        else if (a === 'edit-custom') openForm(customForm(s, s.deadlines.find((d) => d.id === el.dataset.id)));
        else if (a === 'close') formSlot.innerHTML = '';
        else if (a === 'del-client') {
          const c = s.clients.find((x) => x.id === el.dataset.id);
          if (c && confirm(`Delete ${c.name} and its deadline ticks from this device?`)) {
            store.update((st2) => {
              st2.clients = st2.clients.filter((x) => x.id !== c.id);
              store.forget(c.id);
              st2.deadlines = (st2.deadlines || []).filter((d) => d.clientId !== c.id);
              for (const k of Object.keys(st2.deadlineDone || {})) if (k.startsWith(`${c.id}|`)) delete st2.deadlineDone[k];
            });
            if (ui.client === c.id) ui.client = '';
            formSlot.innerHTML = '';
            redraw(); toast('Client deleted');
          }
        } else if (a === 'del-custom') {
          if (confirm('Delete this item?')) {
            store.update((st2) => { store.forget(el.dataset.id); st2.deadlines = st2.deadlines.filter((d) => d.id !== el.dataset.id); delete (st2.deadlineDone || {})[`custom|${el.dataset.id}`]; });
            formSlot.innerHTML = ''; redraw(); toast('Item deleted');
          }
        } else if (a === 'fy-prev' || a === 'fy-next' || a === 'fy-now') {
          ui.fy = a === 'fy-now' ? fyStartOf(adToBs(new Date())) : ui.fy + (a === 'fy-next' ? 1 : -1);
          ui.fy = Math.max(BS_START + 1, Math.min(BS_END - 1, ui.fy));
          redraw();
        }
      };

      const onChange = (e) => {
        const f = e.target.dataset.filter;
        if (f) { ui[f] = e.target.value; redraw(); return; }
        const key = e.target.dataset.done;
        if (key) {
          store.update((st2) => { st2.deadlineDone ||= {}; if (e.target.checked) st2.deadlineDone[key] = Date.now(); else { delete st2.deadlineDone[key]; store.forget(`dd|${key}`); } });
          redraw();
          return;
        }
        if (e.target.id === 'cf-type' && !formSlot.querySelector('[data-form="client"]').dataset.id) {
          const ticks = DEFAULT_TICKS[e.target.value] || [];
          formSlot.querySelectorAll('input[name="tick"]').forEach((cb) => { cb.checked = ticks.includes(cb.value); });
        }
      };

      const onSubmit = (e) => {
        const form = e.target.closest('form[data-form]');
        if (!form) return;
        e.preventDefault();
        const fd = new FormData(form);
        const id = form.dataset.id;
        if (form.dataset.form === 'client') {
          const c = { name: String(fd.get('name')).trim(), pan: String(fd.get('pan') || '').trim(), type: fd.get('type'), ticks: fd.getAll('tick'), startBs: readBs(form, 'start'), notes: String(fd.get('notes') || '').trim(), updatedAt: Date.now() };
          if (!c.name) return;
          store.update((st2) => {
            st2.clients ||= [];
            if (id) Object.assign(st2.clients.find((x) => x.id === id), c);
            else st2.clients.push({ id: uid(), createdAt: Date.now(), ...c });
            st2.clients.sort((a2, b2) => a2.name.localeCompare(b2.name));
          });
          toast(id ? 'Client saved' : 'Client added');
        } else {
          const item = { title: String(fd.get('title')).trim(), clientId: fd.get('clientId') || '', due: readBs(form, 'due'), notes: String(fd.get('notes') || '').trim(), updatedAt: Date.now() };
          if (!item.title || !item.due) return;
          store.update((st2) => {
            st2.deadlines ||= [];
            if (id) Object.assign(st2.deadlines.find((x) => x.id === id), item);
            else st2.deadlines.push({ id: uid(), ...item });
          });
          const due = parseBsIso(item.due);
          if (fyStartOf(due) !== ui.fy) toast(`Saved. It falls in FY ${fyLabel(fyStartOf(due))}.`); else toast(id ? 'Item saved' : 'Item added');
        }
        formSlot.innerHTML = '';
        redraw();
      };

      root.addEventListener('click', onClick);
      root.addEventListener('change', onChange);
      root.addEventListener('submit', onSubmit);
      return () => { root.removeEventListener('click', onClick); root.removeEventListener('change', onChange); root.removeEventListener('submit', onSubmit); };
    },
  };
}
