// Scroll helper on every screen: a thin reading progress line under the top bar, a scroll handle on the
// right edge that can be dragged to move through a long page fast (showing the section you are in), and
// buttons to jump to the top or the bottom. Phone Safari keeps its own scrollbar thin, so this is the
// handle people can actually grab there.
import { icon } from '../lib/icons.js';

export function initScroller() {
  const host = document.createElement('div');
  host.className = 'scroller';
  host.innerHTML = `<div class="sc-progress" aria-hidden="true"><span></span></div>
    <div class="sc-track" aria-hidden="true"><div class="sc-thumb"><span class="sc-label"></span></div></div>
    <div class="sc-btns">
      <button type="button" class="sc-btn" data-sc="top" aria-label="Go to the top" title="Top">${icon('ChevronUp')}</button>
      <button type="button" class="sc-btn" data-sc="bottom" aria-label="Go to the bottom" title="Bottom">${icon('ChevronDown')}</button>
    </div>`;
  document.body.appendChild(host);
  const bar = host.querySelector('.sc-progress span');
  const track = host.querySelector('.sc-track');
  const thumb = host.querySelector('.sc-thumb');
  const label = host.querySelector('.sc-label');
  const up = host.querySelector('[data-sc="top"]');
  const down = host.querySelector('[data-sc="bottom"]');
  const topbar = document.getElementById('topbar');
  const tabbar = document.querySelector('.tabbar');

  let geo = { max: 0, trackTop: 0, trackH: 0, thumbH: 0 };
  let dragging = false; let grab = 0; let hideTimer = 0; let ticking = false;

  const measure = () => {
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight;
    const top = topbar ? topbar.getBoundingClientRect().bottom : 0;
    const tb = tabbar && getComputedStyle(tabbar).display !== 'none' ? tabbar.getBoundingClientRect().height : 0;
    host.style.setProperty('--sc-top', `${Math.max(0, top)}px`);
    host.style.setProperty('--sc-bottom', `${tb}px`);
    const trackH = vh - top - tb - 16;
    const thumbH = Math.max(44, Math.min(trackH * 0.4, trackH * (vh / docH)));
    geo = { max: Math.max(0, docH - vh), trackTop: top + 8, trackH, thumbH };
    host.classList.toggle('long', docH > vh * 2.2);
    host.classList.toggle('scrollable', docH > vh * 1.3);
    thumb.style.height = `${thumbH}px`;
  };

  // The heading of the part of the page now at the top, for the label beside the handle.
  const sectionNow = () => {
    const y = geo.trackTop + 40;
    let name = '';
    for (const h of document.querySelectorAll('#main h1, #main h2, #main .section-title')) {
      if (h.getBoundingClientRect().top <= y) name = h.textContent.trim(); else break;
    }
    return name.slice(0, 48);
  };

  const paint = () => {
    ticking = false;
    const y = window.scrollY;
    const r = geo.max ? Math.min(1, y / geo.max) : 0;
    bar.style.transform = `scaleX(${r})`;
    thumb.style.transform = `translateY(${r * (geo.trackH - geo.thumbH)}px)`;
    up.hidden = y < 500;
    down.hidden = !host.classList.contains('long') || geo.max - y < 500;
    if (dragging) label.textContent = sectionNow();
  };
  const onScroll = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(paint); }
    host.classList.add('active');
    clearTimeout(hideTimer);
    if (!dragging) hideTimer = setTimeout(() => host.classList.remove('active'), 1400);
  };

  const scrollToRatio = (clientY) => {
    const pos = Math.min(Math.max(clientY - geo.trackTop - grab, 0), geo.trackH - geo.thumbH);
    window.scrollTo({ top: (pos / (geo.trackH - geo.thumbH)) * geo.max, behavior: 'instant' });
  };
  thumb.addEventListener('pointerdown', (e) => {
    measure();
    dragging = true;
    grab = e.clientY - thumb.getBoundingClientRect().top;
    try { thumb.setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ }
    host.classList.add('active', 'dragging');
    label.textContent = sectionNow();
    e.preventDefault();
  });
  thumb.addEventListener('pointermove', (e) => { if (dragging) scrollToRatio(e.clientY); });
  const end = () => {
    if (!dragging) return;
    dragging = false;
    host.classList.remove('dragging');
    hideTimer = setTimeout(() => host.classList.remove('active'), 1400);
  };
  thumb.addEventListener('pointerup', end);
  thumb.addEventListener('pointercancel', end);

  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
  up.addEventListener('click', () => window.scrollTo({ top: 0, behavior: smooth() }));
  down.addEventListener('click', () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: smooth() }));

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); paint(); });
  // Pages change height as they load and as lists filter, so measure whenever the content changes size.
  const main = document.getElementById('main');
  if (main && 'ResizeObserver' in window) new ResizeObserver(() => { measure(); paint(); }).observe(main);
  measure(); paint();
  return { refresh: () => { measure(); paint(); } };
}

