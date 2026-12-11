// The persistent frame: sidebar (wide screens), top bar, phone tab bar, footer.
import { MODULES } from '../config/modules.js';
import { FEATURE_GROUPS } from '../config/features.js';
import { SITE } from '../config/site.js';
import { icon } from '../lib/icons.js';
import { esc, modVars } from '../lib/dom.js';
import { formatBoth } from '../lib/nepali-date.js';
import release from 'virtual:version';

export const VERSION = release.version;
export const VERSION_LINE = `v${VERSION}${release.date ? `, updated ${release.date}` : ''}`;

const TABS = [
  { href: '#/', label: 'Home', icon: 'House', match: (p) => p === '/' },
  { href: '#/library', label: 'Library', icon: 'Library', match: (p) => /^\/(library|m\/|a\/|saved|standards|acts|glossary|links|learn|excel|word|powerpoint)/.test(p) },
  { href: '#/tools', label: 'Tools', icon: 'Wrench', match: (p) => /^\/(tools|journal|books|fines|checklists|features|foreign|ai|obsidian|services)/.test(p) },
  { href: '#/work', label: 'Work', icon: 'ListTodo', match: (p) => /^\/(work|deadlines|notebook|bills|messages|comply|time|drafts|portfolio|routine|audit|firm)/.test(p) },
  { href: '#/search', label: 'Search', icon: 'Search', match: (p) => p.startsWith('/search') },
];

const isMac = /Mac|iPhone|iPad/.test(navigator.platform) || /Mac OS/.test(navigator.userAgent);

export function renderShell(root) {
  root.innerHTML = `
    <nav class="sidebar" aria-label="Modules">
      <a class="side-brand" href="#/">
        <img src="icons/app-icon.svg" alt="" width="40" height="40" />
        <span><span class="wordmark">${esc(SITE.appName)}</span><span class="sub" style="display:block">${esc(SITE.subtitle)}</span></span>
      </a>
      <div class="side-group">
        ${sideLink('#/', 'House', 'Home', '/')}
        ${sideLink('#/features', 'LayoutGrid', 'All features', '/features')}
      </div>
      ${FEATURE_GROUPS.map((g) => `<div class="side-group"><div class="side-label">${esc(g.title)}</div>${g.items.filter((x) => x.side).map((x) => sideLink(x.href, x.icon, x.label, x.href.slice(1).split('?')[0])).join('')}</div>`).join('')}
      <div class="side-group">
        <div class="side-label">Modules</div>
        ${MODULES.map((m) => `<a class="side-link" href="#/m/${m.id}" data-path="/m/${m.id}" style="${modVars(m)}"><span class="dot mod-scope" style="${modVars(m)}"></span>${esc(shortTitle(m))}</a>`).join('')}
      </div>
      <div class="side-group">
        ${sideLink('#/settings', 'Settings', 'Settings', '/settings')}
        ${sideLink('#/versions', 'History', 'Version history', '/versions')}
      </div>
      <div class="side-foot"><a href="#/versions">${esc(VERSION_LINE)}</a><div class="tally" data-tally></div></div>
    </nav>
    <div class="main">
      <header class="topbar" id="topbar">
        <button class="back-btn" type="button" data-action="back" aria-label="Back" hidden>${icon('ChevronLeft')}<span>Back</span></button>
        <a class="topbar-brand only-phone" href="#/" aria-label="Home"><img src="icons/app-icon.svg" alt="" width="30" height="30" /></a>
        <div class="topbar-title" id="topbar-title"></div>
        <div class="topbar-actions">
          <button class="search-trigger" type="button" data-action="open-search">${icon('Search')}<span>Search the library</span><kbd>${isMac ? '⌘' : 'Ctrl'} K</kbd></button>
          <button class="icon-btn search-icon" type="button" data-action="open-search" aria-label="Search everything" title="Search everything">${icon('Search')}</button>
          <button class="icon-btn update-btn" type="button" data-action="update" aria-label="Check for update" title="Check for update">${icon('RefreshCw')}</button>
          <a class="icon-btn" href="#/tools/calc?tab=calc" data-path="/tools/calc" aria-label="Calculator" title="Calculator">${icon('Calculator')}</a>
          <a class="icon-btn" href="#/tools/calendar" data-path="/tools/calendar" aria-label="Nepali calendar" title="Nepali calendar">${icon('CalendarDays')}</a>
          <a class="icon-btn" href="#/settings" data-path="/settings" aria-label="Settings">${icon('Settings')}</a>
        </div>
      </header>
      <main id="main" tabindex="-1"></main>
      <footer class="app-footer">
        <span>${esc(SITE.appName)}, ${esc(SITE.subtitle)}</span>
        <span><a href="#/versions">${esc(VERSION_LINE)}</a> <span class="tally" data-tally></span></span>
        <span>Reference material, not professional advice.</span>
      </footer>
    </div>
    <nav class="tabbar" aria-label="Main">
      ${TABS.map((t) => `<a href="${t.href}" data-tab="${t.label}">${icon(t.icon)}<span>${t.label}</span></a>`).join('')}
    </nav>`;

  let ticking = false;
  const bar = root.querySelector('#topbar');
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { bar.classList.toggle('scrolled', window.scrollY > 4); ticking = false; });
  }, { passive: true });
}

