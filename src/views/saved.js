import { store } from '../lib/store.js';
import { getMeta } from '../lib/content.js';
import { moduleById } from '../config/modules.js';
import { esc, timeAgo } from '../lib/dom.js';
import { articleList, pageHead } from './_parts.js';

export function render() {
  const s = store.get();
  const noteIds = Object.keys(s.notes).filter((id) => getMeta(id));
  const hlIds = Object.keys(s.highlights).filter((id) => getMeta(id));
  const notesHtml = noteIds.length
    ? noteIds.map((id) => {
        const a = getMeta(id);
        return `<div class="card card-pad stack">
          <div><div class="eyebrow" style="color:var(--ink-3)">${esc(moduleById(a.module)?.short || '')}</div><a href="#/a/${id}" style="font-weight:600">${esc(a.title)}</a></div>
          ${s.notes[id].map((n) => `<div class="note">${esc(n.text)}<div class="when"><span>${timeAgo(n.at)}</span></div></div>`).join('')}
        </div>`;
      }).join('')
    : `<div class="card"><div class="empty">Notes you write on articles appear here.</div></div>`;
  return {
    title: 'Bookmarks and notes',
    html: `${pageHead('Bookmarks and notes', 'Stored on this device. Back them up from Settings, Export.')}
      <section class="section" style="margin-top:0"><div class="section-head"><h2 class="section-title">Bookmarks</h2></div>${articleList(s.bookmarks, 'No bookmarks yet.')}</section>
      <section class="section"><div class="section-head"><h2 class="section-title">Notes</h2></div><div class="stack">${notesHtml}</div></section>
      <section class="section"><div class="section-head"><h2 class="section-title">Articles with highlights</h2></div>${articleList(hlIds, 'Select text in any article and choose Highlight.')}</section>
      <section class="section"><div class="section-head"><h2 class="section-title">Recently viewed</h2></div>${articleList(s.recent.map((r) => r.id), 'Nothing viewed yet.')}</section>`,
  };
}
