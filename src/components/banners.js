// "Update available" banner (service worker) and the one time "What's new" notice.
import release from 'virtual:version';
import { store } from '../lib/store.js';
import { icon } from '../lib/icons.js';
import { esc } from '../lib/dom.js';

export function showUpdateBanner(onRefresh, live) {
  if (document.getElementById('update-banner')) return;
  const el = document.createElement('div');
  el.id = 'update-banner';
  el.className = 'banner';
  el.setAttribute('role', 'status');
  el.innerHTML = `<span>${live ? `Version ${esc(live)} is available` : 'Update available'}</span><button type="button" data-go>Update now</button><button class="icon-btn" type="button" data-x aria-label="Dismiss">${icon('X')}</button>`;
  el.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) { go.disabled = true; go.textContent = 'Updating'; onRefresh(); }
    if (e.target.closest('[data-x]')) el.remove();
  });
  document.body.appendChild(el);
}

export async function maybeShowWhatsNew() {
  const current = release.version;
  const seen = store.get().lastSeenVersion;
  if (seen === current) return;
  store.update((s) => { s.lastSeenVersion = current; });
  if (!seen) return; // first ever open
  const { default: changelog } = await import('virtual:changelog');
  const entry = changelog.entries.find((e) => e.version === current);
  if (!entry) return;
  const d = document.createElement('dialog');
  d.className = 'sheet';
  d.innerHTML = `<div class="sheet-head"><h2>What’s new in v${esc(current)}</h2><button class="icon-btn" data-x aria-label="Close">${icon('X')}</button></div>
    <div class="sheet-body">
      <div class="small muted">${esc(entry.date)}</div>
      <div class="release" style="padding-left:0"><div class="body">${entry.html.replace(/<p>/, '<p class="summary">')}</div></div>
      <p style="margin-top:var(--s-2)"><a href="#/versions" data-x>See full version history</a></p>
    </div>`;
  document.body.appendChild(d);
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-x]')) d.close(); });
  d.addEventListener('close', () => d.remove());
  d.showModal();
}
