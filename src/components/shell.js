// The persistent frame: sidebar (wide screens), top bar, phone tab bar, footer.
import { MODULES } from '../config/modules.js';
import { SITE } from '../config/site.js';
import { icon } from '../lib/icons.js';
import { esc, modVars } from '../lib/dom.js';
import { formatBoth } from '../lib/nepali-date.js';
import release from 'virtual:version';

export const VERSION = release.version;
export const VERSION_LINE = `v${VERSION}${release.date ? `, updated ${release.date}` : ''}`;

const TABS = [
  { href: '#/', label: 'Home', icon: 'House', match: (p) => p === '/' },
  { href: '#/library', label: 'Library', icon: 'Library', match: (p) => /^\/(library|m\/|a\/|saved|standards|acts)/.test(p) },
  { href: '#/tools', label: 'Tools', icon: 'Wrench', match: (p) => /^\/(tools|journal|fines)/.test(p) },
  { href: '#/work', label: 'Work', icon: 'ListTodo', match: (p) => /^\/(work|deadlines|notebook|bills|messages|comply|time|drafts|portfolio|routine|audit)/.test(p) },
  { href: '#/search', label: 'Search', icon: 'Search', match: (p) => p.startsWith('/search') },
];

const isMac = /Mac|iPhone|iPad/.test(navigator.platform) || /Mac OS/.test(navigator.userAgent);

export function renderShell(root) {
  root.innerHTML = `
    <nav class="sidebar" aria-label="Modules">
      <a class="side-brand" href="#/">
        <img src="logo.svg" alt="" width="40" height="40" />
        <span><span class="wordmark">${esc(SITE.appName)}</span><span class="sub" style="display:block">${esc(SITE.subtitle)}</span></span>
      </a>
      <div class="side-group">
        ${sideLink('#/', 'House', 'Home', '/')}
        ${sideLink('#/firm', 'Building2', 'My Firm', '/firm')}
        ${sideLink('#/library', 'Library', 'Library', '/library')}
        ${sideLink('#/tools', 'Wrench', 'Tools', '/tools')}
        ${sideLink('#/journal', 'BookText', 'Journal entries', '/journal')}
        ${sideLink('#/standards', 'BookOpenCheck', 'NFRS and NAS', '/standards')}
        ${sideLink('#/acts', 'Scale', 'Acts and laws index', '/acts')}
        ${sideLink('#/fines', 'Table', 'Penalties and fines', '/fines')}
        ${sideLink('#/work', 'ListTodo', 'Work', '/work')}
        ${sideLink('#/portfolio', 'Briefcase', 'Client portfolio', '/portfolio')}
        ${sideLink('#/routine', 'ListChecks', 'Routines', '/routine')}
        ${sideLink('#/audit', 'ClipboardCheck', 'Audit files', '/audit')}
        ${sideLink('#/notebook', 'NotebookPen', 'Diary and notebook', '/notebook')}
        ${sideLink('#/time', 'Clock', 'Time', '/time')}
        ${sideLink('#/bills', 'Receipt', 'Fee bills', '/bills')}
        ${sideLink('#/drafts', 'FileText', 'Drafts and letters', '/drafts')}
        ${sideLink('#/messages', 'MessageSquareText', 'Client messages', '/messages')}
        ${sideLink('#/comply', 'Route', 'Compliance finder', '/comply')}
        ${sideLink('#/deadlines', 'CalendarClock', 'Deadlines', '/deadlines')}
        ${sideLink('#/saved', 'Bookmark', 'Bookmarks and notes', '/saved')}
        ${sideLink('#/ai', 'MessageSquareText', 'AI assistants', '/ai')}
        ${sideLink('#/learn', 'GraduationCap', 'Learning hub', '/learn')}
        ${sideLink('#/glossary', 'Languages', 'Glossary', '/glossary')}
        ${sideLink('#/links', 'Link', 'Important links', '/links')}
        ${sideLink('#/services', 'BriefcaseBusiness', 'Our services', '/services')}
      </div>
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
        <a class="topbar-brand only-phone" href="#/" aria-label="Home"><img src="logo.svg" alt="" width="30" height="30" /></a>
        <div class="topbar-title" id="topbar-title"></div>
        <div class="topbar-actions">
          <button class="search-trigger" type="button" data-action="open-search">${icon('Search')}<span>Search the library</span><kbd>${isMac ? '⌘' : 'Ctrl'} K</kbd></button>
          <a class="icon-btn only-phone" href="#/saved" aria-label="Bookmarks and notes">${icon('Bookmark')}</a>
          <a class="icon-btn" href="#/settings" aria-label="Settings">${icon('Settings')}</a>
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
  document.querySelectorAll('.side-link').forEach((a) => {
    const p = a.dataset.path;
    const on = p === '/' ? path === '/' : path === p || path.startsWith(p + '/') || (p.startsWith('/m/') && path.startsWith('/a/' + p.slice(3) + '/'));
    a.toggleAttribute('aria-current', false);
    if (on) a.setAttribute('aria-current', 'page');
  });
  TABS.forEach((t) => {
    const a = document.querySelector(`.tabbar a[data-tab="${t.label}"]`);
    if (t.match(path)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

export function setTitle(text) {
  document.getElementById('topbar-title').textContent = text || '';
  document.title = text ? `${text} | Saphal Hub` : 'Saphal Hub';
}

export const todayLine = () => formatBoth(new Date());
