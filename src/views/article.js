import 'katex/dist/katex.min.css';
import { penaltyById } from '../config/penalties.js';
import { moduleById, sectionOf } from '../config/modules.js';
import { SITE } from '../config/site.js';
import { getMeta, loadArticle, neighbours } from '../lib/content.js';
import { store } from '../lib/store.js';
import { icon } from '../lib/icons.js';
import { esc, toast, copyText, timeAgo } from '../lib/dom.js';
import { formatBoth } from '../lib/nepali-date.js';
import { VAULTS, newNote } from '../config/obsidian.js';

const SCALES = [0.9, 1, 1.1, 1.2, 1.3];

export async function render({ params, query }) {
  const id = params.id;
  const a = getMeta(id);
  const body = a && (await loadArticle(id));
  if (!a || !body) return import('./notfound.js').then((v) => v.render());
  const m = moduleById(a.module);
  const sec = sectionOf(a.module, a.section);
  const { prev, next } = neighbours(id);
  const toc = body.toc;

  const flags = [
    a.updated_fy ? `<span class="flag flag-updated">Updated in FY ${esc(a.updated_fy)}</span>` : '',
    a.verify ? `<span class="flag flag-verify" title="Some content could not be confirmed from an official source">Verify</span>` : '',
    a.template ? `<span class="flag flag-template">Template</span>` : '',
  ].join('');

  const html = `
  <div class="print-head">
    <img src="logo.svg" alt="" />
    <div><div class="firm">${esc(SITE.firmLong)}</div><div class="sub">${esc(SITE.appName)}</div></div>
    <div class="right">${esc(SITE.websiteLabel)}<br />Printed ${esc(formatBoth(new Date()))}</div>
  </div>
  <div class="article-layout">
    <article>
      <header class="article-head">
        <div class="eyebrow"><a href="#/m/${m.id}">${esc(m.title)}</a>${sec ? `<span aria-hidden="true">/</span><a href="#/m/${m.id}?s=${sec.id}">${esc(sec.title)}</a>` : ''}</div>
        <h1 class="page-title">${esc(a.title)}</h1>
        ${flags ? `<div class="article-flags">${flags}</div>` : ''}
        <div class="article-meta">
          ${a.act ? `<span>${icon('FileText')}${esc(a.act)}${a.refs.length ? `, ${esc(a.refs.join(', '))}` : ''}</span>` : ''}
          <span>${icon('Clock')}${a.minutes} min read</span>
          ${a.last_updated ? `<span>Last updated ${esc(formatBoth(a.last_updated))}</span>` : ''}
          ${a.last_verified ? `<span>${icon('ShieldCheck')}Last verified ${esc(formatBoth(a.last_verified))}</span>` : ''}
        </div>
      </header>

      <div class="article-tools no-print" role="toolbar" aria-label="Article tools">
        <button class="icon-btn" data-act="bookmark" aria-pressed="${store.isBookmarked(id)}" aria-label="Bookmark">${icon(store.isBookmarked(id) ? 'BookmarkCheck' : 'Bookmark')}</button>
        <button class="icon-btn" data-act="notes" aria-label="Notes">${icon('StickyNote')}</button>
        <button class="icon-btn" data-act="smaller" aria-label="Smaller text">${icon('AArrowDown')}</button>
        <button class="icon-btn" data-act="larger" aria-label="Larger text">${icon('AArrowUp')}</button>
        <span class="spacer"></span>
        <button class="icon-btn" data-act="obsidian" aria-label="Save to Obsidian">${icon('Gem')}</button>
        <button class="icon-btn" data-act="share" aria-label="Share link">${icon('Share2')}</button>
        <button class="icon-btn" data-act="print" aria-label="Print or save as PDF">${icon('Printer')}</button>
        <div class="progress-rail" aria-hidden="true"></div>
      </div>

      ${a.summary ? `<div class="summary-box"><span class="label">Summary</span>${esc(a.summary)}</div>` : ''}

      <div class="prose" id="prose">${body.html}</div>

      <footer class="article-foot">
        ${body.related.length ? `<section><h2>Related articles</h2><ul class="sources">${body.related.map((r) => getMeta(r)).filter(Boolean).map((r) => `<li><a href="#/a/${r.id}">${esc(r.title)}</a></li>`).join('')}</ul></section>` : ''}
        ${body.penalties.length ? `<section><h2>Related penalties</h2><ul class="sources">${body.penalties.map((id) => penaltyById(id)).filter(Boolean).map((p) => `<li><a href="#/tools/penalty?id=${p.id}">${esc(p.act)}, section ${esc(p.section)}: ${esc(p.title)}</a></li>`).join('')}</ul></section>` : ''}
        ${body.sources.length ? `<section><h2>Official sources</h2><ul class="sources">${body.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul></section>` : ''}
        <section id="notes-section" class="no-print"><h2>Your notes</h2><div id="notes"></div></section>
        <p class="disclaimer">${esc(SITE.disclaimer)}</p>
      </footer>

      <nav class="pager no-print" aria-label="More in this module">
        ${prev ? `<a href="#/a/${prev.id}"><span class="k">Previous</span>${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a class="next" href="#/a/${next.id}"><span class="k">Next</span>${esc(next.title)}</a>` : ''}
      </nav>
      <div class="print-foot">${esc(SITE.firmLong)}, ${esc(SITE.city)}. ${esc(SITE.disclaimer)}</div>
    </article>
    ${toc.length > 1 ? `<aside class="toc" aria-label="On this page"><div class="label">On this page</div>${toc.map((h) => `<a href="#" data-h="${h.id}" class="l${h.level}">${esc(h.text)}</a>`).join('')}</aside>` : ''}
  </div>`;

  return {
    title: a.title,
    module: a.module,
    html,
    mount: (root) => mount(root, a, query),
  };
}

function mount(root, a, query) {
  const id = a.id;
  const prose = root.querySelector('#prose');
  store.visit(id);

  // Highlights first, so later offsets are stable.
  (store.get().highlights[id] || []).forEach((h) => applyHighlight(prose, h));

  renderNotes(root, id);

  // Template boxes get a copy button that copies the template text without its title.
  prose.querySelectorAll('.callout-template').forEach((box, n) => {
    box.dataset.tpl = String(n);
    box.insertAdjacentHTML('beforeend', `<button class="btn btn-quiet tpl-copy no-print" type="button" data-act="copy-tpl" data-tpl="${n}">${icon('Copy')}<span>Copy template</span></button>`);
  });

  // Reading progress and restore position.
  const rail = root.querySelector('.progress-rail');
  const saved = store.get().progress[id];
  const headingTarget = query.get('h');
  if (headingTarget) requestAnimationFrame(() => document.getElementById(headingTarget)?.scrollIntoView());
  else if (saved?.y && saved.pct < 98) requestAnimationFrame(() => window.scrollTo(0, saved.y));

  let ticking = false;
  let saveTimer;
  const tocLinks = [...root.querySelectorAll('.toc a')];
  const heads = tocLinks.map((l) => document.getElementById(l.dataset.h)).filter(Boolean);
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const rect = prose.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const pct = Math.max(0, Math.min(100, ((-rect.top + 120) / Math.max(total, 1)) * 100));
      rail.style.width = pct + '%';
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => store.setProgress(id, Math.round(pct), window.scrollY), 400);
      if (heads.length) {
        let active = heads[0];
        for (const h of heads) if (h.getBoundingClientRect().top < 140) active = h;
        tocLinks.forEach((l) => l.classList.toggle('active', l.dataset.h === active.id));
      }
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Toolbar and in page links.
  const onClick = async (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    const h = e.target.closest('[data-h]');
    const inPage = e.target.closest('.prose a[href^="#"]:not([href^="#/"])');
    if (h || inPage) {
      e.preventDefault();
      const target = h ? h.dataset.h : inPage.getAttribute('href').slice(1);
      document.getElementById(target)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      return;
    }
    const hl = e.target.closest('mark.hl');
    if (hl && !act) { showHlRemove(hl, id, root); return; }
    if (!act) return;
    const btn = e.target.closest('[data-act]');
    if (act === 'bookmark') {
      const on = store.toggleBookmark(id);
      btn.setAttribute('aria-pressed', String(on));
      btn.innerHTML = icon(on ? 'BookmarkCheck' : 'Bookmark');
      toast(on ? 'Bookmarked' : 'Bookmark removed');
    } else if (act === 'obsidian') {
      const a = getMeta(id) || {};
      const url = location.href.split('#')[0] + '#/a/' + id;
      location.href = newNote(VAULTS[0], a.title || id, `${a.summary || ''}\n\nSource: ${url}\nSaved ${formatBoth(new Date())}\n\n## My notes\n`, 'Saphal Hub');
    } else if (act === 'notes') {
      root.querySelector('#notes-section').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => root.querySelector('#note-input')?.focus(), 350);
    } else if (act === 'smaller' || act === 'larger') {
      const cur = store.get().settings.textScale || 1;
      let i = SCALES.findIndex((s) => Math.abs(s - cur) < 0.01);
      if (i < 0) i = 1;
      i = Math.max(0, Math.min(SCALES.length - 1, i + (act === 'larger' ? 1 : -1)));
      store.setting('textScale', SCALES[i]);
    } else if (act === 'share') {
      const url = location.href.split('#')[0] + '#/a/' + id;
      if (navigator.share) { try { await navigator.share({ title: a.title, url }); } catch { /* cancelled */ } }
      else if (await copyText(url)) toast('Link copied');
    } else if (act === 'copy-tpl') {
      const box = prose.querySelector(`.callout-template[data-tpl="${btn.dataset.tpl}"]`);
      const clone = box.cloneNode(true);
      clone.querySelectorAll('.callout-title, .tpl-copy').forEach((el) => el.remove());
      if (await copyText(clone.innerText.trim())) toast('Template copied');
    } else if (act === 'print') {
      window.print();
    } else if (act === 'add-note') {
      const ta = root.querySelector('#note-input');
      if (ta.value.trim()) { store.addNote(id, ta.value.trim()); ta.value = ''; renderNotes(root, id); toast('Note saved'); }
    } else if (act === 'del-note') {
      store.deleteNote(id, btn.dataset.note);
      renderNotes(root, id);
    }
  };
  root.addEventListener('click', onClick);

  // Highlight popover on text selection inside the article.
  let pop;
  const hidePop = () => { pop?.remove(); pop = null; };
  const onSelect = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !prose.contains(sel.anchorNode) || !prose.contains(sel.focusNode)) { hidePop(); return; }
    const text = sel.toString().trim();
    if (text.length < 3 || text.length > 600) { hidePop(); return; }
    const r = sel.getRangeAt(0).getBoundingClientRect();
    hidePop();
    pop = document.createElement('div');
    pop.className = 'hl-pop';
    pop.innerHTML = `<button type="button" data-p="hl">${'Highlight'}</button><button type="button" data-p="note">Add to notes</button>`;
    pop.style.top = `${window.scrollY + r.top - 48}px`;
    pop.style.left = `${Math.max(8, Math.min(window.innerWidth - 220, r.left + r.width / 2 - 90))}px`;
    document.body.appendChild(pop);
    pop.addEventListener('mousedown', (e) => e.preventDefault());
    pop.addEventListener('click', (e) => {
      const p = e.target.closest('[data-p]')?.dataset.p;
      if (p === 'hl') {
        const h = captureHighlight(prose, sel);
        if (h) { store.addHighlight(id, h); applyHighlight(prose, store.get().highlights[id].at(-1)); toast('Highlighted'); }
      } else if (p === 'note') {
        store.addNote(id, `“${text}”`);
        renderNotes(root, id);
        toast('Added to notes');
      }
      sel.removeAllRanges();
      hidePop();
    });
  };
  const onSelChange = () => { clearTimeout(selTimer); selTimer = setTimeout(onSelect, 250); };
  let selTimer;
  document.addEventListener('selectionchange', onSelChange);

  return () => {
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('selectionchange', onSelChange);
    root.removeEventListener('click', onClick);
    hidePop();
    clearTimeout(saveTimer);
    store.setProgress(id, store.get().progress[id]?.pct || 0, window.scrollY);
  };
}

