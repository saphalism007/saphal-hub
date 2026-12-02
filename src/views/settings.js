import { store } from '../lib/store.js';
import { SITE } from '../config/site.js';
import { icon } from '../lib/icons.js';
import { esc, toast } from '../lib/dom.js';
import { pageHead } from './_parts.js';
import { VERSION_LINE } from '../components/shell.js';
import { adToBs, formatBsIso, formatBs, formatAd } from '../lib/nepali-date.js';
import { shareFile } from '../lib/share.js';

const seg = (name, value, options) => `<div class="segmented" role="group" data-seg="${name}">${options.map(([v, label, ic]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(value)}">${ic ? icon(ic) : ''}${label}</button>`).join('')}</div>`;

export function render() {
  const s = store.get().settings;
  const last = store.get().lastBackupAt;
  const html = `${pageHead('Settings')}
  <div class="stack" style="max-width:720px">
    <section class="card card-pad stack">
      <h2 class="section-title">Appearance</h2>
      <div class="field"><span class="label">Theme</span>${seg('theme', s.theme, [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']])}</div>
      <div class="field"><span class="label">Article text size</span>${seg('textScale', s.textScale || 1, [[0.9, 'Small'], [1, 'Default'], [1.1, 'Large'], [1.2, 'Larger'], [1.3, 'Largest']])}</div>
    </section>

    <section class="card card-pad stack">
      <h2 class="section-title">Backup and your other devices</h2>
      <p class="small">${last ? `Last backup: ${esc(formatBs(adToBs(new Date(last))))}, ${esc(formatAd(new Date(last)))}.` : 'No backup saved yet.'}</p>
      <p class="small muted">Clients, tasks, deadlines, notes, bookmarks and settings are kept on this device, and nowhere else. Save a backup to iCloud Drive or Google Drive, then load it on your other devices.</p>
      <div class="btn-row">
        <button class="btn btn-primary" data-a="export">${icon('Cloud')}Save backup</button>
        <label class="btn">${icon('Merge')}Load and combine<input type="file" accept="application/json,.json" hidden data-a="merge" /></label>
      </div>
      <ol class="small muted" style="padding-left:1.2em;display:grid;gap:4px">
        <li>On the device where you made changes, tap Save backup, then Save to Files, and pick iCloud Drive (or Google Drive) and a folder such as Saphal Hub.</li>
        <li>On another device, tap Load and combine and choose that file. Items from both devices are kept; where the same task or client was edited on both, the newer edit wins, and deletions carry over.</li>
        <li>Do this at the end of the day, or whenever you switch devices.</li>
      </ol>
      <details class="small"><summary class="muted" style="cursor:pointer;min-height:44px;display:flex;align-items:center">More options</summary>
        <div class="btn-row" style="margin-top:var(--s-2)">
          <label class="btn btn-quiet">${icon('Upload')}Replace with a backup<input type="file" accept="application/json,.json" hidden data-a="import" /></label>
          <button class="btn btn-quiet btn-danger" data-a="clear">${icon('Trash2')}Clear all data</button>
        </div>
      </details>
    </section>

    <section class="card card-pad stack">
      <h2 class="section-title">Team</h2>
      <p class="small muted">Names you assign work to. One per line.</p>
      <textarea class="input" rows="3" data-a="team">${esc((s.team || []).join('\n'))}</textarea>
    </section>

    <section class="card card-pad stack">
      <h2 class="section-title">Reminders</h2>
      <p class="small muted">Tasks and statutory due dates can be added to your Calendar from Work, with alerts the day before and on the day. Events in your iCloud calendar ring on all your Apple devices.</p>
      <p class="small muted">On iPhone and iPad (installed to the Home Screen), allow notifications to show the number of overdue and today's tasks on the app icon.</p>
      <div class="btn-row"><button class="btn" data-a="badge">${icon('Bell')}Show count on the app icon</button></div>
    </section>

    <section class="card card-pad stack">
      <h2 class="section-title">Version</h2>
      <p><strong>${esc(VERSION_LINE)}</strong></p>
      <div class="btn-row"><a class="btn" href="#/versions">${icon('History')}Version history</a><button class="btn" data-a="refresh">${icon('RefreshCw')}Check for update</button></div>
    </section>

    <section class="card card-pad stack">
      <h2 class="section-title">Install on your devices</h2>
      <dl class="kv">
        <dt>iPhone, iPad</dt><dd>Open in Safari, tap Share, then Add to Home Screen.</dd>
        <dt>Mac</dt><dd>Open in Safari, choose File, then Add to Dock.</dd>
      </dl>
      <p class="xsmall muted">After the first visit the whole library, including search, works offline.</p>
    </section>

    <section class="card card-pad stack">
      <h2 class="section-title">About</h2>
      <div style="display:flex;gap:var(--s-3);align-items:center"><img src="logo.svg" alt="" width="48" height="48" />
        <div><div style="font-weight:600">${esc(SITE.appName)}</div><div class="small muted">${esc(SITE.firmLong)}, ${esc(SITE.city)}</div></div></div>
      <p class="small"><a href="${SITE.website}" target="_blank" rel="noopener">${esc(SITE.websiteLabel)}</a></p>
      <p class="xsmall muted">${esc(SITE.disclaimer)}</p>
    </section>
  </div>`;

  return {
    title: 'Settings',
    html,
    mount(root) {
      root.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-seg] button');
        if (b) {
          const name = b.parentElement.dataset.seg;
          const v = name === 'textScale' ? +b.dataset.v : b.dataset.v;
          store.setting(name, v);
          b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          return;
        }
        const a = e.target.closest('[data-a]')?.dataset.a;
        if (a === 'export') {
          const r = await shareFile(`saphal-hub-backup-${formatBsIso(adToBs(new Date()))}.json`, 'application/json', store.exportJson(), 'Saphal Hub backup');
          if (r !== 'cancelled') { store.markBackup(); toast(r === 'shared' ? 'Backup saved' : 'Backup downloaded'); }
        } else if (a === 'badge') {
          if (!('Notification' in window)) { toast('Install the app to the Home Screen first'); return; }
          const p = await Notification.requestPermission();
          toast(p === 'granted' ? 'The app icon will show the count' : 'Notifications were not allowed');
          window.dispatchEvent(new Event('saphal-badge'));
        } else if (a === 'clear') {
          if (confirm('Clear all bookmarks, notes, highlights, clients, deadlines and settings on this device? Export a backup first if you may need them.')) { store.clear(); toast('Data cleared'); }
        } else if (a === 'refresh') {
          const reg = await navigator.serviceWorker?.getRegistration();
          if (reg) { await reg.update(); toast(reg.waiting ? 'Update ready' : 'You have the latest version'); } else toast('Updates work once installed from the live site');
        }
      });
      root.querySelector('[data-a="team"]').addEventListener('change', (e) => {
        store.setting('team', [...new Set(e.target.value.split('\n').map((x) => x.trim()).filter(Boolean))]);
        toast('Team saved');
      });
      root.querySelector('[data-a="merge"]').addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try { store.mergeJson(await file.text()); toast('Combined with this device'); } catch (err) { toast(err.message || 'Could not read that file'); }
        e.target.value = '';
      });
      root.querySelector('[data-a="import"]').addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          if (!confirm('Importing replaces the data on this device with the backup. Continue?')) return;
          store.importJson(await file.text());
          toast('Backup imported');
        } catch (err) { toast(err.message || 'Could not read that file'); }
        e.target.value = '';
      });
    },
  };
}
