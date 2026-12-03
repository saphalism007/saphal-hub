// Work Hub: the daily list, tasks with checklists, client profiles, what each client still owes,
// compliance checklist templates and calendar reminders. Everything stays on this device and in the backup.
import { pageHead } from './_parts.js';
import { store } from '../lib/store.js';
import { icon } from '../lib/icons.js';
import { esc, toast } from '../lib/dom.js';
import { adToBs, formatBs, formatAd, formatBsIso } from '../lib/nepali-date.js';
import { COMPLIANCES, CLIENT_TYPES, DEFAULT_TICKS, complianceById } from '../config/compliance.js';
import { CHECKLISTS, checklistById } from '../config/checklists.js';
import { buildDeadlines, fyStartOf } from '../lib/deadlines.js';
import {
  PRIORITIES, STATUSES, REPEATS, uid, isoDay, fromIso, dayDiff, bucketOf, sortTasks, todayView, completeTask, buildIcs,
} from '../lib/work.js';
import { downloadFile } from '../lib/share.js';
import { getMeta } from '../lib/content.js';
import { fyTree, fyStart as fyOf } from '../lib/fy.js';
import { billTotals } from '../lib/bills.js';
import { npr } from '../tools/_ui.js';
import { routineBlock, toggleRoutine } from './routine.js';

const ui = { v: 'today', status: 'open', client: '', who: '', q: '', cq: '', cg: 'group' };
const VIEWS = [['today', 'Today'], ['tasks', 'Tasks'], ['clients', 'Clients'], ['templates', 'Checklists']];
const STATUS_LABEL = Object.fromEntries(STATUSES);

const bsOf = (iso) => { const d = fromIso(iso); return d ? formatBs(adToBs(d)) : ''; };
const clientName = (s, id) => s.clients.find((c) => c.id === id)?.name || '';
const team = (s) => s.settings.team || [];

function whenText(t, today) {
  if (!t.due) return '';
  const n = dayDiff(t.due, today);
  const rel = n < 0 ? `${-n} day${n === -1 ? '' : 's'} late` : n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`;
  return rel + (t.time ? `, ${t.time}` : '');
}

// ---------- Rows ----------

function taskRow(s, t, today, { showClient = true } = {}) {
  const b = bucketOf(t, today);
  const cls = b === 'overdue' ? 'overdue' : b === 'today' ? 'soon' : t.status === 'done' ? 'done' : 'upcoming';
  const steps = t.checklist?.length ? `${t.checklist.filter((c) => c.done).length}/${t.checklist.length} steps` : '';
  const meta = [
    showClient && t.clientId ? clientName(s, t.clientId) : '',
    t.due ? `${bsOf(t.due)} (${formatAd(fromIso(t.due))})` : 'No date',
    t.status !== 'todo' && t.status !== 'done' ? STATUS_LABEL[t.status] : '',
    t.assignee, steps, t.repeat && t.repeat !== 'none' ? 'Repeats' : '',
  ].filter(Boolean).join('. ');
  return `<li class="dl-row is-${cls}">
    <label class="dl-tick" title="Mark as done"><input type="checkbox" data-task-done="${esc(t.id)}"${t.status === 'done' ? ' checked' : ''} aria-label="Done: ${esc(t.title)}" /></label>
    <button type="button" class="grow wk-open" data-a="open-task" data-id="${esc(t.id)}">
      <span class="t">${t.priority === 'high' ? `<span class="flag flag-high">High</span> ` : ''}${esc(t.title)}</span>
      <span class="s">${esc(meta)}</span>
    </button>
    <div class="dl-when">${esc(t.status === 'done' ? 'Done' : whenText(t, today))}</div>
  </li>`;
}

const taskList = (s, list, today, opts) => list.length
  ? `<ul class="card list dl-list">${list.map((t) => taskRow(s, t, today, opts)).join('')}</ul>`
  : '';

// ---------- Forms ----------

function options(list, sel, blank) {
  return (blank ? `<option value="">${esc(blank)}</option>` : '') + list.map(([v, l]) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(l)}</option>`).join('');
}

function taskForm(s, t, preset = {}) {
  const isNew = !t;
  t ||= { title: '', clientId: ui.client || '', due: isoDay(), time: '', priority: 'normal', status: 'todo', assignee: '', repeat: 'none', notes: '', checklist: [], ...preset };
  const clients = s.clients.filter((c) => !c.archived).map((c) => [c.id, c.name]);
  return `<form class="card card-pad stack dl-form" data-form="task" data-id="${esc(t.id || '')}">
    <div class="section-head" style="margin:0"><h2 class="section-title">${isNew ? 'New task' : 'Task'}</h2><button class="icon-btn" type="button" data-a="close" aria-label="Close">${icon('X')}</button></div>
    ${isNew ? `<div class="field"><label for="tf-tpl">Start from a checklist <span class="muted">(optional)</span></label><select class="input" id="tf-tpl" name="tpl">${options(CHECKLISTS.map((c) => [c.id, `${c.group}: ${c.title}`]), preset.tpl || '', 'Blank task')}</select></div>` : ''}
    <div class="field"><label for="tf-title">What needs doing</label><input class="input" id="tf-title" name="title" required value="${esc(t.title)}" placeholder="Send VAT working to client" autocomplete="off" /></div>
    <div class="row2">
      <div class="field"><label for="tf-client">Client</label><select class="input" id="tf-client" name="clientId">${options(clients, t.clientId, 'No client (own work)')}</select></div>
      <div class="field"><label for="tf-who">Assigned to</label><input class="input" id="tf-who" name="assignee" list="team-list" value="${esc(t.assignee || '')}" placeholder="Me" autocomplete="off" /><datalist id="team-list">${team(s).map((n) => `<option value="${esc(n)}">`).join('')}</datalist></div>
    </div>
    <div class="row2">
      <div class="field"><label for="tf-due">Due date</label><input class="input" type="date" id="tf-due" name="due" value="${esc(t.due || '')}" /><span class="xsmall muted" data-bs-of="tf-due">${t.due ? esc(bsOf(t.due)) + ' BS' : ''}</span></div>
      <div class="field"><label for="tf-time">Time <span class="muted">(optional)</span></label><input class="input" type="time" id="tf-time" name="time" value="${esc(t.time || '')}" /></div>
    </div>
    <div class="row2">
      <div class="field"><label for="tf-status">Status</label><select class="input" id="tf-status" name="status">${options(STATUSES, t.status)}</select></div>
      <div class="field"><label for="tf-pri">Priority</label><select class="input" id="tf-pri" name="priority">${options(PRIORITIES, t.priority)}</select></div>
    </div>
    <div class="field"><label for="tf-rep">Repeat</label><select class="input" id="tf-rep" name="repeat">${options(REPEATS, t.repeat || 'none')}</select></div>
    <div class="field"><label for="tf-notes">Notes</label><textarea class="input" id="tf-notes" name="notes" rows="2">${esc(t.notes || '')}</textarea></div>
    <fieldset class="dl-ticks"><legend class="label">Checklist</legend>
      <ul class="wk-steps" data-steps>${(t.checklist || []).map((c) => stepItem(c)).join('')}</ul>
      <div class="wk-add"><input class="input" data-new-step placeholder="Add a step and press Return" autocomplete="off" /><button class="btn" type="button" data-a="add-step">${icon('Plus')}Add</button></div>
    </fieldset>
    <div class="btn-row">
      <button class="btn btn-primary" type="submit">${icon('Check')}${isNew ? 'Add task' : 'Save'}</button>
      ${isNew ? '' : `<button class="btn" type="button" data-a="cal-task" data-id="${esc(t.id)}">${icon('CalendarPlus')}Add to Calendar</button>
      <button class="btn btn-quiet btn-danger" type="button" data-a="del-task" data-id="${esc(t.id)}">${icon('Trash2')}Delete</button>`}
    </div>
  </form>`;
}

