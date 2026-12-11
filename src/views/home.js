import { MODULES, moduleById } from '../config/modules.js';
import { SITE } from '../config/site.js';
import { store } from '../lib/store.js';
import { articlesIn } from '../lib/content.js';
import { icon } from '../lib/icons.js';
import { esc } from '../lib/dom.js';
import { adToBs, formatBs, formatAd, fiscalYear, MONTHS_EN, MONTHS_NP } from '../lib/nepali-date.js';
import { articleList, moduleGrid, articleItem } from './_parts.js';
import { VERSION_LINE } from '../components/shell.js';
import { nextDeadlines, daysLeft } from '../lib/deadlines.js';
import { todayView } from '../lib/work.js';
import { renewalAlerts } from '../lib/renewals.js';

// The everyday tools, first thing on Home.
const HERO = [
  { href: '#/tools/calc?tab=calc', icon: 'Calculator', label: 'Calculator', sub: 'With VAT, TDS and history' },
  { href: '#/tools/date', icon: 'ArrowLeftRight', label: 'Date converter', sub: 'BS to AD, either way' },
  { href: '#/tools/calendar', icon: 'CalendarDays', label: 'Nepali calendar', sub: 'BS months with AD' },
  { href: '#/tools/calc?tab=units', icon: 'Ruler', label: 'Unit converter', sub: 'Ropani, bigha, tola and more' },
  { href: '#/tools/calc?tab=fx', icon: 'Banknote', label: 'Currency', sub: 'At NRB rates' },
  { href: '#/tools/forex', icon: 'Landmark', label: 'NRB rates', sub: 'Today, buying and selling' },
];

