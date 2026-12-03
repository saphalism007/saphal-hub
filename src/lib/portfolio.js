// Client portfolio and engagement tracking: one row per client with fees, billing, time, tasks and the next
// deadline; a fiscal year board of services by client with a status for each; and daily, weekly and monthly
// routines that tick off per period. Pure functions over the store state.
import { adToBs } from './nepali-date.js';
import { isoDay, bucketOf } from './work.js';
import { billTotals, fyLabel as billFy } from './bills.js';
import { buildDeadlines } from './deadlines.js';

export const SERVICES = [
  ['audit', 'Statutory audit'], ['itr', 'Income tax return'], ['vat', 'VAT returns'], ['tds', 'TDS returns'],
  ['ssf', 'Payroll and SSF'], ['ocr', 'OCR annual return'], ['books', 'Bookkeeping'], ['advisory', 'Advisory and other'],
];
export const ENG_STATUS = [
  ['', 'Not started'], ['docs', 'Documents awaited'], ['doing', 'In progress'], ['review', 'For review'],
  ['done', 'Done'], ['filed', 'Filed or delivered'], ['na', 'Not applicable'],
];
export const engId = (clientId, fy, service) => `${clientId}|${fy}|${service}`;
export const nextStatus = (cur) => { const i = ENG_STATUS.findIndex(([k]) => k === (cur || '')); return ENG_STATUS[(i + 1) % ENG_STATUS.length][0]; };
export const fyText = (start) => `${start}/${String((start + 1) % 100).padStart(2, '0')}`;
const fyOfDate = (d) => { const b = adToBs(d); return b.m >= 4 ? b.y : b.y - 1; };
const amount = (s) => { const n = parseFloat(String(s ?? '').replace(/[^\d.]/g, '')); return Number.isFinite(n) ? n : 0; };

/** Engagement status for a client, service and fiscal year start. */
export function engStatus(state, clientId, fy, service) {
  return (state.engagements || []).find((e) => e.id === engId(clientId, fyText(fy), service))?.status || '';
}

/** Portfolio rows for active clients and the totals, for the fiscal year starting in BS year fy. */
export function portfolio(state, fy, now = new Date()) {
  const label = fyText(fy);
  const dls = buildDeadlines(state, fy, now).concat(buildDeadlines(state, fy + 1, now));
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const rows = state.clients.filter((c) => !c.archived).map((c) => {
    const bills = (state.bills || []).filter((b) => b.clientId === c.id && b.date && billFy(b.date) === label).map(billTotals);
    const billed = bills.reduce((n, t) => n + t.sub, 0);
    const received = bills.reduce((n, t) => n + t.paid, 0);
    const outstanding = (state.bills || []).filter((b) => b.clientId === c.id).map(billTotals).reduce((n, t) => n + t.due, 0);
    const minutes = (state.timelogs || []).filter((l) => l.clientId === c.id && fyOfDate(new Date(l.start)) === fy).reduce((n, l) => n + l.minutes, 0);
    const open = (state.tasks || []).filter((t) => t.clientId === c.id && t.status !== 'done');
    const overdue = open.filter((t) => bucketOf(t, now) === 'overdue').length + dls.filter((d) => d.clientId === c.id && d.status === 'overdue').length;
    const next = dls.filter((d) => d.clientId === c.id && !d.done && d.dueAd >= today).sort((a, b) => a.dueAd - b.dueAd)[0] || null;
    const engs = SERVICES.map(([k]) => engStatus(state, c.id, fy, k));
    const applicable = engs.filter((x) => x && x !== 'na');
    const finished = applicable.filter((x) => x === 'done' || x === 'filed').length;
    return { c, fee: amount(c.fee), billed, received, outstanding, hours: minutes / 60, open: open.length, overdue, next, engs, progress: applicable.length ? finished / applicable.length : null };
  });
  const sum = (k) => rows.reduce((n, r) => n + (r[k] || 0), 0);
  const hours = sum('hours');
  return { rows, totals: { clients: rows.length, fee: sum('fee'), billed: sum('billed'), received: sum('received'), outstanding: sum('outstanding'), hours, perHour: hours ? sum('billed') / hours : 0, overdue: sum('overdue'), open: sum('open') } };
}

// ---------- Routines ----------

export const EVERY = [['day', 'Every day'], ['week', 'Every week'], ['month', 'Every BS month']];

/** Key of the current period: the day, the week (starting Sunday, as in Nepal), or the BS month. */
export function periodKey(every, d = new Date()) {
  if (every === 'week') { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - d.getDay()); return `w${isoDay(x)}`; }
  if (every === 'month') { const b = adToBs(d); return `m${b.y}-${String(b.m).padStart(2, '0')}`; }
  return `d${isoDay(d)}`;
}
export const routineKey = (r, d) => `${r.id}|${periodKey(r.every, d)}`;

/** Routines with this period's done flag, day first, then week, then month. */
export function routineNow(state, d = new Date()) {
  const done = state.routineDone || {};
  const order = { day: 0, week: 1, month: 2 };
  return (state.routines || []).map((r) => ({ ...r, key: routineKey(r, d), done: !!done[routineKey(r, d)] }))
    .sort((a, b) => order[a.every] - order[b.every] || (a.order || 0) - (b.order || 0));
}

export const ROUTINE_SEED = [
  ['day', 'Check bank balances and post yesterday\'s receipts and payments'],
  ['day', 'Record sales and purchase bills of the day with PAN and VAT'],
  ['day', 'Count cash and agree with the cash book'],
  ['day', 'Reply to client messages and update Waiting on clients'],
  ['week', 'Follow up overdue receivables and fee bills'],
  ['week', 'Review the week ahead: deadlines, meetings, documents to collect'],
  ['week', 'Back up the app and the working files'],
  ['month', 'Bank reconciliation for every account'],
  ['month', 'VAT, TDS and SSF reconciled with the returns, deposits made'],
  ['month', 'Payroll run and salary sheet approved'],
  ['month', 'Monthly report to the owner or the board'],
];
