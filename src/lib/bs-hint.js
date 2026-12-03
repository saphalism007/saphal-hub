// BS first everywhere: phones only offer an AD date picker, so every date field that has no BS
// readout of its own gets one under it, kept current as the date changes.
import { adToBs, formatBs } from './nepali-date.js';

const bsText = (v) => {
  if (!v) return '';
  try { const d = new Date(`${v}T00:00:00`); return `${formatBs(adToBs(d))} BS`; } catch { return ''; }
};

const needsHint = (el) => el.type === 'date' && el.parentElement?.classList.contains('field')
  && !el.parentElement.querySelector('.xsmall, [data-bs-of]');

export function addBsHints(root) {
  root.querySelectorAll('input[type="date"]').forEach((el) => {
    if (!needsHint(el)) return;
    const s = document.createElement('span');
    s.className = 'xsmall muted bs-hint';
    s.setAttribute('aria-live', 'polite');
    s.textContent = bsText(el.value);
    el.after(s);
  });
}

export function watchBsHints(doc = document) {
  const upd = (e) => {
    const el = e.target;
    if (el?.type !== 'date') return;
    const s = el.nextElementSibling;
    if (s?.classList.contains('bs-hint')) s.textContent = bsText(el.value);
  };
  doc.addEventListener('input', upd); doc.addEventListener('change', upd);
}
