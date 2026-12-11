import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/article.css';
import './styles/print.css';

import { renderShell, markActive, setTitle, setBack, parentOf } from './components/shell.js';
import { showUpdateBanner, maybeShowWhatsNew } from './components/banners.js';
import { route, startRouter, parse, allRoutes } from './router.js';
import { store } from './lib/store.js';
import { moduleById } from './config/modules.js';
import { getMeta } from './lib/content.js';
import { handleRedirect, startAutoSync } from './lib/gdrive.js';
import { addBsHints, watchBsHints } from './lib/bs-hint.js';
import './lib/install.js';

// Google sign in returns here with a token in the address; take it before the router reads the hash.
handleRedirect();

// Each view is its own chunk, loaded on first visit.
route('/', () => import('./views/home.js'));
route('/library', () => import('./views/library.js'));
route('/m/:module', () => import('./views/module.js'));
route('/a/:id*', () => import('./views/article.js'));
route('/tools', () => import('./views/tools.js'));
route('/tools/:tool', () => import('./views/tools.js'));
route('/deadlines', () => import('./views/deadlines.js'));
route('/work', () => import('./views/work.js'));
route('/work/client/:id', () => import('./views/work.js'));
route('/search', () => import('./views/search.js'));
route('/saved', () => import('./views/saved.js'));
route('/notebook', () => import('./views/notebook.js'));
route('/notebook/:id', () => import('./views/notebook.js'));
route('/firm', () => import('./views/firm.js'));
route('/time', () => import('./views/time.js'));
route('/drafts', () => import('./views/drafts.js'));
route('/portfolio', () => import('./views/portfolio.js'));
route('/routine', () => import('./views/routine.js'));
route('/audit', () => import('./views/audit.js'));
route('/audit/:id', () => import('./views/audit.js'));
route('/journal', () => import('./views/journal.js'));
route('/books', () => import('./views/books.js'));
route('/books/coa', () => import('./views/books.js'));
route('/books/guide', () => import('./views/books.js'));
route('/books/i/:id', () => import('./views/books.js'));
route('/books/e/:id', () => import('./views/books.js'));
route('/standards', () => import('./views/standards.js'));
route('/acts', () => import('./views/acts.js'));
route('/checklists', () => import('./views/checklists.js'));
route('/features', () => import('./views/features.js'));
route('/foreign', () => import('./views/foreign.js'));
route('/fines', () => import('./views/fines.js'));
route('/bills', () => import('./views/bills.js'));
route('/bills/:id', () => import('./views/bills.js'));
route('/messages', () => import('./views/messages.js'));
route('/glossary', () => import('./views/glossary.js'));
route('/excel', () => import('./views/excel.js'));
route('/excel/f/:name', () => import('./views/excel-detail.js'));
route('/excel/m/:id', () => import('./views/excel-recipe.js'));
for (const app of ['word', 'powerpoint']) {
  route(`/${app}`, () => import('./views/office.js'));
  for (const k of ['f', 'x', 'm']) route(`/${app}/${k}/:id`, () => import('./views/office.js'));
}
route('/comply', () => import('./views/comply.js'));
route('/ai', () => import('./views/ai.js'));
route('/obsidian', () => import('./views/obsidian.js'));
route('/learn', () => import('./views/learn.js'));
route('/links', () => import('./views/links.js'));
route('/services', () => import('./views/links.js'));
route('/settings', () => import('./views/settings.js'));
route('/versions', () => import('./views/versions.js'));
route('404', () => import('./views/notfound.js'));

const app = document.getElementById('app');
renderShell(app);
import('./components/scroller.js').then((m) => m.initScroller());
const main = document.getElementById('main');

let cleanup = null;
let renderSeq = 0;
const scrollMemory = new Map();
let lastPath = null;
window.addEventListener('saphal-mark', () => markActive(location.hash.slice(1).split('?')[0] || '/'));

// The screens visited since the app opened, so Back returns to the previous one. Kept in memory only:
// after a reload or a fresh launch, Back goes to the parent screen instead.
let navStack = [];
const trackNav = () => {
  const here = location.hash || '#/';
  if (navStack.length > 1 && navStack[navStack.length - 2] === here) navStack.pop();
  else if (navStack[navStack.length - 1] !== here) navStack.push(here);
  navStack = navStack.slice(-50);
};
const goUp = () => {
  const [path, q] = (location.hash.slice(1) || '/').split('?');
  navStack = [];
  location.hash = `#${parentOf(path, !!q)}`;
};
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-action="back"]')) return;
  if (navStack.length < 2) { goUp(); return; }
  const was = location.hash;
  history.back();
  // If the browser had nowhere to go back to, go to the parent screen.
  setTimeout(() => { if (location.hash === was) goUp(); }, 450);
});

startRouter(async (r) => {
  const seq = ++renderSeq;
  trackNav();
  if (lastPath) scrollMemory.set(lastPath, window.scrollY);
  const view = await (r.load || (() => import('./views/notfound.js')))();
  if (seq !== renderSeq) return;
  cleanup?.();
  cleanup = null;
  const out = await view.render({ params: r.params, query: r.query, path: r.path });
  if (seq !== renderSeq) return;
  const m = out.module ? moduleById(out.module) : null;
  main.className = m ? 'mod-scope' : '';
  main.style.cssText = m ? `--mod-light:${m.accent};--mod-dark:${m.accentDark}` : '';
  main.innerHTML = `<div class="view">${out.html}</div>`;
  setTitle(out.title);
  markActive(r.path);
  setBack(r.path);
  cleanup = out.mount?.(main) || null;
  addBsHints(main);
  if (!window.__dpWatch) { window.__dpWatch = 1; watchBsHints(); }
  const back = scrollMemory.get(r.path);
  if (!r.query.get('h')) window.scrollTo(0, out.keepScroll && back ? back : 0);
  lastPath = r.path;
});

