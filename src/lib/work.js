// Work Hub logic: tasks, repeats, the Today list, calendar (.ics) export and backup merging.
// Pure functions, shared by the Work view, Home, Settings and the tests.
import { adToBs, bsToAd, daysInBsMonth } from './nepali-date.js';

export const PRIORITIES = [['high', 'High'], ['normal', 'Normal'], ['low', 'Low']];
export const STATUSES = [['todo', 'To do'], ['doing', 'In progress'], ['waiting', 'Waiting on client'], ['review', 'For review'], ['done', 'Done']];
export const REPEATS = [['none', 'Does not repeat'], ['daily', 'Every day'], ['weekly', 'Every week'], ['monthly', 'Every BS month, same date'], ['quarterly', 'Every 3 BS months'], ['yearly', 'Every BS year, same date']];

export const uid = () => (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`).replace(/-/g, '').slice(0, 14);

/** 'YYYY-MM-DD' for a local date. */
export const isoDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** Local Date at midnight from 'YYYY-MM-DD'. */
export const fromIso = (s) => { const [y, m, d] = String(s).split('-').map(Number); return y ? new Date(y, m - 1, d) : null; };
export const dayDiff = (iso, today = new Date()) => {
  const a = fromIso(iso); if (!a) return null;
  const b = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((a - b) / 86400000);
};

/** Bucket of an open task relative to today: overdue, today, soon (7 days), later, none. */
export function bucketOf(task, today = new Date()) {
  if (task.status === 'done') return 'done';
  if (!task.due) return 'none';
  const n = dayDiff(task.due, today);
  return n < 0 ? 'overdue' : n === 0 ? 'today' : n <= 7 ? 'soon' : 'later';
}

const PRI = { high: 0, normal: 1, low: 2 };
export const sortTasks = (list) => [...list].sort((a, b) =>
  (a.due || '9999').localeCompare(b.due || '9999') || (PRI[a.priority] ?? 1) - (PRI[b.priority] ?? 1) || (a.time || '').localeCompare(b.time || '') || a.title.localeCompare(b.title));

/** Next due date for a repeating task, as 'YYYY-MM-DD'. Monthly and yearly keep the BS day, capped at the month length. */
export function nextDue(iso, repeat) {
  const d = fromIso(iso);
  if (!d || !repeat || repeat === 'none') return null;
  if (repeat === 'daily') return isoDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1));
  if (repeat === 'weekly') return isoDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7));
  const bs = adToBs(d);
  let { y, m } = bs;
  const step = repeat === 'monthly' ? 1 : repeat === 'quarterly' ? 3 : 12;
  m += step;
  while (m > 12) { m -= 12; y += 1; }
  const day = Math.min(bs.d, daysInBsMonth(y, m) || 30);
  return isoDay(bsToAd(y, m, day));
}

/** Mark a task done. Returns the follow up occurrence for a repeating task, or null. */
export function completeTask(task, now = Date.now()) {
  task.status = 'done';
  task.doneAt = now;
  task.updatedAt = now;
  const repeat = task.repeat;
  const due = nextDue(task.due || isoDay(new Date(now)), repeat);
  if (!due) return null;
  task.repeat = 'none'; // the series moves on to the new occurrence
  const { doneAt, ...rest } = task;
  return {
    ...rest, id: uid(), due, status: 'todo', repeat, createdAt: now, updatedAt: now,
    checklist: (task.checklist || []).map((c) => ({ ...c, id: uid(), done: false })),
  };
}

/**
 * Today screen: open tasks grouped, plus waiting items.
 * Returns { overdue, today, soon, nodate, waiting, doneToday }.
 */
export function todayView(tasks, now = new Date()) {
  const open = sortTasks((tasks || []).filter((t) => t.status !== 'done'));
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return {
    overdue: open.filter((t) => bucketOf(t, now) === 'overdue'),
    today: open.filter((t) => bucketOf(t, now) === 'today'),
    soon: open.filter((t) => bucketOf(t, now) === 'soon'),
    nodate: open.filter((t) => !t.due && t.status !== 'waiting'),
    waiting: open.filter((t) => t.status === 'waiting'),
    doneToday: (tasks || []).filter((t) => t.status === 'done' && t.doneAt >= start),
  };
}

// ---------- Calendar export (.ics) ----------
// Apple Calendar, Google Calendar and Outlook all read this. Events added to an iCloud calendar
// appear on every Apple device signed in to that Apple ID, with the alerts.

const icsText = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
const fold = (line) => {
  const out = []; let s = line;
  while (s.length > 74) { out.push(s.slice(0, 74)); s = ' ' + s.slice(74); }
  out.push(s);
  return out.join('\r\n');
};
const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

/**
 * items: [{ uid, title, due: 'YYYY-MM-DD', time?: 'HH:MM', notes?, alarms?: minutes before (default: day before at 9:00 and 9:00 on the day) }]
 */
export function buildIcs(items, now = new Date()) {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Saphal and Associates//Saphal Hub//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const it of items) {
    if (!it.due) continue;
    const ymd = it.due.replace(/-/g, '');
    lines.push('BEGIN:VEVENT', `UID:${it.uid}@saphal-hub`, `DTSTAMP:${stamp(now)}`, fold(`SUMMARY:${icsText(it.title)}`));
    if (it.time) {
      const [h, mi] = it.time.split(':');
      lines.push(`DTSTART:${ymd}T${h}${mi}00`, 'DURATION:PT30M');
    } else {
      const next = new Date(fromIso(it.due).getTime() + 86400000);
      lines.push(`DTSTART;VALUE=DATE:${ymd}`, `DTEND;VALUE=DATE:${isoDay(next).replace(/-/g, '')}`, 'TRANSP:TRANSPARENT');
    }
    if (it.notes) lines.push(fold(`DESCRIPTION:${icsText(it.notes)}`));
    // Alerts: timed items 30 minutes before and the evening before; all day items at 9:00 the day before and 9:00 on the day.
    const triggers = it.time ? ['-PT30M', '-PT15H'] : ['-PT15H', 'PT9H'];
    for (const tr of triggers) lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', fold(`DESCRIPTION:${icsText(it.title)}`), `TRIGGER:${tr}`, 'END:VALARM');
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n') + '\r\n';
}

// ---------- Backup merge ----------
// Each device keeps its own copy. Merging a backup from another device combines both:
// for clients, tasks and custom deadlines the newer edit of each record wins, deletions are carried by tombstones.

const ts = (x) => x?.updatedAt || x?.createdAt || 0;

function mergeById(mine = [], theirs = [], tomb = {}) {
  const map = new Map();
  for (const x of [...mine, ...theirs]) {
    if (!x?.id) continue;
    const cur = map.get(x.id);
    if (!cur || ts(x) > ts(cur)) map.set(x.id, x);
  }
  return [...map.values()].filter((x) => !(tomb[x.id] && tomb[x.id] >= ts(x)));
}

export function mergeState(mine, theirs) {
  const tomb = { ...(theirs.tombstones || {}) };
  for (const [k, v] of Object.entries(mine.tombstones || {})) tomb[k] = Math.max(v, tomb[k] || 0);
  const out = { ...mine };
  out.tombstones = tomb;
  out.clients = mergeById(mine.clients, theirs.clients, tomb).sort((a, b) => a.name.localeCompare(b.name));
  out.tasks = mergeById(mine.tasks, theirs.tasks, tomb);
  out.deadlines = mergeById(mine.deadlines, theirs.deadlines, tomb);
  out.docs = mergeById(mine.docs, theirs.docs, tomb);
  out.bills = mergeById(mine.bills, theirs.bills, tomb);
  out.timelogs = mergeById(mine.timelogs, theirs.timelogs, tomb);
  out.engagements = mergeById(mine.engagements, theirs.engagements, tomb);
  out.routines = mergeById(mine.routines, theirs.routines, tomb);
  out.audits = mergeById(mine.audits, theirs.audits, tomb);
  out.doclists = mergeById(mine.doclists, theirs.doclists, tomb);
  // A routine tick stays unless unticked later on either device (tombstone 'rd|key').
  out.routineDone = {};
  for (const [k, v] of Object.entries({ ...(theirs.routineDone || {}), ...(mine.routineDone || {}) })) {
    const latest = Math.max(v, theirs.routineDone?.[k] || 0, mine.routineDone?.[k] || 0);
    if (!(tomb[`rd|${k}`] >= latest)) out.routineDone[k] = latest;
  }
  // Profile: the newer copy wins as a whole; renewals marked done on either device are kept.
  const pm = mine.profile || {}; const pt = theirs.profile || {};
  out.profile = { ...((pt.updatedAt || 0) > (pm.updatedAt || 0) ? pt : pm), done: { ...(pt.done || {}), ...(pm.done || {}) } };
  // A ticked deadline stays ticked unless it was unticked later on either device (tombstone 'dd|key').
  out.deadlineDone = {};
  for (const [k, v] of Object.entries({ ...(theirs.deadlineDone || {}), ...(mine.deadlineDone || {}) })) {
    const latest = Math.max(v, theirs.deadlineDone?.[k] || 0, mine.deadlineDone?.[k] || 0);
    if (!(tomb[`dd|${k}`] >= latest)) out.deadlineDone[k] = latest;
  }
  out.bookmarks = [...new Set([...(mine.bookmarks || []), ...(theirs.bookmarks || [])])];
  out.notes = { ...(theirs.notes || {}) };
  for (const [k, list] of Object.entries(mine.notes || {})) out.notes[k] = mergeById(list, out.notes[k] || [], tomb).sort((a, b) => b.at - a.at);
  out.highlights = { ...(theirs.highlights || {}) };
  for (const [k, list] of Object.entries(mine.highlights || {})) out.highlights[k] = mergeById(list, out.highlights[k] || [], tomb);
  out.settings = { ...(theirs.settings || {}), ...(mine.settings || {}), team: [...new Set([...(mine.settings?.team || []), ...(theirs.settings?.team || [])])] };
  return out;
}