const stepItem = (c) => `<li class="checkline wk-step"><input type="checkbox" name="step-done" value="${esc(c.id)}"${c.done ? ' checked' : ''} aria-label="Done" /><input class="input" name="step-text" data-step-id="${esc(c.id)}" value="${esc(c.text)}" /><button class="icon-btn" type="button" data-a="del-step" aria-label="Remove step">${icon('X')}</button></li>`;

function clientForm(c) {
  const isNew = !c;
  c ||= { name: '', pan: '', type: 'private', ticks: DEFAULT_TICKS.private, startBs: formatBsIso({ ...adToBs(new Date()), d: 1 }), contact: '', phone: '', email: '', address: '', fee: '', notes: '' };
  const f = (id, label, val, attrs = '') => `<div class="field"><label for="cl-${id}">${label}</label><input class="input" id="cl-${id}" name="${id}" value="${esc(val || '')}" autocomplete="off" ${attrs}/></div>`;
  return `<form class="card card-pad stack dl-form" data-form="client" data-id="${esc(c.id || '')}">
    <div class="section-head" style="margin:0"><h2 class="section-title">${isNew ? 'New client' : `Edit ${esc(c.name)}`}</h2><button class="icon-btn" type="button" data-a="close" aria-label="Close">${icon('X')}</button></div>
    <div class="row2">${f('name', 'Client name', c.name, 'required')}${f('pan', 'PAN', c.pan, 'inputmode="numeric"')}</div>
    <div class="row2">
      <div class="field"><label for="cl-type">Type</label><select class="input" id="cl-type" name="type">${options(CLIENT_TYPES, c.type)}</select></div>
      ${f('contact', 'Contact person', c.contact)}
    </div>
    <div class="row2">${f('phone', 'Phone', c.phone, 'type="tel" inputmode="tel"')}${f('email', 'Email', c.email, 'type="email" inputmode="email"')}</div>
    <div class="row2">${f('address', 'Address', c.address)}${f('fee', 'Fee or retainer', c.fee)}</div>
    <div class="row2"><div class="field"><label for="cl-group">Group</label><input class="input" id="cl-group" name="group" value="${esc(c.group || '')}" list="cl-groups" autocomplete="off" placeholder="For example Audit clients, Retainer, Cooperatives" /><datalist id="cl-groups">${[...new Set(store.get().clients.map((x) => x.group).filter(Boolean))].map((g) => `<option value="${esc(g)}">`).join('')}</datalist></div>
      <div class="field"><label for="cl-fye">Engaged since (FY)</label><input class="input" id="cl-fye" name="sinceFy" value="${esc(c.sinceFy || '')}" placeholder="2083/84" autocomplete="off" /></div></div>
    <fieldset class="dl-ticks"><legend class="label">Compliances that apply (these create the client's deadlines)</legend>
      ${COMPLIANCES.map((x) => `<label class="checkline"><input type="checkbox" name="tick" value="${x.id}"${(c.ticks || []).includes(x.id) ? ' checked' : ''} /> <span>${esc(x.label)}</span></label>`).join('')}
    </fieldset>
    <div class="field"><label for="cl-notes">Notes</label><textarea class="input" id="cl-notes" name="notes" rows="2">${esc(c.notes || '')}</textarea></div>
    <div class="btn-row"><button class="btn btn-primary" type="submit">${icon('Check')}${isNew ? 'Add client' : 'Save'}</button></div>
  </form>`;
}

function applyForm(s, clientId) {
  return `<form class="card card-pad stack dl-form" data-form="apply" data-client="${esc(clientId)}">
    <div class="section-head" style="margin:0"><h2 class="section-title">Apply a checklist</h2><button class="icon-btn" type="button" data-a="close" aria-label="Close">${icon('X')}</button></div>
    <div class="field"><label for="ap-tpl">Checklist</label><select class="input" id="ap-tpl" name="tpl">${options(CHECKLISTS.map((c) => [c.id, `${c.group}: ${c.title}`]), '')}</select></div>
    <div class="row2">
      <div class="field"><label for="ap-due">Due date</label><input class="input" type="date" id="ap-due" name="due" value="${isoDay()}" /><span class="xsmall muted" data-bs-of="ap-due">${esc(bsOf(isoDay()))} BS</span></div>
      <div class="field"><label for="ap-who">Assigned to</label><input class="input" id="ap-who" name="assignee" list="team-list2" autocomplete="off" /><datalist id="team-list2">${team(s).map((n) => `<option value="${esc(n)}">`).join('')}</datalist></div>
    </div>
    <label class="checkline"><input type="checkbox" name="reqs" checked /> <span>Add the documents to request to "Waiting on client"</span></label>
    <div class="btn-row"><button class="btn btn-primary" type="submit">${icon('Check')}Create task</button></div>
  </form>`;
}

// ---------- Screens ----------

