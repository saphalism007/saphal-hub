import { icon } from '../lib/icons.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { SITE } from '../config/site.js';
import {
  adToBs, bsToAd, daysInBsMonth, fiscalYear, formatAd, formatBs, MONTHS_EN, MONTHS_NP,
  BS_START, BS_END, isVerifiedYear, VERIFIED_FROM, VERIFIED_UNTIL,
} from '../lib/nepali-date.js';
import { pageHead } from './_parts.js';

const TOOLS = [
  { id: 'salary-tds', icon: 'Receipt', title: 'Salary TDS, FY 2083/84', blurb: 'Individual and couple, SSF and non SSF, monthly and annual.', ready: true },
  { id: 'payroll', icon: 'Users', title: 'Payroll, SSF and non SSF', blurb: 'Salary structure, tax, 12 month salary sheet and deposit dates.', ready: true },
  { id: 'advance-tax', icon: 'Calculator', title: 'Advance tax, Section 94', blurb: 'Installments with interest on shortfall.', ready: true },
  { id: 'penalty', icon: 'Gavel', title: 'Penalty and interest', blurb: 'Pick any provision, enter amount and dates.', ready: true },
  { id: 'vat-tds', icon: 'Percent', title: 'VAT and TDS', blurb: 'VAT inclusive and exclusive, every TDS type.', ready: true },
  { id: 'gratuity', icon: 'PiggyBank', title: 'Gratuity and leave encashment', blurb: 'Labour Act 2074, SSF and NAS 19.', ready: true },
  { id: 'depreciation', icon: 'Layers', title: 'Depreciation by pool', blurb: 'Schedule 2 of the Income Tax Act 2058.', ready: true },
  { id: 'ocr-fee', icon: 'Building2', title: 'Company registration and OCR fees', blurb: 'By authorised capital.', ready: true },
  { id: 'date', icon: 'ArrowLeftRight', title: 'BS and AD date converter', blurb: 'Either way, with the weekday, days between two dates and the date after any number of days.', ready: true },
  { id: 'calendar', icon: 'CalendarDays', title: 'Nepali calendar', blurb: 'BS months with AD dates, any year from 2000 to 2099.', ready: true },
  { id: 'finance', icon: 'TrendingUp', title: 'AFM and Cost calculators', blurb: 'NPV, IRR, WACC, EOQ, break even.', ready: true },
];

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEKDAYS_NP = ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'];
const WD_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const projectedNote = (y) => isVerifiedYear(y) ? '' :
  `<div class="callout callout-verify"><p class="callout-title">Projected year</p><p class="small">BS ${y} has not been checked month by month against Hamro Patro (checked range: ${VERIFIED_FROM} to ${VERIFIED_UNTIL}). Confirm on <a href="https://www.hamropatro.com/calendar/${y}/1/" target="_blank" rel="noopener">Hamro Patro</a> before relying on it.</p></div>`;

// Calculators live in src/tools/<id>.js and load only when opened.
const LOADERS = {
  'salary-tds': () => import('../tools/salary-tds.js'),
  payroll: () => import('../tools/payroll.js'),
  'advance-tax': () => import('../tools/advance-tax.js'),
  penalty: () => import('../tools/penalty.js'),
  'vat-tds': () => import('../tools/vat-tds.js'),
  gratuity: () => import('../tools/gratuity.js'),
  depreciation: () => import('../tools/depreciation.js'),
  'ocr-fee': () => import('../tools/ocr-fee.js'),
  finance: () => import('../tools/finance.js'),
};

