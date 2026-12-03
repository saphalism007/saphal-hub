// Popup calendar for every date in the app, BS and AD together like Hamro Patro. BS mode shows Bikram
// Sambat months with the AD date small in each day; AD mode shows Gregorian months with the BS date small.
// The calendar data is the same table the converter uses, checked against Hamro Patro (see nepali-date.js).
import {
  adToBs, bsToAd, daysInBsMonth, formatBs, formatAd, fiscalYear, MONTHS_EN, MONTHS_NP, MONTHS_AD,
  BS_START, BS_END, isVerifiedYear,
} from '../lib/nepali-date.js';
import { icon } from '../lib/icons.js';

const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WD_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_AD = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const AD_MIN = bsToAd(BS_START, 1, 1);
const AD_MAX = bsToAd(BS_END, 12, daysInBsMonth(BS_END, 12));
const day0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const MODE_KEY = 'scil.dpmode';

export const describeDate = (d) => {
  try { const b = adToBs(d); return `${formatBs(b)} BS, ${WD_LONG[d.getDay()]}. ${formatAd(d)} AD. FY ${fiscalYear(b)}`; } catch { return formatAd(d); }
};

/**
 * Open the calendar. value: Date or null. onPick(Date or null). clearable adds a Clear button.
 * Returns a promise that settles when the calendar closes.
 */