function todayScreen(s, now) {
  const tv = todayView(s.tasks, now);
  const fy = fyStartOf(adToBs(now));
  const dls = [...buildDeadlines(s, fy, now), ...buildDeadlines(s, fy + 1, now)].filter((d) => !d.done && (d.status === 'overdue' || d.status === 'soon'));
  const waitingClients = s.clients.filter((c) => !c.archived && (c.reqs || []).some((r) => !r.done));
  const backupDays = s.lastBackupAt ? Math.floor((Date.now() - s.lastBackupAt) / 86400000) : null;
  const sec = (title, body, extra = '') => body ? `<section class="section"><div class="section-head"><h2 class="section-title">${title}</h2>${extra}</div>${body}</section>` : '';
  const empty = !tv.overdue.length && !tv.today.length && !tv.soon.length && !dls.length;

  return `
    <form class="wk-quick card" data-form="quick">
      <input class="input" name="title" placeholder="Add a task for today and press Return" autocomplete="off" aria-label="Quick add a task" />
      <select class="input" name="clientId" aria-label="Client">${options(s.clients.filter((c) => !c.archived).map((c) => [c.id, c.name]), '', 'No client')}</select>
      <button class="btn btn-primary" type="submit">${icon('Plus')}Add</button>
    </form>
    ${backupDays == null || backupDays >= 7 ? `<div class="callout callout-note" style="margin-top:var(--s-3)"><p class="small">${backupDays == null ? 'No backup yet.' : `Last backup ${backupDays} days ago.`} Save one to iCloud Drive or Google Drive from <a href="#/settings">Settings</a> so your work is safe and can be loaded on your other devices.</p></div>` : ''}
    ${sec('Routine', routineBlock(s), '<a href="#/routine">Edit routine</a>')}
    ${sec(`Overdue <span class="muted">(${tv.overdue.length})</span>`, taskList(s, tv.overdue, now))}
    ${sec(`Today <span class="muted">(${tv.today.length})</span>`, taskList(s, tv.today, now) || (tv.overdue.length ? '' : '<div class="card"><p class="empty">Nothing due today.</p></div>'))}
    ${sec('Statutory deadlines, overdue or within 7 days', dls.length ? `<ul class="card list dl-list">${dls.slice(0, 12).map((d) => {
      const n = Math.round((d.dueAd - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
      return `<li class="dl-row is-${d.status}"><label class="dl-tick"><input type="checkbox" data-dl-done="${esc(d.key)}" aria-label="Done: ${esc(d.title)}" /></label><div class="grow"><div class="t">${esc(d.title)}</div><div class="s">${d.client ? `${esc(d.client)}. ` : ''}${esc(formatBs(d.dueBs))} (${esc(formatAd(d.dueAd))})</div></div><div class="dl-when">${n < 0 ? `${-n} days late` : n === 0 ? 'Today' : `In ${n} days`}</div></li>`;
    }).join('')}</ul>` : '', '<a href="#/deadlines">All deadlines</a>')}
    ${sec('Next 7 days', taskList(s, tv.soon, now))}
    ${sec('Waiting on clients', waitingClients.length ? `<ul class="card list">${waitingClients.map((c) => {
      const open = c.reqs.filter((r) => !r.done);
      return `<li><a class="list-item" href="#/work/client/${esc(c.id)}"><span class="grow"><span class="t">${esc(c.name)}</span><span class="s">${open.length} pending: ${esc(open.slice(0, 3).map((r) => r.text).join(', '))}${open.length > 3 ? ', and more' : ''}</span></span>${icon('ChevronRight', 'i chev')}</a></li>`;
    }).join('')}</ul>` : '')}
    ${tv.waiting.length ? sec('Tasks waiting on someone', taskList(s, tv.waiting, now)) : ''}
    ${tv.nodate.length ? sec('No date set', taskList(s, tv.nodate, now)) : ''}
    ${tv.doneToday.length ? sec(`Done today <span class="muted">(${tv.doneToday.length})</span>`, taskList(s, tv.doneToday, now)) : ''}
    ${empty && !s.tasks.length ? `<div class="card card-pad stack section"><p>This is your daily list. Add tasks for yourself or a client, give them a date, and they appear here on the day, with anything overdue at the top. Statutory deadlines for your clients show here too, a week ahead.</p><div class="btn-row"><button class="btn btn-primary" type="button" data-a="new-task">${icon('Plus')}New task</button><button class="btn" type="button" data-a="new-client">${icon('UserPlus')}New client</button></div></div>` : ''}
    <div class="btn-row section"><button class="btn" type="button" data-a="cal-all">${icon('CalendarPlus')}Add the next 60 days to Calendar</button></div>
    <p class="xsmall muted">Calendar events carry alerts the day before and on the day. Added to your iCloud calendar, they ring on your iPhone, iPad and Mac.</p>`;
}

function tasksScreen(s, now) {
  const clients = s.clients.filter((c) => !c.archived);
  const who = [...new Set([...team(s), ...s.tasks.map((t) => t.assignee).filter(Boolean)])];
  const q = ui.q.trim().toLowerCase();
  let list = s.tasks.filter((t) =>
    (ui.status === 'all' || (ui.status === 'open' ? t.status !== 'done' : t.status === ui.status)) &&
    (!ui.client || t.clientId === ui.client) && (!ui.who || t.assignee === ui.who) &&
    (!q || `${t.title} ${t.notes} ${clientName(s, t.clientId)}`.toLowerCase().includes(q)));
  list = ui.status === 'done' ? list.sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0)) : sortTasks(list);
  return `<div class="dl-filters">
      <input class="input" type="search" data-filter="q" value="${esc(ui.q)}" placeholder="Search tasks" aria-label="Search tasks" />
      <select class="input" data-filter="status" aria-label="Status">${options([['open', 'All open'], ...STATUSES, ['all', 'Everything']], ui.status)}</select>
      <select class="input" data-filter="client" aria-label="Client">${options(clients.map((c) => [c.id, c.name]), ui.client, 'All clients')}</select>
      ${who.length ? `<select class="input" data-filter="who" aria-label="Assigned to">${options(who.map((n) => [n, n]), ui.who, 'Everyone')}</select>` : ''}
    </div>
    <div data-slot="list">${taskList(s, list, now) || '<div class="card"><p class="empty">No tasks match.</p></div>'}</div>`;
}

