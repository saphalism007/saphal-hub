// Builds the compliance deadlines for each client from src/config/compliance.js and the BS calendar.
// Pure functions, so they run in the browser and in node tests.
import { COMPLIANCES } from '../config/compliance.js';
import { bsToAd, daysInBsMonth, adToBs, MONTHS_EN, formatBsIso } from './nepali-date.js';

const DAY = 86400000;
const nextMonth = (y, m) => (m === 12 ? [y + 1, 1] : [y, m + 1]);
const prevMonth = (y, m) => (m === 1 ? [y - 1, 12] : [y, m - 1]);
const lastDay = (y, m) => ({ y, m, d: daysInBsMonth(y, m) });
const fyYearOf = (fyStart, m) => (m >= 4 ? fyStart : fyStart + 1);
const fyLabel = (y) => `${y}/${String((y + 1) % 100).padStart(2, '0')}`;
const cmpBs = (a, b) => a.y - b.y || a.m - b.m || a.d - b.d;

export const parseBsIso = (s) => {
  const [y, m, d] = String(s || '').split('-').map(Number);
  return y && m && d ? { y, m, d } : null;
};

/** The FY start year (Shrawan) for a BS date: 2083 for any date in FY 2083/84. */
export const fyStartOf = ({ y, m }) => (m >= 4 ? y : y - 1);

/** Statutory items for one compliance in the FY starting Shrawan fyStart. */
export function itemsFor(compliance, fyStart) {
  const c = compliance;
  const out = [];
  if (c.kind === 'monthly') {
    // Periods Ashadh fyStart to Jestha fyStart+1, so every due date falls inside the FY.
    let [py, pm] = [fyStart, 3];
    for (let i = 0; i < 12; i++) {
      const [dy, dm] = nextMonth(py, pm);
      const day = Math.min(c.day, daysInBsMonth(dy, dm));
      out.push({ period: `${py}-${String(pm).padStart(2, '0')}`, periodLabel: `${MONTHS_EN[pm - 1]} ${py}`, due: { y: dy, m: dm, d: day } });
      [py, pm] = nextMonth(py, pm);
    }
  } else if (c.kind === 'instalments') {
    [[9, '1st, 40%'], [12, '2nd, 70%'], [3, '3rd, 100%']].forEach(([m, n]) => {
      const y = fyYearOf(fyStart, m);
      out.push({ period: `${fyStart}-i${m}`, periodLabel: `${n}, FY ${fyLabel(fyStart)}`, due: lastDay(y, m) });
    });
  } else if (c.kind === 'annual') {
    const y = fyYearOf(fyStart, c.month);
    out.push({ period: `${fyStart - 1}`, periodLabel: `FY ${fyLabel(fyStart - 1)}`, due: lastDay(y, c.month) });
  }
  return out;
}

/** Status of a deadline relative to today: done, overdue, soon (within 7 days), upcoming. */
export function statusOf(dueAd, done, today = new Date()) {
  if (done) return 'done';
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const days = Math.round((dueAd.getTime() - t) / DAY);
  if (days < 0) return 'overdue';
  if (days <= 7) return 'soon';
  return 'upcoming';
}

export const daysLeft = (dueAd, today = new Date()) =>
  Math.round((dueAd.getTime() - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()) / DAY);

/**
 * All deadlines in one FY for every active client, plus custom items dated inside that FY.
 * state: { clients, deadlines, deadlineDone }
 */
export function buildDeadlines(state, fyStart, today = new Date()) {
  const done = state.deadlineDone || {};
  const fyFrom = { y: fyStart, m: 4, d: 1 };
  const fyTo = lastDay(fyStart + 1, 3);
  const list = [];
  for (const client of state.clients || []) {
    if (client.archived) continue;
    const start = parseBsIso(client.startBs);
    for (const id of client.ticks || []) {
      const c = COMPLIANCES.find((x) => x.id === id);
      if (!c) continue;
      for (const it of itemsFor(c, fyStart)) {
        if (start && cmpBs(it.due, start) < 0) continue;
        const key = `${client.id}|${c.id}|${it.period}`;
        const dueAd = bsToAd(it.due.y, it.due.m, it.due.d);
        list.push({
          key, clientId: client.id, client: client.name, type: c.id, short: c.short,
          title: `${c.short}, ${it.periodLabel}`, law: c.law, target: !!c.target, verify: !!c.verify,
          dueBs: it.due, dueIso: formatBsIso(it.due), dueAd,
          done: !!done[key], status: statusOf(dueAd, !!done[key], today),
        });
      }
    }
  }
  for (const d of state.deadlines || []) {
    const due = parseBsIso(d.due);
    if (!due || cmpBs(due, fyFrom) < 0 || cmpBs(due, fyTo) > 0) continue;
    const client = (state.clients || []).find((c) => c.id === d.clientId);
    if (client?.archived) continue;
    const key = `custom|${d.id}`;
    let dueAd;
    try { dueAd = bsToAd(due.y, due.m, due.d); } catch { continue; }
    list.push({
      key, customId: d.id, clientId: d.clientId || '', client: client?.name || '', type: 'custom', short: 'Custom',
      title: d.title, law: d.notes || '', target: false, verify: false,
      dueBs: due, dueIso: formatBsIso(due), dueAd,
      done: !!done[key], status: statusOf(dueAd, !!done[key], today),
    });
  }
  return list.sort((a, b) => a.dueAd - b.dueAd || a.client.localeCompare(b.client));
}

/** Open deadlines across this FY and the next, overdue first, for the Home screen. */
export function nextDeadlines(state, limit = 6, today = new Date()) {
  const fy = fyStartOf(adToBs(today));
  const open = [...buildDeadlines(state, fy, today), ...buildDeadlines(state, fy + 1, today)].filter((d) => !d.done);
  return open.slice(0, limit);
}

export { prevMonth, fyLabel };