export function openDatePicker({ value = null, onPick, clearable = false, title = 'Choose a date' } = {}) {
  const today = day0(new Date());
  let sel = value ? day0(value) : null;
  let mode = 'bs';
  try { mode = localStorage.getItem(MODE_KEY) === 'ad' ? 'ad' : 'bs'; } catch { /* blocked */ }
  const start = sel || today;
  let bs = adToBs(start); let vy = bs.y; let vm = bs.m; // BS view month
  let ay = start.getFullYear(); let am = start.getMonth(); // AD view month

  const d = document.createElement('dialog');
  d.className = 'sheet dp';
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="dp-head">
      <div class="segmented" role="group" aria-label="Calendar"><button type="button" data-mode="bs">BS</button><button type="button" data-mode="ad">AD</button></div>
      <button class="icon-btn" type="button" data-x aria-label="Close">${icon('X')}</button>
    </div>
    <div class="dp-nav">
      <button class="icon-btn" type="button" data-nav="-1" aria-label="Previous month">${icon('ChevronLeft')}</button>
      <div class="dp-title" aria-live="polite"></div>
      <button class="icon-btn" type="button" data-nav="1" aria-label="Next month">${icon('ChevronRight')}</button>
    </div>
    <div class="dp-jump"><select class="input" data-j="m" aria-label="Month"></select><select class="input" data-j="y" aria-label="Year"></select></div>
    <div class="dp-grid dp-wd" aria-hidden="true">${WD.map((w, i) => `<div class="${i === 6 ? 'sat' : ''}">${w}</div>`).join('')}</div>
    <div class="dp-grid" data-days role="grid"></div>
    <div class="dp-note xsmall muted" data-note></div>
    <div class="dp-sel small" data-sel></div>
    <div class="dp-foot">
      <button class="btn" type="button" data-today>Today</button>
      ${clearable ? '<button class="btn" type="button" data-clear>Clear</button>' : ''}
      <span class="spacer"></span>
      <button class="btn btn-primary" type="button" data-ok>Done</button>
    </div>`;
  document.body.appendChild(d);
  const $ = (s) => d.querySelector(s);

  const fillJump = () => {
    const ms = $('[data-j="m"]'); const ys = $('[data-j="y"]');
    if (mode === 'bs') {
      ms.innerHTML = MONTHS_EN.map((m, i) => `<option value="${i + 1}"${i + 1 === vm ? ' selected' : ''}>${m}</option>`).join('');
      let o = ''; for (let y = BS_START; y <= BS_END; y++) o += `<option${y === vy ? ' selected' : ''}>${y}</option>`; ys.innerHTML = o;
    } else {
      ms.innerHTML = MONTHS_AD.map((m, i) => `<option value="${i}"${i === am ? ' selected' : ''}>${m}</option>`).join('');
      let o = ''; for (let y = AD_MIN.getFullYear(); y <= AD_MAX.getFullYear(); y++) o += `<option${y === ay ? ' selected' : ''}>${y}</option>`; ys.innerHTML = o;
    }
  };

  const cell = (ad, big, small, extra = '') => {
    const cls = ['dp-day', same(ad, today) ? 'today' : '', same(ad, sel) ? 'on' : '', ad.getDay() === 6 ? 'sat' : '', extra].filter(Boolean).join(' ');
    let lab = formatAd(ad); try { lab = `${formatBs(adToBs(ad))}, ${formatAd(ad)}`; } catch { /* out of range */ }
    return `<button type="button" class="${cls}" data-iso="${ad.getFullYear()}-${ad.getMonth() + 1}-${ad.getDate()}" aria-label="${lab}${same(ad, sel) ? ', selected' : ''}" aria-pressed="${same(ad, sel)}"><span class="b">${big}</span><span class="s">${small}</span></button>`;
  };

  const draw = () => {
    d.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    let cells = ''; let title = ''; let note = '';
    if (mode === 'bs') {
      const first = bsToAd(vy, vm, 1); const n = daysInBsMonth(vy, vm); const last = bsToAd(vy, vm, n);
      for (let i = 0; i < first.getDay(); i++) cells += '<div class="dp-day empty"></div>';
      for (let k = 1; k <= n; k++) {
        const ad = new Date(first.getFullYear(), first.getMonth(), first.getDate() + k - 1);
        cells += cell(ad, k, ad.getDate() === 1 || k === 1 ? `${ad.getDate()} ${SHORT_AD[ad.getMonth()]}` : ad.getDate());
      }
      const span = first.getMonth() === last.getMonth() ? `${MONTHS_AD[first.getMonth()]} ${first.getFullYear()}` : `${SHORT_AD[first.getMonth()]} ${first.getFullYear() !== last.getFullYear() ? `${first.getFullYear()} ` : ''}to ${SHORT_AD[last.getMonth()]} ${last.getFullYear()}`;
      title = `<div class="dp-t1">${MONTHS_EN[vm - 1]} ${vy} <span class="muted">${MONTHS_NP[vm - 1]}</span></div><div class="dp-t2">${span}. FY ${fiscalYear({ y: vy, m: vm })}</div>`;
      if (!isVerifiedYear(vy)) note = `BS ${vy} is outside the years checked against Hamro Patro. Confirm the date there.`;
    } else {
      const first = new Date(ay, am, 1); const n = new Date(ay, am + 1, 0).getDate();
      for (let i = 0; i < first.getDay(); i++) cells += '<div class="dp-day empty"></div>';
      for (let k = 1; k <= n; k++) {
        const ad = new Date(ay, am, k);
        let small = ''; try { const b = adToBs(ad); small = b.d === 1 || k === 1 ? `${b.d} ${MONTHS_EN[b.m - 1].slice(0, 3)}` : b.d; } catch { /* out of range */ }
        cells += cell(ad, k, small, ad < AD_MIN || ad > AD_MAX ? 'off' : '');
      }
      let sub = ''; try { const a = adToBs(first); const z = adToBs(new Date(ay, am, n)); sub = a.m === z.m ? `${MONTHS_EN[a.m - 1]} ${a.y}` : `${MONTHS_EN[a.m - 1]} to ${MONTHS_EN[z.m - 1]} ${z.y}`; } catch { /* out of range */ }
      title = `<div class="dp-t1">${MONTHS_AD[am]} ${ay}</div><div class="dp-t2">${sub}</div>`;
    }
    $('[data-days]').innerHTML = cells;
    $('.dp-title').innerHTML = title;
    $('[data-note]').textContent = note;
    $('[data-sel]').textContent = sel ? describeDate(sel) : 'No date chosen';
    fillJump();
  };

  const move = (step) => {
    if (mode === 'bs') { vm += step; if (vm < 1) { vm = 12; vy--; } if (vm > 12) { vm = 1; vy++; } vy = Math.min(BS_END, Math.max(BS_START, vy)); }
    else { am += step; if (am < 0) { am = 11; ay--; } if (am > 11) { am = 0; ay++; } }
    draw();
  };
  const showDate = (dt) => { const b = adToBs(dt); vy = b.y; vm = b.m; ay = dt.getFullYear(); am = dt.getMonth(); };

  return new Promise((resolve) => {
    let done = false;
    const finish = (pick) => { if (done) return; done = true; if (pick !== undefined) onPick?.(pick); d.close(); };
    d.addEventListener('click', (e) => {
      if (e.target === d || e.target.closest('[data-x]')) return finish();
      const m = e.target.closest('[data-mode]');
      if (m) { mode = m.dataset.mode; try { localStorage.setItem(MODE_KEY, mode); } catch { /* blocked */ } showDate(sel || (mode === 'bs' ? bsToAd(vy, vm, 1) : new Date(ay, am, 1))); return draw(); }
      const n = e.target.closest('[data-nav]'); if (n) return move(+n.dataset.nav);
      const c = e.target.closest('.dp-day[data-iso]');
      if (c && !c.classList.contains('off')) { const [y, mo, da] = c.dataset.iso.split('-').map(Number); sel = new Date(y, mo - 1, da); return finish(sel); }
      if (e.target.closest('[data-today]')) { sel = today; showDate(today); return finish(sel); }
      if (e.target.closest('[data-clear]')) return finish(null);
      if (e.target.closest('[data-ok]')) return finish(sel || undefined);
    });
    d.addEventListener('change', (e) => {
      const j = e.target.closest('[data-j]'); if (!j) return;
      if (mode === 'bs') { if (j.dataset.j === 'm') vm = +j.value; else vy = +j.value; }
      else if (j.dataset.j === 'm') am = +j.value; else ay = +j.value;
      draw();
    });
    d.addEventListener('keydown', (e) => {
      if (e.key === 'PageUp') { e.preventDefault(); move(-1); } else if (e.key === 'PageDown') { e.preventDefault(); move(1); }
    });
    d.addEventListener('close', () => { d.remove(); resolve(); });
    draw();
    d.showModal();
    (d.querySelector('.dp-day.on') || d.querySelector('.dp-day.today') || d.querySelector('[data-ok]'))?.focus();
  });
}