// Cmd+K or Ctrl+K opens search everywhere; "/" too when not typing.
// Search loads on first use and is warmed while the app is idle.
const openPalette = () => import('./components/search.js').then((m) => m.openPalette());
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
  else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) { e.preventDefault(); openPalette(); }
});
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-action="open-search"]')) openPalette();
});

// Instant opening: a link starts loading its screen the moment a finger or pointer touches it (before the
// click fires), and every screen is fetched once the app is idle, so taps open with no wait.
const warm = (href) => { if (!href?.startsWith('#/')) return; const r = parse(href); r.load?.().catch(() => {}); };
const onIntent = (e) => warm(e.target.closest?.('a[href^="#/"]')?.getAttribute('href'));
document.addEventListener('pointerdown', onIntent, { passive: true });
document.addEventListener('mouseover', onIntent, { passive: true });
document.addEventListener('focusin', onIntent);
const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));
idle(() => {
  allRoutes().forEach((r, i) => setTimeout(() => r.load?.().catch(() => {}), i * 40));
  setTimeout(() => import('./components/search.js').then((m) => m.warmSearch?.()), 1500);
  setTimeout(() => import('./lib/content.js').then((m) => m.warmArticles()), 6000);
});

// Version tally with the live release, at start and whenever the app comes back to the front.
import('./lib/release.js').then(({ checkRelease, onRelease, releaseState, tallyText }) => {
  const paint = (s) => document.querySelectorAll('[data-tally]').forEach((el) => {
    el.textContent = s.status === 'tallied' ? 'Tallied with live' : s.status === 'behind' ? `v${s.live} live, refresh` : '';
    el.title = tallyText(s);
    el.dataset.status = s.status;
  });
  const upd = () => document.querySelectorAll('[data-action="update"]').forEach((b) => {
    const s = releaseState(); const on = s.status === 'behind';
    b.classList.toggle('has-update', on);
    b.setAttribute('aria-label', on ? `Update to v${s.live}` : 'Check for update'); b.title = b.getAttribute('aria-label');
  });
  paint(releaseState()); upd();
  onRelease(paint); onRelease(upd);
  // The update button in the top bar: installs the live release when it is newer, otherwise says so.
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-action="update"]'); if (!b || b.classList.contains('spin')) return;
    b.classList.add('spin');
    const s = await checkRelease();
    const { toast } = await import('./lib/dom.js');
    if (s.status === 'behind') { toast(`Updating to v${s.live}`); (await import('./lib/updater.js')).updateNow(); return; }
    b.classList.remove('spin');
    toast(s.status === 'tallied' ? `You have the latest version, v${s.local}` : s.status === 'ahead' ? `This copy v${s.local} is newer than the live site` : 'Could not reach the live site. Check the connection.');
  });
  checkRelease();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkRelease(); });
});

// Theme follows the system unless overridden in Settings.
store.subscribe((s) => {
  const t = s.settings.theme;
  if (t === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
  document.documentElement.style.setProperty('--reading-scale', s.settings.textScale || 1);
});

maybeShowWhatsNew();
startAutoSync();

// App icon badge: overdue and today's tasks (installed app, notifications allowed).
const badge = () => {
  if (!navigator.setAppBadge) return;
  import('./lib/work.js').then(({ todayView }) => {
    const tv = todayView(store.get().tasks);
    const n = tv.overdue.length + tv.today.length;
    (n ? navigator.setAppBadge(n) : navigator.clearAppBadge?.())?.catch?.(() => {});
  });
};
store.subscribe(badge);
window.addEventListener('saphal-badge', badge);
document.addEventListener('visibilitychange', () => { if (!document.hidden) badge(); });
badge();

// Service worker: production only. Shows a quiet banner when a new version is ready.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  import('virtual:pwa-register').then(({ registerSW }) => {
    import('./lib/updater.js').then(({ setRegistration, checkForUpdate, updateNow, onWorkerReady }) => {
      const update = registerSW({
        onNeedRefresh() { onWorkerReady(() => showUpdateBanner(updateNow)); },
        onRegisteredSW(_url, r) {
          setRegistration(r, () => update(true));
          setInterval(checkForUpdate, 15 * 60 * 1000);
          document.addEventListener('visibilitychange', () => { if (!document.hidden) checkForUpdate(); });
        },
      });
      // The live site reports a newer version than this copy: offer the update even before the worker finds it.
      import('./lib/release.js').then(({ onRelease, releaseState }) => {
        const offer = (st) => { if (st.status === 'behind') showUpdateBanner(updateNow, st.live); };
        onRelease(offer); offer(releaseState());
      });
    });
  });
}

// Warm the most used screens while the device is idle, so the first tap on each opens without a wait.
const warmViews = () => [
  () => import('./views/library.js'), () => import('./views/tools.js'), () => import('./views/work.js'),
  () => import('./views/search.js'), () => import('./views/deadlines.js'), () => import('./views/article.js'),
  () => import('./views/features.js'), () => import('./views/checklists.js'), () => import('./views/foreign.js'),
].forEach((load, i) => setTimeout(() => load().catch(() => {}), 300 * i));
if ('requestIdleCallback' in window) requestIdleCallback(warmViews, { timeout: 4000 }); else setTimeout(warmViews, 2500);

export { getMeta };