export async function render({ params }) {
  if (LOADERS[params.tool]) {
    try { return (await LOADERS[params.tool]()).render(); } catch (e) { if (!/Failed to fetch|Unknown variable|does not provide|Cannot find/.test(String(e))) throw e; }
  }
  if (params.tool === 'date') return dateTool();
  if (params.tool === 'calendar') return calendarTool();
  if (params.tool) {
    const t = TOOLS.find((x) => x.id === params.tool);
    if (!t) return import('./notfound.js').then((v) => v.render());
    return {
      title: t.title,
      html: `${pageHead(t.title, esc(t.blurb), '<a href="#/tools">Tools</a>')}
        <div class="card card-pad"><p class="small muted">This calculator is built in Phase ${t.phase}, with every rate researched from the official source and kept in one rates file with its source and date. It will show the working step by step, with Copy result and Print buttons.</p></div>`,
    };
  }
  return {
    title: 'Tools',
    html: `${pageHead('Tools', 'Nepal calculators with step by step working. Every rate will be sourced and dated.')}
      <div class="grid">${TOOLS.map((t) => `<a class="card mod-card" href="#/tools/${t.id}">
        <div class="mod-card-head"><span class="mod-icon">${icon(t.icon)}</span><h3>${esc(t.title)}</h3></div>
        <p>${esc(t.blurb)}</p>
        <div class="meta">${t.ready ? 'Ready' : `Arrives in Phase ${t.phase}`}</div></a>`).join('')}</div>`,
  };
}

// ---------- Date converter ----------

function yearOptions(sel) {
  let o = '';
  for (let y = BS_START; y <= BS_END; y++) o += `<option value="${y}"${y === sel ? ' selected' : ''}>${y}</option>`;
  return o;
}
const monthOptions = (sel) => MONTHS_EN.map((m, i) => `<option value="${i + 1}"${i + 1 === sel ? ' selected' : ''}>${i + 1}. ${m}</option>`).join('');
const dayOptions = (y, m, sel) => Array.from({ length: daysInBsMonth(y, m) }, (_, i) => `<option${i + 1 === sel ? ' selected' : ''}>${i + 1}</option>`).join('');

function describe(ad, bs) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const diff = Math.round((ad - today) / 86400000);
  const rel = diff === 0 ? 'Today' : diff > 0 ? `${diff} day${diff === 1 ? '' : 's'} from today` : `${-diff} day${diff === -1 ? '' : 's'} ago`;
  return `<dl class="kv" style="margin-top:var(--s-4)">
    <dt>BS</dt><dd><strong>${esc(formatBs(bs))}</strong> (${MONTHS_NP[bs.m - 1]})</dd>
    <dt>AD</dt><dd><strong>${esc(formatAd(ad))}</strong></dd>
    <dt>Day</dt><dd>${WEEKDAYS[ad.getDay()]} (${WEEKDAYS_NP[ad.getDay()]})</dd>
    <dt>Fiscal year</dt><dd>FY ${fiscalYear(bs)}</dd>
    <dt>From today</dt><dd>${rel}</dd>
  </dl>${projectedNote(bs.y)}`;
}

function pairPicker(k, bs) {
  return `<div class="stack" data-pair="${k}" style="gap:var(--s-2)">
    <div class="segmented" role="group"><button type="button" data-mode="bs" aria-pressed="true">BS</button><button type="button" data-mode="ad" aria-pressed="false">AD</button></div>
    <div class="pair-bs" style="display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:var(--s-2)">
      <select id="${k}-y" class="input" aria-label="BS year">${yearOptions(bs.y)}</select>
      <select id="${k}-m" class="input" aria-label="BS month">${monthOptions(bs.m)}</select>
      <select id="${k}-d" class="input" aria-label="BS day">${dayOptions(bs.y, bs.m, bs.d)}</select>
    </div>
    <div class="pair-ad" hidden><input id="${k}-ad" class="input" type="date" value="${iso(new Date())}" aria-label="AD date" /></div>
  </div>`;
}