function clientsScreen(s, now) {
  const q = ui.cq.trim().toLowerCase();
  const all = s.clients.filter((c) => !c.archived && (!q || `${c.name} ${c.pan} ${c.contact} ${c.group || ''} ${c.phone || ''}`.toLowerCase().includes(q)));
  const fy = fyStartOf(adToBs(now));
  const dls = buildDeadlines(s, fy, now);
  const typeLabel = (c) => CLIENT_TYPES.find(([v]) => v === c.type)?.[1] || 'Other';
  const row = (c) => {
    const open = s.tasks.filter((t) => t.clientId === c.id && t.status !== 'done');
    const late = open.filter((t) => bucketOf(t, now) === 'overdue').length + dls.filter((d) => d.clientId === c.id && d.status === 'overdue').length;
    const reqs = (c.reqs || []).filter((r) => !r.done).length;
    const bits = [ui.cg !== 'type' && typeLabel(c), c.pan && `PAN ${c.pan}`, `${open.length} open task${open.length === 1 ? '' : 's'}`, late && `${late} overdue`, reqs && `${reqs} awaited from client`].filter(Boolean);
    return `<li><a class="list-item" href="#/work/client/${esc(c.id)}"><span class="grow"><span class="t">${late ? '<span class="flag flag-high">Overdue</span> ' : ''}${esc(c.name)}</span><span class="s">${esc(bits.join('. '))}</span></span>${icon('ChevronRight', 'i chev')}</a></li>`;
  };
  const keyOf = ui.cg === 'type' ? typeLabel : ui.cg === 'az' ? (c) => (c.name[0] || '#').toUpperCase() : (c) => c.group || 'No group';
  const groups = [...new Set(all.map(keyOf))].sort((a, b) => (a === 'No group') - (b === 'No group') || a.localeCompare(b));
  return `<div class="dl-filters"><input class="input" type="search" data-filter="cq" value="${esc(ui.cq)}" placeholder="Search clients by name, PAN, group or contact" aria-label="Search clients" />
      <div class="segmented" role="group" aria-label="Arrange clients">${[['group', 'By group'], ['type', 'By type'], ['az', 'A to Z']].map(([k, l]) => `<button type="button" data-cg="${k}" aria-pressed="${ui.cg === k}">${l}</button>`).join('')}</div></div>
    <p class="small muted">${all.length} client${all.length === 1 ? '' : 's'}${q ? ' match' : ''}.</p>
    ${all.length ? groups.map((g) => `<section class="section" style="margin-top:var(--s-3)"><div class="section-head"><h2 class="section-title">${esc(g)} <span class="muted">(${all.filter((c) => keyOf(c) === g).length})</span></h2></div>
      <ul class="card list">${all.filter((c) => keyOf(c) === g).map(row).join('')}</ul></section>`).join('') : `<div class="card card-pad"><p class="small muted">${q ? 'No client matches.' : 'No clients yet. Add one to keep their details, tasks, deadlines and the documents you are waiting for in one place.'}</p></div>`}
    ${s.clients.some((c) => c.archived) ? `<p class="small muted section">Archived: ${s.clients.filter((c) => c.archived).map((c) => `<a href="#/work/client/${esc(c.id)}">${esc(c.name)}</a>`).join(', ')}</p>` : ''}`;
}

/** Everything about one client by fiscal year, month and day: tasks, log entries, diary and notes. */
function clientYears(s, c) {
  const items = [
    ...s.tasks.filter((t) => t.clientId === c.id).map((t) => ({ k: 'task', d: t.status === 'done' && t.doneAt ? isoDay(new Date(t.doneAt)) : t.due, t })),
    ...(c.log || []).map((l) => ({ k: 'log', d: isoDay(new Date(l.at)), l })),
    ...(s.docs || []).filter((x) => x.clientId === c.id && x.kind !== 'folder').map((x) => ({ k: 'doc', d: x.date || isoDay(new Date(x.updatedAt)), x })),
  ];
  const tree = fyTree(items, (i) => i.d);
  if (!tree.length) return '<div class="card"><p class="empty">Tasks, log entries and diary entries for this client appear here, filed by fiscal year, month and day.</p></div>';
  const cur = fyOf(adToBs(new Date()));
  const line = (i) => i.k === 'task' ? `<li class="nb-task${i.t.status === 'done' ? ' is-done' : ''}">${icon(i.t.status === 'done' ? 'CircleCheck' : 'ListTodo')}<button type="button" class="linklike" data-a="open-task" data-id="${esc(i.t.id)}">${esc(i.t.title)}</button><span class="muted"> ${i.t.status === 'done' ? 'done' : STATUS_LABEL[i.t.status] || 'due'}</span></li>`
    : i.k === 'log' ? `<li class="nb-task">${icon('StickyNote')}<span>${esc(i.l.text)}</span></li>`
    : `<li class="nb-task">${icon(i.x.kind === 'diary' ? 'NotebookPen' : 'FileText')}<a href="#/notebook/${esc(i.x.id)}">${esc((i.x.title || i.x.body || 'Untitled').split('\n')[0].slice(0, 100))}</a></li>`;
  return tree.map((f) => `<details class="card nb-month"${f.fy === cur || tree.length === 1 ? ' open' : ''}><summary><span class="t">FY ${esc(f.label)}</span><span class="muted small">${f.count} item${f.count === 1 ? '' : 's'}</span>${icon('ChevronDown', 'i chev')}</summary>
    ${f.months.map((m) => `<div class="nb-day"><div class="nb-day-head"><span>${esc(m.label)}</span><span class="muted">${m.count}</span></div>
      ${m.days.map((d) => `<div class="cy-day"><div class="xsmall muted">${esc(formatBs(d.bs))}, ${esc(formatAd(fromIso(d.iso)))}</div><ul class="nb-items">${d.items.map(line).join('')}</ul></div>`).join('')}</div>`).join('')}
  </details>`).join('');
}

function templatesScreen() {
  const groups = [...new Set(CHECKLISTS.map((c) => c.group))];
  return `<p class="small muted">Each checklist becomes a task with every step ticked off as you go. Open a client and choose Apply a checklist, or start a new task from one.</p>
    ${groups.map((g) => `<section class="section"><h2 class="section-title">${esc(g)}</h2><div class="grid">${CHECKLISTS.filter((c) => c.group === g).map((c) => `
      <details class="card card-pad wk-tpl"><summary><strong>${esc(c.title)}</strong><span class="small muted"> ${c.steps.length} steps${c.repeat !== 'none' ? `, repeats ${esc(REPEATS.find(([v]) => v === c.repeat)?.[1].toLowerCase() || '')}` : ''}</span></summary>
        <ol class="small">${c.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
        ${c.requests ? `<p class="small"><strong>Ask the client for:</strong> ${esc(c.requests.join('; '))}.</p>` : ''}
        <div class="btn-row"><button class="btn" type="button" data-a="new-task" data-tpl="${c.id}">${icon('Plus')}Use</button>${c.article && getMeta(c.article) ? `<a class="btn btn-quiet" href="#/a/${c.article}">${icon('BookOpenCheck')}Read the law</a>` : ''}</div>
      </details>`).join('')}</div></section>`).join('')}`;
}

