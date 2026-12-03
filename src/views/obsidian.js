// Obsidian (#/obsidian): the three vaults one tap away, search inside a vault, quick capture into a vault,
// and ready note shapes for meetings, notices and market notes. Uses obsidian:// links, so nothing leaves
// the device; Obsidian opens and writes the note itself.
import { VAULTS, vaultById, openVault, searchVault, newNote, TEMPLATES } from '../config/obsidian.js';
import { adToBs, formatBs, formatAd } from '../lib/nepali-date.js';
import { esc, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const today = () => { const d = new Date(); return `${formatBs(adToBs(d))} (${formatAd(d)})`; };
const go = (url) => { window.location.href = url; };

export function render() {
  const opts = VAULTS.map((v) => `<option value="${v.id}">${esc(v.name)}</option>`).join('');
  return {
    title: 'Obsidian',
    html: `${pageHead('Obsidian vaults', 'Open your three vaults, search them, or capture a note straight into one. Works on Mac, iPhone and iPad where Obsidian is installed; the vaults sync through iCloud.')}
      <section class="section"><div class="grid">${VAULTS.map((v) => `<div class="card card-pad lk-card">
        <span class="lk-name">${icon(v.icon)} ${esc(v.name)}</span>
        <span class="lk-note">${esc(v.blurb)}</span>
        <span class="btn-row learn-links">
          <a class="btn btn-primary" href="${esc(openVault(v))}">${icon('Gem')} Open vault</a>
          <button class="btn" type="button" data-new="${v.id}">${icon('FilePlus')} New note</button>
        </span></div>`).join('')}</div></section>

      <section class="card card-pad stack section">
        <h2 class="h3">Search a vault</h2>
        <div class="row2"><div class="field"><label for="ob-sv">Vault</label><select class="input" id="ob-sv">${opts}</select></div>
        <div class="field"><label for="ob-q">Search for</label><input class="input" id="ob-q" placeholder="Section 88, client name, NEPSE" enterkeyhint="search"></div></div>
        <div class="btn-row"><button class="btn btn-primary" type="button" data-a="search">${icon('Search')} Search in Obsidian</button></div>
      </section>

      <section class="card card-pad stack section">
        <h2 class="h3">Quick capture</h2>
        <div class="row2"><div class="field"><label for="ob-cv">Vault</label><select class="input" id="ob-cv">${opts}</select></div>
        <div class="field"><label for="ob-t">Title</label><input class="input" id="ob-t" placeholder="Note title"></div></div>
        <div class="field"><label for="ob-b">Note</label><textarea class="input" id="ob-b" rows="5" placeholder="Write or paste. The date is added at the top."></textarea></div>
        <div class="btn-row"><button class="btn btn-primary" type="button" data-a="capture">${icon('FilePlus')} Save to Obsidian</button></div>
        <p class="xsmall muted">Remove PAN, passwords and anything a client would not want on a synced device before you save.</p>
      </section>

      <section class="section"><h2 class="h3">Ready notes</h2>
        <div class="chips-row">${TEMPLATES.map((t) => `<button class="chip" type="button" data-tpl="${t.id}">${esc(t.label)} <span class="muted">in ${esc(vaultById[t.vault].name.replace('Saphal ', ''))}</span></button>`).join('')}</div>
        <p class="xsmall muted">Each opens a new note in the right vault and folder, dated in BS with AD, ready to fill in.</p>
      </section>

      <section class="section"><h2 class="h3">From the app to Obsidian</h2><div class="card list">
        <a class="list-item" href="#/library">${icon('Library')}<span class="grow"><span class="t">Any article</span><span class="s">Use the Obsidian button on an article to keep its summary and link in your CA vault.</span></span>${icon('ChevronRight')}</a>
        <a class="list-item" href="#/notebook">${icon('NotebookPen')}<span class="grow"><span class="t">Diary and notebook</span><span class="s">Quick notes stay in the app; longer thinking goes to the vault.</span></span>${icon('ChevronRight')}</a>
      </div></section>`,
    mount(root) {
      const $ = (s) => root.querySelector(s);
      const onClick = (e) => {
        const nb = e.target.closest('[data-new]');
        if (nb) { go(newNote(vaultById[nb.dataset.new], `Note ${today()}`, `Created ${today()}\n\n`, 'Inbox')); return; }
        const tp = e.target.closest('[data-tpl]');
        if (tp) {
          const t = TEMPLATES.find((x) => x.id === tp.dataset.tpl);
          go(newNote(vaultById[t.vault], t.name.replace('{date}', today()), `Date: ${today()}\n\n${t.body}`, t.folder));
          return;
        }
        const a = e.target.closest('[data-a]')?.dataset.a;
        if (a === 'search') go(searchVault(vaultById[$('#ob-sv').value], $('#ob-q').value.trim()));
        else if (a === 'capture') {
          const body = $('#ob-b').value.trim();
          if (!body && !$('#ob-t').value.trim()) { toast('Write something first'); return; }
          go(newNote(vaultById[$('#ob-cv').value], $('#ob-t').value.trim() || `Note ${today()}`, `Date: ${today()}\n\n${body}\n`, 'Inbox'));
        }
      };
      const onKey = (e) => { if (e.key === 'Enter' && e.target.id === 'ob-q') go(searchVault(vaultById[$('#ob-sv').value], e.target.value.trim())); };
      root.addEventListener('click', onClick); root.addEventListener('keydown', onKey);
      return () => { root.removeEventListener('click', onClick); root.removeEventListener('keydown', onKey); };
    },
  };
}
