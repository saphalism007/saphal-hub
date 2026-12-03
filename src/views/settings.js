import { store } from '../lib/store.js';
import { SITE } from '../config/site.js';
import { icon } from '../lib/icons.js';
import { esc, toast } from '../lib/dom.js';
import { pageHead } from './_parts.js';
import { VERSION_LINE } from '../components/shell.js';
import { adToBs, formatBsIso, formatBs, formatAd } from '../lib/nepali-date.js';
import { shareFile } from '../lib/share.js';
import * as gd from '../lib/gdrive.js';
import { timeAgo } from '../lib/dom.js';

const seg = (name, value, options) => `<div class="segmented" role="group" data-seg="${name}">${options.map(([v, label, ic]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(value)}">${ic ? icon(ic) : ''}${label}</button>`).join('')}</div>`;

const ORIGIN = 'https://saphalism007.github.io';
const REDIRECT = 'https://saphalism007.github.io/saphal-hub/';

function driveCard() {
  const st = gd.status();
  const head = `<h2 class="section-title">Sync with Google Drive</h2>`;
  if (!st.configured) {
    return `${head}
      <p class="small muted">Keeps your clients, tasks, deadlines, notes and bookmarks the same on iPhone, iPad and Mac. The data is stored in a hidden app folder in your own Google Drive that only this app can open.</p>
      <div class="field"><label for="gd-id">Google client ID</label><input class="input" id="gd-id" placeholder="123456789012-abc.apps.googleusercontent.com" autocomplete="off" autocapitalize="off" spellcheck="false" /></div>
      <div class="btn-row"><button class="btn btn-primary" data-a="gd-save-id">${icon('Check')}Save client ID</button></div>
      ${setupSteps()}`;
  }
  if (!st.connected) {
    return `${head}
      <p class="small muted">Sign in once on each device with the same Google account. After that, changes go to Drive a few seconds after you make them, and each device picks up the others' changes when you open it or come back to it.</p>
      ${st.error ? `<p class="small" style="color:var(--bad)">${esc(st.error)}</p>` : ''}
      <div class="btn-row"><button class="btn btn-primary" data-a="gd-connect">${icon('Cloud')}Connect Google Drive</button></div>
      ${store.get().settings.googleClientId ? `<details class="small"><summary class="muted" style="cursor:pointer;min-height:44px;display:flex;align-items:center">Client ID</summary><p class="xsmall muted" style="word-break:break-all">${esc(gd.clientId())}</p><button class="btn btn-quiet" data-a="gd-clear-id">Change client ID</button></details>` : ''}`;
  }
  return `${head}
    <p class="small"><strong>Connected</strong>${st.email ? ` as ${esc(st.email)}` : ''}. ${st.busy ? 'Syncing now.' : st.lastSync ? `Last synced ${esc(timeAgo(st.lastSync))}.` : 'Not synced yet.'}</p>
    ${st.error ? `<p class="small" style="color:var(--bad)">${esc(st.error)}</p>` : ''}
    <div class="btn-row">
      ${st.signedIn ? `<button class="btn btn-primary" data-a="gd-sync">${icon('RefreshCw')}Sync now</button>` : `<button class="btn btn-primary" data-a="gd-connect">${icon('Cloud')}Sign in again</button>`}
      <button class="btn btn-quiet" data-a="gd-off">Disconnect this device</button>
    </div>
    <p class="xsmall muted">Google gives the app a one hour pass. When it runs out, the app renews it the next time it opens, usually without asking. Data on this device is never deleted by disconnecting.</p>`;
}

function setupSteps() {
  return `<details class="small"><summary style="cursor:pointer;min-height:44px;display:flex;align-items:center"><strong>How to get the client ID (one time, about 10 minutes, free)</strong></summary>
    <ol style="padding-left:1.2em;display:grid;gap:6px;margin-top:var(--s-2)">
      <li>On the Mac, open <a href="https://console.cloud.google.com/projectcreate" target="_blank" rel="noopener">console.cloud.google.com</a> and sign in with the Google account you will sync with. Create a project named Saphal Hub.</li>
      <li>Open <a href="https://console.cloud.google.com/apis/library/drive.googleapis.com" target="_blank" rel="noopener">Google Drive API</a> and click Enable.</li>
      <li>Open <a href="https://console.cloud.google.com/auth/overview" target="_blank" rel="noopener">Google Auth Platform</a> and click Get started. App name Saphal Hub, your email as support and contact email, audience External.</li>
      <li>Under Data access, add the scope <code>.../auth/drive.appdata</code> (See, create and delete its own configuration data in your Google Drive).</li>
      <li>Under Audience, add your own Gmail address as a test user. Leave the app in Testing.</li>
      <li>Under Clients, create a client: type Web application, name Saphal Hub. Authorised JavaScript origin: <code>${ORIGIN}</code>. Authorised redirect URI: <code>${REDIRECT}</code>. Create, then copy the client ID.</li>
      <li>Paste it above and save, then tap Connect Google Drive. Do the same Connect on each device; the client ID travels with your backup, or paste it again.</li>
    </ol>
    <p class="xsmall muted">The client ID is not a password. Google will show a notice that the app is unverified, because it is your private app; choose Continue.</p>
  </details>`;
}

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

    <section class="card card-pad stack" data-slot="gdrive">${driveCard()}</section>

    <section class="card card-pad stack">
      <h2 class="section-title">Backup file</h2>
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
      <div data-slot="install"></div>
      <dl class="kv">
        <dt>Android</dt><dd>Open in Chrome, tap the three dot menu at the top right, then Add to Home screen (or Install app), then Install.</dd>
        <dt>iPhone, iPad</dt><dd>Open in Safari, tap Share, then Add to Home Screen.</dd>
        <dt>Mac</dt><dd>Open in Safari, choose File, then Add to Dock. In Chrome, click the install icon in the address bar.</dd>
        <dt>Windows</dt><dd>Open in Chrome or Edge, then click the install icon in the address bar.</dd>
      </dl>
      <p class="xsmall muted">On Android, long press the app icon for Calculator, Date converter, Nepali calendar and Work.</p>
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
      const ac = new AbortController();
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
        } else if (a === 'gd-save-id') {
          const v = root.querySelector('#gd-id').value.trim();
          if (!/^[\w-]+\.apps\.googleusercontent\.com$/.test(v)) { toast('That does not look like a Google client ID'); return; }
          store.setting('googleClientId', v); redrawDrive(); toast('Client ID saved');
        } else if (a === 'gd-clear-id') { store.setting('googleClientId', ''); redrawDrive(); }
        else if (a === 'gd-connect') { try { gd.connect(); } catch (err) { toast(err.message); } }
        else if (a === 'gd-sync') { gd.syncNow().then((r) => toast(r === 'synced' ? 'Synced' : r === 'offline' ? 'Offline. Will sync when back online' : 'Sign in again')).catch(() => toast('Sync failed. Try again')); }
        else if (a === 'gd-off') { if (confirm('Stop syncing this device? Data on this device stays.')) { gd.disconnect(); redrawDrive(); } }
        else if (a === 'badge') {
          if (!('Notification' in window)) { toast('Install the app to the Home Screen first'); return; }
          const p = await Notification.requestPermission();
          toast(p === 'granted' ? 'The app icon will show the count' : 'Notifications were not allowed');
          window.dispatchEvent(new Event('saphal-badge'));
        } else if (a === 'clear') {
          if (confirm('Clear all bookmarks, notes, highlights, clients, deadlines and settings on this device? Export a backup first if you may need them.')) { store.clear(); toast('Data cleared'); }
        } else if (a === 'refresh') {
          const { checkRelease } = await import('../lib/release.js');
          const st = await checkRelease();
          if (st.status === 'behind') { toast(`Updating to v${st.live}`); (await import('../lib/updater.js')).updateNow(); }
          else toast(st.status === 'tallied' ? 'You have the latest version' : 'Could not reach the live site');
        }
      }, { signal: ac.signal });
      const redrawDrive = () => { const el = root.querySelector('[data-slot="gdrive"]'); if (el) el.innerHTML = driveCard(); };
      const offDrive = gd.onStatus(redrawDrive);
      if (sessionStorage.getItem('scil.gd.justSignedIn')) { sessionStorage.removeItem('scil.gd.justSignedIn'); gd.syncNow().then(() => toast('Google Drive connected and synced')).catch(() => {}); }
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
      let offInstall = () => {};
      import('../components/install-card.js').then((m) => { offInstall = m.mountInstall(root.querySelector('[data-slot="install"]')); });
      return () => { ac.abort(); offDrive(); offInstall(); };
    },
  };
}