function clientScreen(s, c, now) {
  const tasks = s.tasks.filter((t) => t.clientId === c.id);
  const open = sortTasks(tasks.filter((t) => t.status !== 'done'));
  const done = tasks.filter((t) => t.status === 'done').sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0)).slice(0, 10);
  const fy = fyStartOf(adToBs(now));
  const dls = [...buildDeadlines(s, fy, now), ...buildDeadlines(s, fy + 1, now)].filter((d) => d.clientId === c.id && !d.done).slice(0, 8);
  const reqs = c.reqs || [];
  const log = c.log || [];
  const kv = [['PAN', c.pan], ['Type', CLIENT_TYPES.find(([v]) => v === c.type)?.[1]], ['Contact', c.contact],
    ['Phone', c.phone && `<a href="tel:${esc(c.phone.replace(/[^0-9+]/g, ''))}">${esc(c.phone)}</a>`, true],
    ['Email', c.email && `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`, true], ['Address', c.address], ['Fee', c.fee], ['Group', c.group], ['Engaged since', c.sinceFy && `FY ${c.sinceFy}`],
    ['Compliances', (c.ticks || []).map((t) => complianceById(t)?.short).filter(Boolean).join(', ')]].filter(([, v]) => v);
  return `
    <div class="btn-row">
      <button class="btn btn-primary" type="button" data-a="new-task">${icon('Plus')}New task</button>
      <button class="btn" type="button" data-a="apply">${icon('ListChecks')}Apply a checklist</button>
      <button class="btn" type="button" data-a="edit-client">${icon('Pencil')}Edit</button>
      <button class="btn btn-quiet" type="button" data-a="archive-client">${icon('Archive')}${c.archived ? 'Restore' : 'Archive'}</button>
    </div>
    <div data-slot="form"></div>
    <div class="grid-2 section">
      <section>
        <div class="section-head"><h2 class="section-title">Details</h2></div>
        <div class="card card-pad"><dl class="kv">${kv.map(([k, v, raw]) => `<dt>${k}</dt><dd>${raw ? v : esc(v)}</dd>`).join('') || '<dt>Details</dt><dd>None yet</dd>'}</dl>${c.notes ? `<p class="small" style="margin-top:var(--s-3)">${esc(c.notes)}</p>` : ''}</div>
      </section>
      <section>
        <div class="section-head"><h2 class="section-title">Waiting on client <span class="muted">(${reqs.filter((r) => !r.done).length})</span></h2>${reqs.some((r) => !r.done) ? `<button class="btn btn-quiet" type="button" data-a="copy-reqs">${icon('Copy')}Copy as message</button>` : ''}</div>
        <div class="card card-pad stack">
          <ul class="wk-steps">${reqs.map((r) => `<li class="checkline wk-step"><input type="checkbox" data-req="${esc(r.id)}"${r.done ? ' checked' : ''} aria-label="Received" /><span class="grow${r.done ? ' muted' : ''}" style="${r.done ? 'text-decoration:line-through' : ''}">${esc(r.text)}</span><button class="icon-btn" type="button" data-a="del-req" data-id="${esc(r.id)}" aria-label="Remove">${icon('X')}</button></li>`).join('') || '<li class="small muted">Nothing awaited.</li>'}</ul>
          <form class="wk-add" data-form="req"><input class="input" name="text" placeholder="Document or information to collect" autocomplete="off" /><button class="btn" type="submit">${icon('Plus')}Add</button></form>
        </div>
      </section>
    </div>
    <section class="section"><div class="section-head"><h2 class="section-title">Open tasks <span class="muted">(${open.length})</span></h2></div>${taskList(s, open, now, { showClient: false }) || '<div class="card"><p class="empty">No open tasks.</p></div>'}</section>
    <section class="section"><div class="section-head"><h2 class="section-title">Next statutory deadlines</h2><a href="#/deadlines">All deadlines</a></div>${dls.length ? `<ul class="card list dl-list">${dls.map((d) => `<li class="dl-row is-${d.status}"><label class="dl-tick"><input type="checkbox" data-dl-done="${esc(d.key)}" aria-label="Done: ${esc(d.title)}" /></label><div class="grow"><div class="t">${esc(d.title)}</div><div class="s">${esc(formatBs(d.dueBs))} (${esc(formatAd(d.dueAd))})</div></div></li>`).join('')}</ul>` : '<div class="card"><p class="empty">Tick the compliances that apply under Edit to see this client\'s due dates.</p></div>'}</section>
    <section class="section"><div class="section-head"><h2 class="section-title">Diary and notes</h2>
        <div class="btn-row"><a class="btn" href="#/notebook/new?kind=diary&client=${esc(c.id)}">${icon('NotebookPen')}Diary entry</a><a class="btn btn-quiet" href="#/notebook/new?kind=note&client=${esc(c.id)}">${icon('FilePlus')}Note</a></div></div>
      ${(() => { const ds = (s.docs || []).filter((x) => x.clientId === c.id && x.kind !== 'folder').sort((a, b) => (b.date || isoDay(new Date(b.updatedAt))).localeCompare(a.date || isoDay(new Date(a.updatedAt)))).slice(0, 6);
        return ds.length ? `<ul class="card list">${ds.map((x) => `<li><a class="list-item" href="#/notebook/${esc(x.id)}"><span class="grow"><span class="t">${esc((x.title || x.body || 'Untitled').split('\n')[0].slice(0, 100))}</span><span class="s">${esc(x.kind === 'diary' ? bsOf(x.date) : `Note, edited ${formatBs(adToBs(new Date(x.updatedAt)))}`)}</span></span>${icon('ChevronRight', 'i chev')}</a></li>`).join('')}</ul>` : '<div class="card"><p class="empty">No diary entries or notes for this client yet.</p></div>'; })()}
    </section>
    <section class="section"><div class="section-head"><h2 class="section-title">Fee bills</h2>
        <div class="btn-row"><a class="btn" href="#/bills/new?client=${esc(c.id)}">${icon('Receipt')}New bill</a><a class="btn btn-quiet" href="#/messages?client=${esc(c.id)}">${icon('MessageSquareText')}Message</a><a class="btn btn-quiet" href="#/time?client=${esc(c.id)}">${icon('Clock')}Time</a><a class="btn btn-quiet" href="#/drafts?client=${esc(c.id)}">${icon('FileText')}Draft</a></div></div>
      ${(() => { const bs = (s.bills || []).filter((x) => x.clientId === c.id).sort((a, b) => String(b.date).localeCompare(String(a.date)));
        if (!bs.length) return '<div class="card"><p class="empty">No bills yet.</p></div>';
        const due = bs.reduce((n, x) => { const t = billTotals(x); return n + (t.status === 'draft' ? 0 : t.due); }, 0);
        return `<ul class="card list">${due ? `<li class="list-item"><span class="grow"><span class="t">Outstanding</span></span><strong class="num">${npr(due)}</strong></li>` : ''}${bs.slice(0, 6).map((x) => { const t = billTotals(x); return `<li><a class="list-item" href="#/bills/${esc(x.id)}"><span class="grow"><span class="t">${esc(x.no || 'Bill')}</span><span class="s">${esc(bsOf(x.date))}. ${t.status === 'paid' ? 'Paid' : t.status === 'draft' ? 'Draft' : `Due ${npr(t.due)}`}</span></span><span class="num">${npr(t.total)}</span></a></li>`; }).join('')}</ul>`; })()}
    </section>
    <section class="section"><div class="section-head"><h2 class="section-title">Year by year</h2></div>${clientYears(s, c)}</section>
    <section class="section"><div class="section-head"><h2 class="section-title">Work log</h2></div>
      <div class="card card-pad stack">
        <form class="wk-add" data-form="log"><input class="input" name="text" placeholder="Call, meeting or decision to record" autocomplete="off" /><button class="btn" type="submit">${icon('Plus')}Add</button></form>
        ${log.length ? `<ul class="list">${log.map((l) => `<li class="list-item"><span class="grow"><span class="t" style="font-weight:400">${esc(l.text)}</span><span class="s">${esc(formatBs(adToBs(new Date(l.at))))}, ${esc(formatAd(new Date(l.at)))}</span></span><button class="icon-btn" type="button" data-a="del-log" data-id="${esc(l.id)}" aria-label="Remove">${icon('X')}</button></li>`).join('')}</ul>` : ''}
      </div>
    </section>
    ${done.length ? `<section class="section"><div class="section-head"><h2 class="section-title">Recently done</h2></div>${taskList(s, done, now, { showClient: false })}</section>` : ''}
    <section class="section"><button class="btn btn-quiet btn-danger" type="button" data-a="del-client">${icon('Trash2')}Delete client</button></section>`;
}