function dateTool() {
  const now = new Date();
  const bs = adToBs(now);
  const html = `${pageHead('BS and AD date converter', 'Convert either way. The calendar data is checked against Hamro Patro, the reference for Nepali dates.', '<a href="#/tools">Tools</a>')}
  <div class="grid-2">
    <section class="card card-pad">
      <h2 class="section-title" style="margin-bottom:var(--s-3)">AD to BS</h2>
      <div class="field"><label for="ad-in">AD date</label><input id="ad-in" class="input" type="date" value="${iso(now)}" min="1943-04-14" max="2043-04-13" /></div>
      <div id="ad-out"></div>
      <div class="btn-row" style="margin-top:var(--s-4)"><button class="btn" data-copy="ad">${icon('Copy')}Copy result</button></div>
    </section>
    <section class="card card-pad">
      <h2 class="section-title" style="margin-bottom:var(--s-3)">BS to AD</h2>
      <div style="display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:var(--s-2)">
        <div class="field"><label for="bs-y">Year</label><select id="bs-y" class="input">${yearOptions(bs.y)}</select></div>
        <div class="field"><label for="bs-m">Month</label><select id="bs-m" class="input">${monthOptions(bs.m)}</select></div>
        <div class="field"><label for="bs-d">Day</label><select id="bs-d" class="input">${dayOptions(bs.y, bs.m, bs.d)}</select></div>
      </div>
      <div id="bs-out"></div>
      <div class="btn-row" style="margin-top:var(--s-4)"><button class="btn" data-copy="bs">${icon('Copy')}Copy result</button><a class="btn" href="#/tools/calendar">${icon('CalendarDays')}Open calendar</a></div>
    </section>
  </div>
  <section class="card card-pad section">
    <h2 class="section-title" style="margin-bottom:var(--s-2)">Days between two dates, and the date after a number of days</h2>
    <p class="small muted" style="margin-bottom:var(--s-3)">Useful for limitation periods: appeals, objections, notice periods and filing windows. Pick each date in BS or AD.</p>
    <div class="grid-2">
      <div class="stack">
        <div class="field"><span class="label">From</span>${pairPicker('f', bs)}</div>
        <div class="field"><span class="label">To</span>${pairPicker('t', bs)}</div>
        <div id="span-out"></div>
      </div>
      <div class="stack">
        <div class="field"><label for="add-n">Number of days after the From date</label><input id="add-n" class="input" inputmode="numeric" value="35" /></div>
        <label class="checkline"><input type="checkbox" id="add-sub" /> <span>Count backwards (days before)</span></label>
        <div id="add-out"></div>
      </div>
    </div>
  </section>
  <p class="xsmall muted" style="margin-top:var(--s-4)">Range: BS 2000 to 2099 (AD 1943 to 2043). Checked month by month against Hamro Patro for BS ${VERIFIED_FROM} to ${VERIFIED_UNTIL}.</p>`;

  return {
    title: 'Date converter',
    html,
    mount(root) {
      const $ = (s) => root.querySelector(s);
      let adText = '', bsText = '';
      const fromAd = () => {
        const v = $('#ad-in').value;
        if (!v) return;
        try {
          const ad = new Date(v + 'T00:00:00');
          const b = adToBs(ad);
          $('#ad-out').innerHTML = describe(ad, b);
          adText = `${formatAd(ad)} AD = ${formatBs(b)} BS (${WEEKDAYS[ad.getDay()]})`;
        } catch (e) { $('#ad-out').innerHTML = `<p class="small" style="color:var(--bad);margin-top:var(--s-3)">${esc(e.message)}</p>`; }
      };
      const fromBs = (refreshDays) => {
        const y = +$('#bs-y').value, m = +$('#bs-m').value;
        if (refreshDays) { const d = Math.min(+$('#bs-d').value, daysInBsMonth(y, m)); $('#bs-d').innerHTML = dayOptions(y, m, d); }
        const d = +$('#bs-d').value;
        const ad = bsToAd(y, m, d);
        $('#bs-out').innerHTML = describe(ad, { y, m, d });
        bsText = `${formatBs({ y, m, d })} BS = ${formatAd(ad)} AD (${WEEKDAYS[ad.getDay()]})`;
      };
      $('#ad-in').addEventListener('input', fromAd);
      $('#bs-y').addEventListener('change', () => fromBs(true));
      $('#bs-m').addEventListener('change', () => fromBs(true));
      $('#bs-d').addEventListener('change', () => fromBs(false));
      root.addEventListener('click', async (e) => {
        const c = e.target.closest('[data-copy]')?.dataset.copy;
        if (c && (await copyText(c === 'ad' ? adText : bsText))) toast('Copied');
      });
      // Days between and add days.
      const readPair = (k) => {
        const mode = root.querySelector(`[data-pair="${k}"] [data-mode][aria-pressed="true"]`).dataset.mode;
        if (mode === 'ad') { const v = $(`#${k}-ad`).value; return v ? new Date(v + 'T00:00:00') : null; }
        const y = +$(`#${k}-y`).value, m = +$(`#${k}-m`).value;
        const max = daysInBsMonth(y, m);
        const dSel = $(`#${k}-d`);
        if (dSel.options.length !== max) dSel.innerHTML = dayOptions(y, m, Math.min(+dSel.value || 1, max));
        return bsToAd(y, m, +dSel.value);
      };
      const label = (ad) => `${formatBs(adToBs(ad))} BS, ${formatAd(ad)} AD, ${WEEKDAYS[ad.getDay()]}`;
      const span = () => {
        try {
          const a = readPair('f'), b = readPair('t');
          if (!a || !b) return;
          const n = Math.round((b - a) / 86400000);
          const abs = Math.abs(n);
          $('#span-out').innerHTML = `<dl class="kv"><dt>From</dt><dd>${esc(label(a))}</dd><dt>To</dt><dd>${esc(label(b))}</dd>
            <dt>Days between</dt><dd><strong>${abs} day${abs === 1 ? '' : 's'}</strong>${n < 0 ? ' (To is before From)' : ''}</dd>
            <dt>Counting both dates</dt><dd>${abs + 1} days</dd><dt>Weeks</dt><dd>${Math.floor(abs / 7)} weeks and ${abs % 7} day${abs % 7 === 1 ? '' : 's'}</dd></dl>`;
          const k = parseInt(String($('#add-n').value).replace(/[^0-9]/g, ''), 10) || 0;
          const sign = $('#add-sub').checked ? -1 : 1;
          const r = new Date(a.getFullYear(), a.getMonth(), a.getDate() + sign * k);
          $('#add-out').innerHTML = `<dl class="kv"><dt>${sign < 0 ? `${k} days before` : `${k} days after`}</dt><dd><strong>${esc(formatBs(adToBs(r)))} BS</strong></dd><dt>AD</dt><dd>${esc(formatAd(r))}</dd><dt>Day</dt><dd>${WEEKDAYS[r.getDay()]} (${WEEKDAYS_NP[r.getDay()]})${r.getDay() === 6 ? '. Saturday is a holiday; check whether the period runs to the next working day.' : ''}</dd></dl>`;
        } catch (e) { $('#span-out').innerHTML = `<p class="small" style="color:var(--bad)">${esc(e.message)}</p>`; }
      };
      root.querySelectorAll('[data-pair]').forEach((box) => {
        box.addEventListener('click', (e) => {
          const b = e.target.closest('[data-mode]'); if (!b) return;
          box.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          box.querySelector('.pair-bs').hidden = b.dataset.mode !== 'bs';
          box.querySelector('.pair-ad').hidden = b.dataset.mode !== 'ad';
          span();
        });
        box.addEventListener('change', span); box.addEventListener('input', span);
      });
      $('#add-n').addEventListener('input', span); $('#add-sub').addEventListener('change', span);
      fromAd(); fromBs(false); span();
    },
  };
}

