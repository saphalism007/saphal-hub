import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/article.css';
import './styles/print.css';

import { renderShell, markActive, setTitle } from './components/shell.js';
import { openPalette } from './components/search.js';
import { showUpdateBanner, maybeShowWhatsNew } from './components/banners.js';
import { route, startRouter } from './router.js';
import { store } from './lib/store.js';
import { moduleById } from './config/modules.js';
import { getMeta } from './lib/content.js';
import { handleRedirect, startAutoSync } from './lib/gdrive.js';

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
route('/bills', () => import('./views/bills.js'));
route('/bills/:id', () => import('./views/bills.js'));
route('/messages', () => import('./views/messages.js'));
route('/glossary', () => import('./views/glossary.js'));
route('/comply', () => import('./views/comply.js'));
route('/ai', () => import('./views/ai.js'));
route('/learn', () => import('./views/learn.js'));
route('/links', () => import('./views/links.js'));
route('/services', () => import('./views/links.js'));
route('/settings', () => import('./views/settings.js'));
route('/versions', () => import('./views/versions.js'));
route('404', () => import('./views/notfound.js'));

const app = document.getElementById('app');
renderShell(app);
const main = document.getElementById('main');

let cleanup = null;
let renderSeq = 0;
const scrollMemory = new Map();
let lastPath = null;

startRouter(async (r) => {
  const seq = ++renderSeq;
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
  cleanup = out.mount?.(main) || null;
  const back = scrollMemory.get(r.path);
  if (!r.query.get('h')) window.scrollTo(0, out.keepScroll && back ? back : 0);
  lastPath = r.path;
});

// Cmd+K or Ctrl+K opens search everywhere; "/" too when not typing.
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
  else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) { e.preventDefault(); openPalette(); }
});
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-action="open-search"]')) openPalette();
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
    const update = registerSW({
      onNeedRefresh() { showUpdateBanner(() => update(true)); },
    });
  });
}

export { getMeta };
