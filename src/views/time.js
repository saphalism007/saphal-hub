// Time (#/time): one tap timer per client, manual entries, totals by client and week, and unbilled time
// turned into a fee bill at the hourly rate. Synced with the rest of the work data.
import { store } from '../lib/store.js';
import { uid, isoDay } from '../lib/work.js';
import { nextBillNo } from '../lib/bills.js';
import { adToBs, formatBs, formatAd } from '../lib/nepali-date.js';
import { esc, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { npr } from '../tools/_ui.js';
import { pageHead } from './_parts.js';

const hm = (min) => `${Math.floor(min / 60)} h ${String(Math.round(min % 60)).padStart(2, '0')} min`;
const clock = (ms) => { const s = Math.floor(ms / 1000); return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
const name = (s, id) => s.clients.find((c) => c.id === id)?.name || 'Own work';
const opts = (s, sel) => `<option value="">Own work</option>${s.clients.filter((c) => !c.archived).map((c) => `<option value="${c.id}"${c.id === sel ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}`;

export function render({ query }) {
  const s = store.get();
  const logs = [...(s.timelogs || [])].sort((a, b) => b.start - a.start);
  const rate = +s.settings.hourlyRate || 0;
  const since = Date.now() - 6 * 86400000;
  const week = logs.filter((l) => l.start >= new Date(isoDay(new Date(since))).getTime()).reduce((n, l) => n + l.minutes, 0);
  const unbilled = new Map();
  logs.filter((l) => !l.billedIn && l.clientId).forEach((l) => unbilled.set(l.clientId, (unbilled.get(l.clientId) || 0) + l.minutes));
  const byDay = new Map();
  logs.slice(0, 120).forEach((l) => { const d = isoDay(new Date(l.start)); if (!byDay.has(d)) byDay.set(d, []); byDay.get(d).push(l); });
  const t = s.timer;
  return {
    title: 'Time',
    html: `${pageHead('Time', 'Track time per client with one tap, see where the week went, and bill unbilled hours.', '<a href="#/work">Work</a>')}
      <div class="card card-pad stack tm-timer${t ? ' is-running' : ''}">
        <div class="tm-clock num" id="tm-clock">${t ? clock(Date.now() - t.start) : '00:00:00'}</div>
        <div class="row2"><div class="field"><label for="tm-c">Client</label><select class="input" id="tm-c">${opts(s, t?.clientId ?? query.get('client') ?? '')}</select></div>
          <div class="field"><label for="tm-n">Working on</label><input class="input" id="tm-n" value="${esc(t?.note || '')}" placeholder="Audit fieldwork, VAT return, meeting"></div></div>
        <button class="btn btn-primary tm-go" type="button" data-a="${t ? 'stop' : 'start'}">${icon(t ? 'Check' : 'Clock')} ${t ? 'Stop and save' : 'Start timer'}</button>
      </div>
      <div class="headline section"><div class="hl-item main"><div class="k">Last 7 days</div><div class="v num">${hm(week)}</div></div>
        <div class="hl-item"><div class="k">Unbilled, all clients</div><div class="v num">${hm([...unbilled.values()].reduce((a, b) => a + b, 0))}</div></div>
        <div class="hl-item"><div class="k">Hourly rate</div><div class="v"><input class="input num" id="tm-rate" inputmode="decimal" value="${rate || ''}" placeholder="NPR an hour" aria-label="Hourly rate"></div></div></div>
      ${unbilled.size ? `<section class="section"><div class="section-head"><h2 class="section-title">Unbilled time</h2></div><div class="card"><div class="list">${[...unbilled].map(([cid, min]) => `<div class="list-item"><span class="grow"><span class="t">${esc(name(s, cid))}</span><span class="s">${hm(min)}${rate ? `, ${npr(min / 60 * rate)} at ${npr(rate)} an hour` : ''}</span></span><button class="btn" type="button" data-bill="${cid}">${icon('Receipt')} Bill it</button></div>`).join('')}</div></div></section>` : ''}
      <details class="card card-pad section"><summary>Add time by hand</summary>
        <div class="stack" style="margin-top:var(--s-2)"><div class="row2"><div class="field"><label for="mn-c">Client</label><select class="input" id="mn-c">${opts(s, '')}</select></div>
          <div class="field"><label for="mn-d">Date</label><input class="input" type="date" id="mn-d" value="${isoDay()}"></div></div>
          <div class="row2"><div class="field"><label for="mn-h">Hours</label><input class="input num" id="mn-h" inputmode="decimal" placeholder="1.5"></div>
          <div class="field"><label for="mn-n">Note</label><input class="input" id="mn-n"></div></div>
          <button class="btn" type="button" data-a="manual">${icon('Plus')} Add</button></div></details>
      <section class="section"><div class="section-head"><h2 class="section-title">Entries</h2></div>
        ${byDay.size ? [...byDay].map(([d, list]) => `<div class="tm-day"><div class="small muted">${esc(formatBs(adToBs(new Date(`${d}T00:00:00`))))} (${esc(formatAd(new Date(`${d}T00:00:00`)))}). ${hm(list.reduce((n, l) => n + l.minutes, 0))}</div>
          <div class="card"><div class="list">${list.map((l) => `<div class="list-item"><span class="grow"><span class="t">${esc(name(s, l.clientId))}</span><span class="s">${esc(l.note || '')}${l.billedIn ? ' Billed.' : ''}</span></span><span class="num">${hm(l.minutes)}</span><button class="icon-btn" type="button" data-del="${l.id}" aria-label="Delete entry">${icon('Trash2')}</button></div>`).join('')}</div></div></div>`).join('') : '<div class="card"><div class="empty">Start the timer or add time by hand. Entries show here by day.</div></div>'}
      </section>`,
    mount(root) {
      const clockEl = root.querySelector('#tm-clock');
      const tick = setInterval(() => { const tm = store.get().timer; if (tm) clockEl.textContent = clock(Date.now() - tm.start); }, 1000);
      const redraw = () => { location.hash = `#/time?r=${Date.now() % 1000}`; };
      const onClick = (e) => {
        const a = e.target.closest('[data-a]')?.dataset.a;
        if (a === 'start') { store.update((st) => { st.timer = { clientId: root.querySelector('#tm-c').value, note: root.querySelector('#tm-n').value.trim(), start: Date.now() }; }); redraw(); }
        if (a === 'stop') {
          store.update((st) => {
            const tm = st.timer; if (!tm) return;
            const minutes = Math.max(1, Math.round((Date.now() - tm.start) / 60000));
            (st.timelogs ||= []).push({ id: uid(), clientId: root.querySelector('#tm-c').value, note: root.querySelector('#tm-n').value.trim() || tm.note, start: tm.start, minutes, updatedAt: Date.now() });
            st.timer = null;
          });
          toast('Time saved'); redraw();
        }
        if (a === 'manual') {
          const h = parseFloat(root.querySelector('#mn-h').value); const d = root.querySelector('#mn-d').value;
          if (!h || !d) { toast('Enter the hours and date'); return; }
          store.update((st) => { (st.timelogs ||= []).push({ id: uid(), clientId: root.querySelector('#mn-c').value, note: root.querySelector('#mn-n').value.trim(), start: new Date(`${d}T09:00:00`).getTime(), minutes: Math.round(h * 60), updatedAt: Date.now() }); });
          redraw();
        }
        const del = e.target.closest('[data-del]');
        if (del && confirm('Delete this time entry?')) { store.update((st) => { st.timelogs = st.timelogs.filter((l) => l.id !== del.dataset.del); st.tombstones[del.dataset.del] = Date.now(); }); redraw(); }
        const bill = e.target.closest('[data-bill]');
        if (bill) {
          const cid = bill.dataset.bill; const st0 = store.get(); const r = +st0.settings.hourlyRate || 0;
          const mine = st0.timelogs.filter((l) => l.clientId === cid && !l.billedIn);
          const min = mine.reduce((n, l) => n + l.minutes, 0);
          const id = uid(); const date = isoDay(); const now = Date.now();
          store.update((st) => {
            (st.bills ||= []).push({ id, clientId: cid, no: nextBillNo(st.bills, date), date, items: [{ id: uid(), text: `Professional services, ${hm(min)}${r ? ` at NPR ${r} an hour` : ''}`, amount: r ? String(Math.round(min / 60 * r)) : '' }], vat: true, tdsRate: 0.015, paid: 0, notes: '', createdAt: now, updatedAt: now });
            st.timelogs.forEach((l) => { if (l.clientId === cid && !l.billedIn) { l.billedIn = id; l.updatedAt = now; } });
          });
          location.hash = `#/bills/${id}`;
        }
      };
      const rateEl = root.querySelector('#tm-rate');
      const onRate = () => store.update((st) => { st.settings.hourlyRate = parseFloat(rateEl.value.replace(/,/g, '')) || 0; });
      rateEl.addEventListener('change', onRate);
      root.addEventListener('click', onClick);
      return () => { clearInterval(tick); root.removeEventListener('click', onClick); };
    },
  };
}