// ---------- Calendar ----------

function monthGrid(y, m) {
  const first = bsToAd(y, m, 1);
  const days = daysInBsMonth(y, m);
  const todayIso = iso(new Date());
  const lead = first.getDay();
  let cells = '';
  for (let i = 0; i < lead; i++) cells += '<div class="cal-cell empty" aria-hidden="true"></div>';
  for (let d = 1; d <= days; d++) {
    const ad = new Date(first.getFullYear(), first.getMonth(), first.getDate() + d - 1);
    const isToday = iso(ad) === todayIso;
    const sat = ad.getDay() === 6;
    const adLabel = ad.getDate() === 1 || d === 1 ? `${ad.getDate()} ${MONTHS_SHORT[ad.getMonth()]}` : String(ad.getDate());
    cells += `<div class="cal-cell${isToday ? ' today' : ''}${sat ? ' sat' : ''}" aria-label="${d} ${MONTHS_EN[m - 1]} ${y}, ${formatAd(ad)}${isToday ? ', today' : ''}">
      <span class="bs">${d}</span><span class="ad">${adLabel}</span></div>`;
  }
  const last = bsToAd(y, m, days);
  return { cells, first, last };
}
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function calendarTool() {
  const t = adToBs(new Date());
  const html = `${pageHead('Nepali calendar', 'Bikram Sambat months with AD dates. Saturdays are marked; public holidays are not shown, so check Hamro Patro for those.', '<a href="#/tools">Tools</a>')}
  <section class="card card-pad cal">
    <div class="cal-head">
      <button class="icon-btn" data-nav="-1" aria-label="Previous month">${icon('ChevronLeft')}</button>
      <div class="cal-title" aria-live="polite"></div>
      <button class="icon-btn" data-nav="1" aria-label="Next month">${icon('ChevronRight')}</button>
    </div>
    <div class="cal-controls">
      <select class="input" id="cal-y" aria-label="Year">${yearOptions(t.y)}</select>
      <select class="input" id="cal-m" aria-label="Month">${monthOptions(t.m)}</select>
      <button class="btn" data-today>Today</button>
    </div>
    <div class="cal-grid cal-wd" aria-hidden="true">${WD_SHORT.map((w, i) => `<div class="${i === 6 ? 'sat' : ''}">${w}</div>`).join('')}</div>
    <div class="cal-grid" id="cal-days" role="grid"></div>
    <div id="cal-note"></div>
    <div class="btn-row no-print" style="margin-top:var(--s-4)">
      <a class="btn" id="cal-hp" target="_blank" rel="noopener">${icon('ExternalLink')}Open this month on Hamro Patro</a>
      <button class="btn" data-print>${icon('Printer')}Print month</button>
    </div>
  </section>
  <div class="print-foot">${esc(SITE.firmLong)}. Calendar data checked against Hamro Patro for BS ${VERIFIED_FROM} to ${VERIFIED_UNTIL}.</div>`;

  return {
    title: 'Nepali calendar',
    html,
    mount(root) {
      let y = t.y, m = t.m;
      const $ = (s) => root.querySelector(s);
      const draw = () => {
        const { cells, first, last } = monthGrid(y, m);
        $('#cal-days').innerHTML = cells;
        const adSpan = first.getMonth() === last.getMonth()
          ? `${MONTHS_SHORT[first.getMonth()]} ${first.getFullYear()}`
          : `${MONTHS_SHORT[first.getMonth()]}${first.getFullYear() !== last.getFullYear() ? ' ' + first.getFullYear() : ''} to ${MONTHS_SHORT[last.getMonth()]} ${last.getFullYear()}`;
        $('.cal-title').innerHTML = `<div class="cal-bs">${MONTHS_EN[m - 1]} ${y} <span class="muted" style="font-weight:400">${MONTHS_NP[m - 1]}</span></div><div class="cal-ad">${adSpan}. FY ${fiscalYear({ y, m })}</div>`;
        $('#cal-y').value = y; $('#cal-m').value = m;
        $('#cal-note').innerHTML = projectedNote(y);
        $('#cal-hp').href = `https://www.hamropatro.com/calendar/${y}/${m}/`;
      };
      const move = (delta) => {
        m += delta;
        if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; }
        y = Math.max(BS_START, Math.min(BS_END, y));
        draw();
      };
      root.addEventListener('click', (e) => {
        const n = e.target.closest('[data-nav]');
        if (n) move(+n.dataset.nav);
        if (e.target.closest('[data-today]')) { y = t.y; m = t.m; draw(); }
        if (e.target.closest('[data-print]')) window.print();
      });
      $('#cal-y').addEventListener('change', (e) => { y = +e.target.value; draw(); });
      $('#cal-m').addEventListener('change', (e) => { m = +e.target.value; draw(); });
      // Swipe between months on touch screens.
      let x0 = null;
      const grid = $('#cal-days');
      grid.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      grid.addEventListener('touchend', (e) => {
        if (x0 == null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
        x0 = null;
      });
      const onKey = (e) => {
        if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) return;
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      };
      document.addEventListener('keydown', onKey);
      draw();
      return () => document.removeEventListener('keydown', onKey);
    },
  };
}
export { reduced };