// ---------- Render ----------

export function render({ params }) {
  const s = store.get();
  if (params.id) {
    const c = s.clients.find((x) => x.id === params.id);
    if (!c) return { title: 'Client', html: `${pageHead('Client not found')}<p><a href="#/work?v=clients">Back to clients</a></p>` };
    ui.client = c.id;
    return {
      title: c.name,
      html: `${pageHead(c.name, c.archived ? 'Archived client.' : '', '<a href="#/work?v=clients">Clients</a>')}<div data-slot="body">${clientScreen(s, c, new Date())}</div>`,
      mount: (root) => mount(root, c.id),
    };
  }
  const v = new URLSearchParams(location.hash.split('?')[1] || '').get('v');
  if (v && VIEWS.some(([k]) => k === v)) ui.v = v;
  ui.client = '';
  return {
    title: 'Work',
    html: `${pageHead('Work', `${esc(formatBs(adToBs(new Date())))}, ${esc(formatAd(new Date()))}`)}
      <div class="wk-bar">
        <div class="segmented" role="tablist">${VIEWS.map(([k, l]) => `<button type="button" role="tab" data-view="${k}" aria-pressed="${ui.v === k}">${l}</button>`).join('')}</div>
        <div class="btn-row"><button class="btn btn-primary" type="button" data-a="new-task">${icon('Plus')}Task</button><button class="btn" type="button" data-a="new-client">${icon('UserPlus')}Client</button><a class="btn" href="#/notebook">${icon('NotebookPen')}Diary</a></div>
      </div>
      <div data-slot="form"></div>
      <div data-slot="body">${screen(s)}</div>`,
    mount: (root) => mount(root, null),
  };
}

function screen(s) {
  const now = new Date();
  if (ui.v === 'tasks') return tasksScreen(s, now);
  if (ui.v === 'clients') return clientsScreen(s, now);
  if (ui.v === 'templates') return templatesScreen();
  return todayScreen(s, now);
}

// ---------- Behaviour ----------