const QUICK = [
  { href: '#/features', icon: 'LayoutGrid', label: 'All features' },
  { href: '#/foreign', icon: 'Handshake', label: 'Foreign clients' },
  { href: '#/obsidian', icon: 'Gem', label: 'Obsidian' },
  { href: '#/excel', icon: 'FileSpreadsheet', label: 'Excel' },
  { href: '#/word', icon: 'FileType', label: 'Word' },
  { href: '#/powerpoint', icon: 'Presentation', label: 'PowerPoint' },
  { href: '#/checklists', icon: 'ClipboardList', label: 'Document checklists' },
  { href: '#/tools/business-tax', icon: 'FileSpreadsheet', label: 'Business tax' },
  { href: '#/tools/capital-gains', icon: 'Landmark', label: 'Capital gains' },
  { href: '#/tools/tax-saver', icon: 'HandCoins', label: 'Tax saver' },
  { href: '#/firm', icon: 'Building2', label: 'My Firm' },
  { href: '#/portfolio', icon: 'Briefcase', label: 'Client portfolio' },
  { href: '#/routine', icon: 'ListChecks', label: 'Routines' },
  { href: '#/audit', icon: 'ClipboardCheck', label: 'Audit files' },
  { href: '#/time', icon: 'Clock', label: 'Time' },
  { href: '#/drafts', icon: 'FileText', label: 'Drafts' },
  { href: '#/journal', icon: 'BookText', label: 'Journal entries' },
  { href: '#/books', icon: 'BookMarked', label: 'Books by industry' },
  { href: '#/standards', icon: 'BookOpenCheck', label: 'NFRS and NAS' },
  { href: '#/acts', icon: 'Scale', label: 'Acts and laws index' },
  { href: '#/fines', icon: 'Table', label: 'Penalties table' },
  { href: '#/tools/ratios', icon: 'Activity', label: 'Ratios' },
  { href: '#/tools/salary-tds', icon: 'Receipt', label: 'Salary TDS' },
  { href: '#/tools/vat-tds', icon: 'Percent', label: 'VAT and TDS' },
  { href: '#/tools/advance-tax', icon: 'Calculator', label: 'Advance tax' },
  { href: '#/tools/penalty', icon: 'Gavel', label: 'Penalty and interest' },
  { href: '#/tools/date', icon: 'ArrowLeftRight', label: 'BS and AD dates' },
  { href: '#/tools/calendar', icon: 'CalendarDays', label: 'Nepali calendar' },
  { href: '#/tools/rates', icon: 'Percent', label: 'All rates' },
  { href: '#/tools/import-cost', icon: 'Ship', label: 'Import cost' },
  { href: '#/notebook', icon: 'NotebookPen', label: 'Diary' },
  { href: '#/notebook?v=notes', icon: 'Folder', label: 'Notebook' },
  { href: '#/comply', icon: 'Route', label: 'Compliance finder' },
  { href: '#/tools/calc', icon: 'Calculator', label: 'Calculator' },
  { href: '#/tools/forex', icon: 'Banknote', label: 'NRB rates' },
  { href: '#/ai', icon: 'MessageSquareText', label: 'Ask AI' },
  { href: '#/learn', icon: 'GraduationCap', label: 'Learning hub' },
  { href: '#/links', icon: 'Link', label: 'Important links' },
  { href: '#/services', icon: 'BriefcaseBusiness', label: 'Our services' },
];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export function render() {
  const s = store.get();
  const now = new Date();
  const bs = adToBs(now);
  const upcoming = nextDeadlines(s, 6, now);
  const tv = todayView(s.tasks, now);
  const due = [...tv.overdue, ...tv.today];
  const clientOf = (id) => s.clients.find((c) => c.id === id)?.name;
  const whatsNew = articlesIn('reference', 'whats-new').slice(0, 4);

  const html = `
  <section class="hello">
    <div>
      <a class="date" href="#/tools/calendar">${esc(formatBs(bs))} BS, ${MONTHS_NP[bs.m - 1]}. ${esc(formatAd(now))} AD. FY ${esc(fiscalYear(bs))}</a>
      <h1>${greeting()}, CA Saphal</h1>
    </div>
    <button class="btn" type="button" data-action="open-search">${icon('Search')}Search the library</button>
  </section>

  <div data-slot="install-home"></div>

  <nav class="hero-tools" aria-label="Everyday tools">${HERO.map((h) => `<a href="${h.href}">${icon(h.icon)}<span class="t">${esc(h.label)}</span><span class="s">${esc(h.sub)}</span></a>`).join('')}</nav>

  ${(() => { const al = renewalAlerts(s, now); return al.length ? `<a class="card card-pad callout-verify home-alert" href="#/firm?t=renewals"><strong>${icon('Bell')} Renewals need attention</strong>${al.map((r) => `<span class="small">${esc(r.title)}: ${esc(r.dueBs)}, ${r.left < 0 ? `${-r.left} days overdue` : r.left === 0 ? 'due today' : `${r.left} days left`}</span>`).join('')}</a>` : ''; })()}
  ${s.timer ? `<a class="card card-pad home-alert" href="#/time"><strong>${icon('Clock')} Timer running</strong><span class="small">${esc(s.clients.find((c) => c.id === s.timer.clientId)?.name || 'Own work')}${s.timer.note ? `: ${esc(s.timer.note)}` : ''}, since ${esc(new Date(s.timer.start).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))}</span></a>` : ''}

  <section class="section" style="margin-top:0">
    <div class="section-head"><h2 class="section-title">Today's work</h2><a href="#/work">Open Work</a></div>
    ${due.length
      ? `<ul class="card list dl-list home-dl">${due.slice(0, 6).map((t) => `<li class="dl-row is-${tv.overdue.includes(t) ? 'overdue' : 'soon'}"><a class="grow" href="#/work?v=today" style="color:inherit;text-decoration:none"><div class="t">${esc(t.title)}</div><div class="s">${esc([clientOf(t.clientId), t.assignee].filter(Boolean).join('. ') || 'Own work')}</div></a><div class="dl-when">${tv.overdue.includes(t) ? 'Overdue' : t.time || 'Today'}</div></li>`).join('')}</ul>${due.length > 6 ? `<p class="small muted">and ${due.length - 6} more.</p>` : ''}`
      : `<div class="card card-pad"><p class="small muted">${s.tasks.length ? 'Nothing due today.' : 'Your daily task list lives in Work: add tasks for yourself or a client and they appear here on the day.'} <a href="#/work">Open Work</a></p></div>`}
  </section>

  <div class="grid-2 section">
    <section>
      <div class="section-head"><h2 class="section-title">Upcoming deadlines</h2><a href="#/deadlines">All deadlines</a></div>
      ${upcoming.length
        ? `<ul class="card list dl-list home-dl">${upcoming.map((d) => {
            const n = daysLeft(d.dueAd, now);
            const when = n < 0 ? `${-n} day${n === -1 ? '' : 's'} overdue` : n === 0 ? 'Due today' : `${n} day${n === 1 ? '' : 's'} left`;
            return `<li class="dl-row is-${d.status}"><div class="grow"><div class="t">${esc(d.title)}</div><div class="s">${d.client ? `${esc(d.client)}. ` : ''}${esc(formatBs(d.dueBs))} (${esc(formatAd(d.dueAd))})</div></div><div class="dl-when">${esc(when)}</div></li>`;
          }).join('')}</ul>`
        : `<div class="card card-pad stack"><p class="small muted">Add clients in Deadlines and tick the compliances that apply. The next due dates for FY ${esc(fiscalYear(bs))} then appear here in BS with AD dates.</p><div class="btn-row"><a class="btn" href="#/deadlines">${icon('CalendarClock')}Open Deadlines</a></div></div>`}
    </section>
    <section>
      <div class="section-head"><h2 class="section-title">Quick tools</h2><a href="#/tools">All tools</a></div>
      <div class="quick">${QUICK.map((q) => `<a href="${q.href}">${icon(q.icon)}${esc(q.label)}</a>`).join('')}</div>
    </section>
  </div>

  <div class="grid-2 section">
    <section>
      <div class="section-head"><h2 class="section-title">Recently viewed</h2></div>
      ${articleList(s.recent.slice(0, 5).map((r) => r.id), 'Articles you open will be listed here.')}
    </section>
    <section>
      <div class="section-head"><h2 class="section-title">Bookmarks</h2><a href="#/saved">All saved</a></div>
      ${articleList(s.bookmarks.slice(0, 5), 'Tap the bookmark on any article to keep it here.')}
    </section>
  </div>

  <section class="section">
    <div class="section-head"><h2 class="section-title">What’s new</h2><a href="#/m/reference">Quick Reference</a></div>
    ${whatsNew.length
      ? `<div class="card"><div class="list">${whatsNew.map((a) => articleItem(a)).join('')}</div></div>`
      : `<div class="card card-pad"><p class="small muted">Finance Act 2083 changes, IRD notices, ICAN and ASB pronouncements, and SEBON, NRB and OCR updates will be listed here, newest first, as each module is researched.</p></div>`}
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">Modules</h2><a href="#/library">Library</a></div>
    ${moduleGrid()}
  </section>

  <section class="section">
    <div class="card card-pad" style="display:flex;flex-wrap:wrap;gap:var(--s-3);align-items:center;justify-content:space-between">
      <div style="display:flex;gap:var(--s-3);align-items:center">
        <img src="icons/app-icon.svg" alt="" width="44" height="44" style="border-radius:22%" />
        <div><div style="font-weight:600">${esc(SITE.appName)}</div><div class="small muted">${esc(VERSION_LINE)}</div></div>
      </div>
      <a class="btn" href="#/versions">${icon('History')}Version history</a>
    </div>
  </section>`;
  return {
    title: 'Home', html,
    mount(root) { let off = () => {}; import('../components/install-card.js').then((m) => { off = m.mountInstall(root.querySelector('[data-slot="install-home"]'), { dismissible: true }); }); return () => off(); },
  };
}