function shortTitle(m) {
  return { afr: 'Financial Reporting', afm: 'Financial Management', cost: 'Cost and Management', penalties: 'Penalties', reference: 'Quick Reference' }[m.id] || m.title;
}

function sideLink(href, ic, label, path) {
  return `<a class="side-link" href="${href}" data-path="${path}">${icon(ic)}<span>${esc(label)}</span></a>`;
}

export function markActive(path) {
  // Only the most specific sidebar link lights up: "Calculator" rather than "All tools", and between links
  // to the same screen, the one whose ?tab= matches.
  const tab = new URLSearchParams(location.hash.split('?')[1] || '').get('tab');
  let best = null; let score = -1;
  document.querySelectorAll('.side-link').forEach((a) => {
    a.removeAttribute('aria-current');
    const p = a.dataset.path;
    const on = p === '/' ? path === '/' : path === p || path.startsWith(p + '/') || (p.startsWith('/m/') && path.startsWith('/a/' + p.slice(3) + '/'));
    if (!on) return;
    const t = new URLSearchParams(a.getAttribute('href').split('?')[1] || '').get('tab');
    const sc = p.length * 10 + (path === p ? 5 : 0) + (t ? (t === (tab || 'calc') ? 3 : -100) : 0);
    if (sc > score) { score = sc; best = a; }
  });
  best?.setAttribute('aria-current', 'page');
  document.querySelectorAll('.topbar .icon-btn[data-path]').forEach((a) => {
    if (path === a.dataset.path) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  // Keep the highlighted sidebar link in view when the sidebar is long.
  const cur = document.querySelector('.sidebar .side-link[aria-current="page"]');
  if (cur) { const sb = cur.closest('.sidebar'); const r = cur.getBoundingClientRect(); const b = sb.getBoundingClientRect(); if (r.top < b.top || r.bottom > b.bottom) cur.scrollIntoView({ block: 'nearest' }); }
  TABS.forEach((t) => {
    const a = document.querySelector(`.tabbar a[data-tab="${t.label}"]`);
    if (t.match(path)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

// Back button: shown on every screen except Home. It goes back to the previous screen in this app, or,
// when there is none (opened from a link or the home screen), to the parent screen, and from a main tab to Home.
const TOP = new Set(['/', '/library', '/tools', '/work', '/search']);
export function parentOf(path, hasQuery = false) {
  if (/^\/books\/(e|i)\//.test(path) || path === '/books/coa' || path === '/books/guide') return '/books';
  if (hasQuery && !TOP.has(path)) return path;
  if (path.startsWith('/a/')) return `/m/${path.split('/')[2]}`;
  if (path.startsWith('/m/')) return '/library';
  if (path.startsWith('/tools/')) return '/tools';
  if (path.startsWith('/excel/m/')) return '/excel?tab=mixed';
  if (path.startsWith('/excel/')) return '/excel';
  const office = /^\/(word|powerpoint)\/([fxm])\//.exec(path);
  if (office) return `/${office[1]}?tab=${{ f: 'features', x: 'catalog', m: 'recipes' }[office[2]]}`;
  const parts = path.split('/').filter(Boolean);
  return parts.length > 1 ? `/${parts.slice(0, -1).join('/')}` : '/';
}
export function setBack(path) {
  const b = document.querySelector('[data-action="back"]');
  if (!b) return;
  const show = path !== '/';
  b.hidden = !show;
  document.getElementById('topbar')?.classList.toggle('has-back', show);
}

export function setTitle(text) {
  document.getElementById('topbar-title').textContent = text || '';
  document.title = text ? `${text} | Saphal Hub` : 'Saphal Hub';
}

export const todayLine = () => formatBoth(new Date());
