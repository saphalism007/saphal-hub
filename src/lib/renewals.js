// Renewals and expiries for the firm and the proprietor: ICAN COP and firm renewal, ward business tax,
// the firm's own return, identity documents from the private profile, and any item the owner adds.
import { FIRM_RENEWALS } from '../config/firm.js';
import { adToBs, bsToAd, daysInBsMonth, formatBs } from './nepali-date.js';

const day = 86400000;
const midnight = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const monthEnd = (y, m) => bsToAd(y, m, daysInBsMonth(y, m));

/** Every renewal with its next due date, days left and status, soonest first. */
export function renewals(state, now = new Date()) {
  const today = midnight(now);
  const bs = adToBs(today);
  const fyEnd = bs.m >= 4 ? bs.y + 1 : bs.y; // BS year in which the current fiscal year ends (Ashadh)
  const done = state.profile?.done || {};
  const out = [];
  for (const r of FIRM_RENEWALS) {
    let due;
    if (r.annualMonth) {
      // Return for the previous year, due at the end of BS month annualMonth of the current BS year cycle.
      let y = bs.m >= 4 ? bs.y : bs.y - 1;
      due = monthEnd(y, r.annualMonth);
      if (due < today || done[`${r.key}|${iso(due)}`]) { y += 1; due = monthEnd(y, r.annualMonth); }
    } else {
      let y = fyEnd;
      due = monthEnd(y, 3);
      if (r.key === 'ican-firm' && y < 2084) { y = 2084; due = monthEnd(y, 3); } // renewed for 2083/84 already
      if (done[`${r.key}|${iso(due)}`]) due = monthEnd(y + 1, 3);
    }
    out.push({ key: r.key, title: r.title, note: r.note, link: r.link, due, source: 'firm' });
  }
  const p = state.profile?.private;
  if (p?.passport?.expiryAd) out.push({ key: 'passport', title: `Passport expiry (No. ${p.passport.number})`, note: 'Apply for renewal at the Department of Passport or the District Administration Office well before travel.', link: 'https://nepalpassport.gov.np/', due: new Date(`${p.passport.expiryAd}T00:00:00`), source: 'private' });
  for (const it of state.profile?.items || []) if (it.due) out.push({ key: `own-${it.id}`, id: it.id, title: it.title, note: it.note || '', due: new Date(`${it.due}T00:00:00`), source: 'own' });
  return out.map((x) => {
    const left = Math.round((midnight(x.due) - today) / day);
    const isDone = !!done[`${x.key}|${iso(x.due)}`];
    return { ...x, dueIso: iso(x.due), dueBs: formatBs(adToBs(x.due)), left, done: isDone, status: isDone ? 'done' : left < 0 ? 'overdue' : left <= 30 ? 'soon' : left <= 90 ? 'upcoming' : 'later' };
  }).sort((a, b) => a.due - b.due);
}

/** Items that need attention now: overdue, or due within 45 days. */
export const renewalAlerts = (state, now) => renewals(state, now).filter((r) => !r.done && r.left <= 45);
