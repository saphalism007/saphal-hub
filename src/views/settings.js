import { store } from '../lib/store.js';
import { SITE } from '../config/site.js';
import { icon } from '../lib/icons.js';
import { esc, toast } from '../lib/dom.js';
import { pageHead } from './_parts.js';
import { VERSION_LINE } from '../components/shell.js';
import { adToBs, formatBsIso } from '../lib/nepali-date.js';

const seg = (name, value, options) => `<div class="segmented" role="group" data-seg="${name}">${options.map(([v, label, ic]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(value)}">${ic ? icon(ic) : ''}${label}</button>`).join('')}</div>`;

export function render() {
  const s = store.get().settings;
  const html = `${pageHead('Settings')}
  <div class="stack" style="max-width:720px">
    <section class="card card-pad stack">
      <h2 class="section-title">Appearance</h2>
      <div class="field"><span class="label">Theme</span>${seg('theme', s.theme, [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']])}</div>
      <div class="field"><span class="label">Article text size</span>${seg('textScale', s.textScale || 1, [[0.9, 'Small'], [1, 'Default'], [1.1, 'Large'], [1.2, 'Larger'], [1.3, 'Largest']])}</div>
    </section>

    <section class="card card-pad stack">
      <h2 class="section-title">Your data</h2>
      <p class="small muted">Bookmarks, notes, highlights, reading progress, clients, deadlines and settings are stored only on this device. Export a backup file regularly, and import it on another device.</p>
      <div class="btn-row">
        <button class="btn" data-a="export">${icon('Download')}Export backup</button>
        <label class="btn">${icon('Upload')}Import backup<input type="file" accept="application/json,.json" hidden data-a="import" /></label>
        <button class="btn btn-quiet btn-danger" data-a="clear">${icon('Trash2')}Clear all data</button>
      </div>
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
          const blob = new Blob([store.exportJson()], { type: 'application/json' });
          const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `saphal-hub-backup-${formatBsIso(adToBs(new Date()))}.json` });
          link.click();
          setTimeout(() => URL.revokeObjectURL(link.href), 2000);
          toast('Backup exported');
        } else if (a === 'clear') {
          if (confirm('Clear all bookmarks, notes, highlights, clients, deadlines and settings on this device? Export a backup first if you may need them.')) { store.clear(); toast('Data cleared'); }
        } else if (a === 'refresh') {
          const reg = await navigator.serviceWorker?.getRegistration();
          if (reg) { await reg.update(); toast(reg.waiting ? 'Update ready' : 'You have the latest version'); } else toast('Updates work once installed from the live site');
        }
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