function renderNotes(root, id) {
  const notes = store.get().notes[id] || [];
  root.querySelector('#notes').innerHTML = `
    <div class="field"><label for="note-input" class="sr-only">New note</label>
      <textarea id="note-input" class="input" placeholder="Write a note on this article. Stored on this device only."></textarea></div>
    <div class="btn-row" style="margin:var(--s-2) 0 var(--s-3)"><button class="btn" data-act="add-note">${icon('StickyNote')}Save note</button></div>
    <div class="notes-list">${notes.map((n) => `<div class="note">${esc(n.text)}<div class="when"><span>${timeAgo(n.at)}</span><button class="btn btn-quiet btn-danger" data-act="del-note" data-note="${n.id}" aria-label="Delete note">${icon('Trash2')}</button></div></div>`).join('')}</div>`;
}

// Highlights are stored as the selected text plus a little text before it, then found again on load.
function captureHighlight(prose, sel) {
  const range = sel.getRangeAt(0);
  const pre = document.createRange();
  pre.setStart(prose, 0);
  pre.setEnd(range.startContainer, range.startOffset);
  const before = pre.toString();
  return { text: range.toString(), prefix: before.slice(-30), offset: before.length };
}

function applyHighlight(prose, h) {
  const full = prose.textContent;
  let start = -1;
  const near = full.indexOf(h.text, Math.max(0, h.offset - 200));
  if (near >= 0 && full.slice(Math.max(0, near - h.prefix.length), near) === h.prefix) start = near;
  else start = full.indexOf(h.prefix + h.text) >= 0 ? full.indexOf(h.prefix + h.text) + h.prefix.length : full.indexOf(h.text);
  if (start < 0) return;
  const end = start + h.text.length;
  const walker = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT);
  let pos = 0;
  const parts = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const len = n.nodeValue.length;
    const s = Math.max(start, pos), e = Math.min(end, pos + len);
    if (s < e && !n.parentElement.closest('.katex')) parts.push([n, s - pos, e - pos]);
    pos += len;
    if (pos >= end) break;
  }
  parts.forEach(([node, s, e]) => {
    const r = document.createRange();
    r.setStart(node, s);
    r.setEnd(node, e);
    const mark = document.createElement('mark');
    mark.className = 'hl';
    mark.dataset.hid = h.id;
    r.surroundContents(mark);
  });
}

function showHlRemove(mark, id, root) {
  if (!confirm('Remove this highlight?')) return;
  const hid = mark.dataset.hid;
  store.deleteHighlight(id, hid);
  root.querySelectorAll(`mark.hl[data-hid="${hid}"]`).forEach((m) => m.replaceWith(...m.childNodes));
}
