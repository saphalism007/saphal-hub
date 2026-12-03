// Every date field opens the BS and AD popup calendar (src/components/datepicker.js), so no date is ever
// typed by hand. Three kinds of field are handled on every screen without changes to the screens:
//  1. AD date inputs (type="date"): the input stays in the page holding YYYY-MM-DD, so the screen's own code
//     and saved data are unchanged; a button shows the date BS first with AD after and opens the calendar.
//  2. BS text inputs marked data-bs-date ("17 Mangsir 2083", or "2083-08-17" with data-bs-date="iso").
//  3. BS day, month and year selects grouped in .bs-pick (Deadlines).
import { adToBs, bsToAd, formatBs, formatBsIso, MONTHS_EN } from './nepali-date.js';
import { icon } from './icons.js';

const SHORT_AD = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = (n) => String(n).padStart(2, '0');
const isoOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromIso = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v || '') ? new Date(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8, 10)) : null);
const fire = (el) => { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
const picker = () => import('../components/datepicker.js');

/** "17 Mangsir 2083 BS (3 Dec 2026)" */
export function labelFor(d) {
  if (!d) return '';
  try { return `${formatBs(adToBs(d))} BS (${d.getDate()} ${SHORT_AD[d.getMonth()]} ${d.getFullYear()})`; } catch { return isoOf(d); }
}

/** Parse "17 Mangsir 2083", "17 mangsir 2083 BS" or "2083-08-17" to a Date. */
export function parseBsText(t) {
  const s = String(t || '').trim();
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  if (m) { try { return bsToAd(+m[1], +m[2], +m[3]); } catch { return null; } }
  m = s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (m) {
    const i = MONTHS_EN.findIndex((x) => x.toLowerCase().startsWith(m[2].toLowerCase().slice(0, 3)));
    if (i >= 0) { try { return bsToAd(+m[3], i + 1, +m[1]); } catch { return null; } }
  }
  return null;
}

function enhanceAdInput(el) {
  el.dataset.dp = '1';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'input dp-btn';
  if (el.id) btn.id = `${el.id}-dp`;
  const lab = el.id && el.closest('form, .view, body')?.querySelector(`label[for="${el.id}"]`);
  if (lab) lab.htmlFor = btn.id;
  const paint = () => { const d = fromIso(el.value); btn.innerHTML = `${icon('CalendarDays')}<span>${d ? labelFor(d) : 'Choose a date'}</span>`; btn.classList.toggle('empty', !d); };
  // Keep the button in step when a screen sets the value in code.
  const desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  Object.defineProperty(el, 'value', { configurable: true, get() { return desc.get.call(this); }, set(v) { desc.set.call(this, v); paint(); } });
  el.classList.add('dp-native');
  el.tabIndex = -1;
  el.setAttribute('aria-hidden', 'true');
  el.after(btn);
  // Readouts the screen added for BS are now shown on the button itself.
  let n = btn.nextElementSibling;
  while (n && n.matches('span.xsmall') && (/BS|bs$/.test(n.id || '') || n.hasAttribute('data-bs-of') || n.classList.contains('bs-hint') || / BS$|^\d{1,2} [A-Z][a-z]+ \d{4}/.test(n.textContent))) { n.hidden = true; n = n.nextElementSibling; }
  btn.addEventListener('click', async () => {
    const { openDatePicker } = await picker();
    openDatePicker({
      value: fromIso(el.value), clearable: !el.required,
      onPick: (d) => { el.value = d ? isoOf(d) : ''; fire(el); },
    }).then(() => btn.focus());
  });
  paint();
}

function enhanceBsText(el) {
  el.dataset.dp = '1';
  const wrap = document.createElement('div');
  wrap.className = 'dp-text';
  el.before(wrap); wrap.append(el);
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'icon-btn dp-open'; b.setAttribute('aria-label', 'Open calendar'); b.innerHTML = icon('CalendarDays');
  wrap.append(b);
  const open = async () => {
    const { openDatePicker } = await picker();
    openDatePicker({
      value: parseBsText(el.value),
      onPick: (d) => { if (!d) return; const bs = adToBs(d); el.value = el.dataset.bsDate === 'iso' ? formatBsIso(bs) : formatBs(bs); fire(el); },
    }).then(() => el.focus());
  };
  b.addEventListener('click', open);
  el.addEventListener('click', () => { if (!el.dataset.typing) open(); });
  // After the calendar closes the field keeps focus, so typing by hand still works.
  el.addEventListener('keydown', () => { el.dataset.typing = '1'; });
  el.addEventListener('blur', () => { delete el.dataset.typing; });
}

function enhanceBsSelects(box) {
  box.dataset.dp = '1';
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'icon-btn dp-open'; b.setAttribute('aria-label', 'Open calendar'); b.innerHTML = icon('CalendarDays');
  box.append(b);
  const part = (p) => box.querySelector(`[data-part="${p}"]`);
  b.addEventListener('click', async () => {
    const { openDatePicker } = await picker();
    let cur = null; try { cur = bsToAd(+part('y').value, +part('m').value, +part('d').value); } catch { /* invalid day */ }
    openDatePicker({
      value: cur,
      onPick: (d) => {
        if (!d) return;
        const bs = adToBs(d);
        const ys = part('y');
        if (![...ys.options].some((o) => +o.value === bs.y)) ys.add(new Option(String(bs.y), String(bs.y)));
        ys.value = String(bs.y); part('m').value = String(bs.m); part('d').value = String(bs.d);
        [ys, part('m'), part('d')].forEach(fire);
      },
    });
  });
}

export function addBsHints(root) {
  root.querySelectorAll('input[type="date"]:not([data-dp])').forEach(enhanceAdInput);
  root.querySelectorAll('input[data-bs-date]:not([data-dp])').forEach(enhanceBsText);
  root.querySelectorAll('.bs-pick:not([data-dp])').forEach(enhanceBsSelects);
}

// Screens that draw a form after they open (sheets, edit forms) get the calendar too.
export function watchBsHints(doc = document) {
  let queued = false;
  new MutationObserver(() => {
    if (queued) return; queued = true;
    requestAnimationFrame(() => { queued = false; addBsHints(doc.body); });
  }).observe(doc.body, { childList: true, subtree: true });
}