function mount(root, clientId) {
  const body = root.querySelector('[data-slot="body"]');
  const formSlot = () => root.querySelector('[data-slot="form"]');
  const redraw = () => {
    const s = store.get();
    if (clientId) {
      const c = s.clients.find((x) => x.id === clientId);
      if (!c) { location.hash = '#/work?v=clients'; return; }
      const keepForm = formSlot()?.innerHTML;
      body.innerHTML = clientScreen(s, c, new Date());
      if (keepForm) formSlot().innerHTML = keepForm;
    } else body.innerHTML = screen(s);
  };
  const openForm = (html) => {
    const slot = formSlot();
    slot.innerHTML = html;
    slot.querySelector('input:not([type=checkbox]), select')?.focus({ preventScroll: true });
    slot.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const closeForm = () => { const f = formSlot(); if (f) f.innerHTML = ''; };
  const setTask = (id, fn) => store.update((st) => { const t = st.tasks.find((x) => x.id === id); if (t) { fn(t, st); t.updatedAt = Date.now(); } });
  const setClient = (fn) => store.update((st) => { const c = st.clients.find((x) => x.id === clientId); if (c) { fn(c); c.updatedAt = Date.now(); } });

  const calItems = (tasks, s) => tasks.filter((t) => t.due && t.status !== 'done').map((t) => ({
    uid: `task-${t.id}`, title: `${t.title}${t.clientId ? `, ${clientName(s, t.clientId)}` : ''}`, due: t.due, time: t.time,
    notes: [t.notes, ...(t.checklist || []).map((c) => `${c.done ? '[x]' : '[ ]'} ${c.text}`)].filter(Boolean).join('\n'),
  }));

  const onClick = (e) => {
    const cgb = e.target.closest('[data-cg]');
    if (cgb) { ui.cg = cgb.dataset.cg; redraw(); return; }
    const vb = e.target.closest('[data-view]');
    if (vb) { ui.v = vb.dataset.view; root.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b === vb))); history.replaceState(null, '', `#/work?v=${ui.v}`); closeForm(); redraw(); return; }
    const el = e.target.closest('[data-a]');
    if (!el) return;
    const a = el.dataset.a;
    const s = store.get();
    if (a === 'close') closeForm();
    else if (a === 'new-task') {
      const tpl = el.dataset.tpl && checklistById(el.dataset.tpl);
      openForm(taskForm(s, null, tpl ? { tpl: tpl.id, title: tpl.title, repeat: tpl.repeat, checklist: tpl.steps.map((x) => ({ id: uid(), text: x, done: false })) } : { clientId: clientId || '' }));
    } else if (a === 'open-task') openForm(taskForm(s, s.tasks.find((t) => t.id === el.dataset.id)));
    else if (a === 'new-client') openForm(clientForm());
    else if (a === 'edit-client') openForm(clientForm(s.clients.find((c) => c.id === clientId)));
    else if (a === 'apply') openForm(applyForm(s, clientId));
    else if (a === 'add-step') addStep();
    else if (a === 'del-step') el.closest('li').remove();
    else if (a === 'del-task') {
      if (!confirm('Delete this task?')) return;
      store.update((st) => { st.tasks = st.tasks.filter((t) => t.id !== el.dataset.id); store.forget(el.dataset.id); });
      closeForm(); redraw(); toast('Task deleted');
    } else if (a === 'cal-task') {
      const t = s.tasks.find((x) => x.id === el.dataset.id);
      if (!t?.due) { toast('Set a due date first'); return; }
      downloadFile(`${t.title.slice(0, 40).replace(/[^\w ]/g, '')}.ics`, 'text/calendar', buildIcs(calItems([t], s)));
    } else if (a === 'cal-all') {
      const now = new Date();
      const limit = isoDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 60));
      const tasks = s.tasks.filter((t) => t.due && t.status !== 'done' && t.due <= limit);
      const fy = fyStartOf(adToBs(now));
      const dls = [...buildDeadlines(s, fy, now), ...buildDeadlines(s, fy + 1, now)].filter((d) => !d.done && isoDay(d.dueAd) >= isoDay(now) && isoDay(d.dueAd) <= limit)
        .map((d) => ({ uid: `dl-${d.key.replace(/[^\w]/g, '-')}`, title: `${d.title}${d.client ? `, ${d.client}` : ''}`, due: isoDay(d.dueAd), notes: d.law }));
      const items = [...calItems(tasks, s), ...dls];
      if (!items.length) { toast('Nothing due in the next 60 days'); return; }
      downloadFile(`saphal-hub-${isoDay(now)}.ics`, 'text/calendar', buildIcs(items));
      toast(`${items.length} items ready for Calendar`);
    } else if (a === 'archive-client') { setClient((c) => { c.archived = !c.archived; }); toast(store.get().clients.find((x) => x.id === clientId)?.archived ? 'Client archived' : 'Client restored'); redraw(); }
    else if (a === 'del-client') {
      const c = s.clients.find((x) => x.id === clientId);
      if (!confirm(`Delete ${c.name}, with its tasks and deadlines, from this device?`)) return;
      store.update((st) => {
        st.clients = st.clients.filter((x) => x.id !== clientId); store.forget(clientId);
        st.tasks = st.tasks.filter((t) => { if (t.clientId === clientId) { store.forget(t.id); return false; } return true; });
        st.deadlines = (st.deadlines || []).filter((d) => d.clientId !== clientId);
      });
      toast('Client deleted'); location.hash = '#/work?v=clients';
    } else if (a === 'del-req') { setClient((c) => { c.reqs = (c.reqs || []).filter((r) => r.id !== el.dataset.id); }); redraw(); }
    else if (a === 'del-log') { setClient((c) => { c.log = (c.log || []).filter((r) => r.id !== el.dataset.id); }); redraw(); }
    else if (a === 'copy-reqs') {
      const c = s.clients.find((x) => x.id === clientId);
      const text = `Dear ${c.contact || 'Sir/Madam'},\n\nPlease send the following at your earliest:\n${c.reqs.filter((r) => !r.done).map((r, i) => `${i + 1}. ${r.text}`).join('\n')}\n\nThank you.\nSaphal & Associates`;
      if (navigator.share) navigator.share({ text }).catch(() => {}); else navigator.clipboard?.writeText(text).then(() => toast('Copied'));
    }
  };

  function addStep() {
    const inp = root.querySelector('[data-new-step]');
    const text = inp?.value.trim();
    if (!text) return;
    root.querySelector('[data-steps]').insertAdjacentHTML('beforeend', stepItem({ id: uid(), text, done: false }));
    inp.value = ''; inp.focus();
  }

  const onKey = (e) => { if (e.key === 'Enter' && e.target.matches('[data-new-step]')) { e.preventDefault(); addStep(); } };

  const onChange = (e) => {
    const t = e.target;
    if (t.dataset.filter) { ui[t.dataset.filter] = t.value; if (t.type !== 'search') redraw(); return; }
    if (t.dataset.taskDone) {
      const id = t.dataset.taskDone;
      store.update((st) => {
        const task = st.tasks.find((x) => x.id === id);
        if (!task) return;
        if (t.checked) { const next = completeTask(task); if (next) { st.tasks.push(next); toast(`Done. Next one due ${bsOf(next.due)}`); } }
        else { task.status = 'todo'; task.doneAt = null; task.updatedAt = Date.now(); }
      });
      setTimeout(redraw, 160); // let the tick show before the row moves
      return;
    }
    if (t.dataset.rt) { toggleRoutine(t.dataset.rt, t.checked); setTimeout(redraw, 160); return; }
    if (t.dataset.dlDone) { store.update((st) => { st.deadlineDone ||= {}; st.deadlineDone[t.dataset.dlDone] = Date.now(); }); setTimeout(redraw, 160); return; }
    if (t.dataset.req) { setClient((c) => { const r = c.reqs.find((x) => x.id === t.dataset.req); r.done = t.checked; r.doneAt = Date.now(); }); redraw(); return; }
    if (t.type === 'date' && t.id) { const lab = root.querySelector(`[data-bs-of="${t.id}"]`); if (lab) lab.textContent = t.value ? `${bsOf(t.value)} BS` : ''; }
    if (t.id === 'tf-tpl') {
      const tpl = checklistById(t.value);
      const form = t.form;
      if (tpl) {
        if (!form.title.value) form.title.value = tpl.title;
        form.repeat.value = tpl.repeat || 'none';
        form.querySelector('[data-steps]').innerHTML = tpl.steps.map((x) => stepItem({ id: uid(), text: x, done: false })).join('');
      }
    }
    if (t.id === 'cl-type' && !t.form.dataset.id) {
      const ticks = DEFAULT_TICKS[t.value] || [];
      t.form.querySelectorAll('input[name="tick"]').forEach((cb) => { cb.checked = ticks.includes(cb.value); });
    }
  };
  const onInput = (e) => {
    const t = e.target;
    if (t.dataset.filter && t.type === 'search') {
      ui[t.dataset.filter] = t.value;
      const s = store.get();
      const slot = ui.v === 'tasks' ? root.querySelector('[data-slot="list"]') : null;
      if (slot) { const tmp = document.createElement('div'); tmp.innerHTML = tasksScreen(s, new Date()); slot.innerHTML = tmp.querySelector('[data-slot="list"]').innerHTML; }
      else { body.innerHTML = screen(s); const f = body.querySelector(`[data-filter="${t.dataset.filter}"]`); f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
    }
  };

  const onSubmit = (e) => {
    const form = e.target.closest('form[data-form]');
    if (!form) return;
    e.preventDefault();
    const fd = new FormData(form);
    const kind = form.dataset.form;
    const now = Date.now();
    if (kind === 'quick') {
      const title = String(fd.get('title') || '').trim();
      if (!title) return;
      store.update((st) => st.tasks.push({ id: uid(), title, clientId: fd.get('clientId') || '', due: isoDay(), time: '', priority: 'normal', status: 'todo', assignee: '', repeat: 'none', notes: '', checklist: [], createdAt: now, updatedAt: now }));
      redraw(); root.querySelector('[data-form="quick"] input')?.focus(); toast('Added for today');
    } else if (kind === 'task') {
      const id = form.dataset.id;
      const doneIds = new Set(fd.getAll('step-done'));
      const checklist = [...form.querySelectorAll('[data-step-id]')].map((i) => ({ id: i.dataset.stepId, text: i.value.trim(), done: doneIds.has(i.dataset.stepId) })).filter((c) => c.text);
      const data = { title: String(fd.get('title')).trim(), clientId: fd.get('clientId') || '', due: fd.get('due') || '', time: fd.get('time') || '', status: fd.get('status'), priority: fd.get('priority'), assignee: String(fd.get('assignee') || '').trim(), repeat: fd.get('repeat'), notes: String(fd.get('notes') || '').trim(), checklist, updatedAt: now };
      if (!data.title) return;
      store.update((st) => {
        if (data.assignee && !(st.settings.team ||= []).includes(data.assignee)) st.settings.team.push(data.assignee);
        if (id) {
          const t = st.tasks.find((x) => x.id === id);
          const wasDone = t.status === 'done';
          Object.assign(t, data);
          if (!wasDone && data.status === 'done') { t.status = 'todo'; const next = completeTask(t); if (next) st.tasks.push(next); }
        } else {
          st.tasks.push({ id: uid(), createdAt: now, ...data });
          const tpl = checklistById(fd.get('tpl'));
          const c = tpl?.requests && st.clients.find((x) => x.id === data.clientId);
          if (c && confirm(`Add the ${tpl.requests.length} documents to request from ${c.name} to "Waiting on client"?`)) {
            c.reqs ||= [];
            for (const r of tpl.requests) if (!c.reqs.some((x) => !x.done && x.text === r)) c.reqs.push({ id: uid(), text: r, done: false, at: now });
            c.updatedAt = now;
          }
        }
      });
      closeForm(); redraw(); toast(id ? 'Saved' : 'Task added');
    } else if (kind === 'client') {
      const id = form.dataset.id;
      const g = (k) => String(fd.get(k) || '').trim();
      const data = { name: g('name'), pan: g('pan'), type: fd.get('type'), contact: g('contact'), phone: g('phone'), email: g('email'), address: g('address'), fee: g('fee'), group: g('group'), sinceFy: g('sinceFy'), notes: g('notes'), ticks: fd.getAll('tick'), updatedAt: now };
      if (!data.name) return;
      let newId = id;
      store.update((st) => {
        if (id) Object.assign(st.clients.find((x) => x.id === id), data);
        else { newId = uid(); st.clients.push({ id: newId, createdAt: now, startBs: formatBsIso({ ...adToBs(new Date()), d: 1 }), reqs: [], log: [], ...data }); }
        st.clients.sort((x, y) => x.name.localeCompare(y.name));
      });
      closeForm(); toast(id ? 'Client saved' : 'Client added');
      if (!id) location.hash = `#/work/client/${newId}`; else redraw();
    } else if (kind === 'apply') {
      const tpl = checklistById(fd.get('tpl'));
      const assignee = String(fd.get('assignee') || '').trim();
      store.update((st) => {
        st.tasks.push({ id: uid(), clientId, title: tpl.title, due: fd.get('due') || '', time: '', priority: 'normal', status: 'todo', assignee, repeat: tpl.repeat || 'none', notes: '', checklist: tpl.steps.map((x) => ({ id: uid(), text: x, done: false })), createdAt: now, updatedAt: now });
        if (fd.get('reqs') && tpl.requests) {
          const c = st.clients.find((x) => x.id === clientId);
          c.reqs ||= [];
          for (const r of tpl.requests) if (!c.reqs.some((x) => !x.done && x.text === r)) c.reqs.push({ id: uid(), text: r, done: false, at: now });
          c.updatedAt = now;
        }
        if (assignee && !(st.settings.team ||= []).includes(assignee)) st.settings.team.push(assignee);
      });
      closeForm(); redraw(); toast(`${tpl.title} added`);
    } else if (kind === 'req' || kind === 'log') {
      const text = String(fd.get('text') || '').trim();
      if (!text) return;
      setClient((c) => { (c[kind === 'req' ? 'reqs' : 'log'] ||= [])[kind === 'req' ? 'push' : 'unshift']({ id: uid(), text, done: false, at: now }); });
      redraw(); root.querySelector(`[data-form="${kind}"] input`)?.focus();
    }
  };

  root.addEventListener('click', onClick);
  root.addEventListener('change', onChange);
  root.addEventListener('input', onInput);
  root.addEventListener('keydown', onKey);
  root.addEventListener('submit', onSubmit);
  return () => {
    root.removeEventListener('click', onClick); root.removeEventListener('change', onChange); root.removeEventListener('input', onInput);
    root.removeEventListener('keydown', onKey); root.removeEventListener('submit', onSubmit);
  };
}
