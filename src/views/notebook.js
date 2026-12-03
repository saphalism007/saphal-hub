// Diary and Notebook (#/notebook). The diary files entries by fiscal year, BS month and day; the notebook holds the
// owner's own folders and notes. Both can be tied to a client. Everything is stored with the rest of the data,
// included in backups and in Google Drive sync.
import { store } from '../lib/store.js';
import { icon } from '../lib/icons.js';
import { esc, toast } from '../lib/dom.js';
import { adToBs, formatBs, formatAd } from '../lib/nepali-date.js';
import { uid, isoDay, fromIso } from '../lib/work.js';
import { fyTree, fyStart, fyLabel } from '../lib/fy.js';
import { pageHead } from './_parts.js';

const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ui = { v: 'diary', fy: null, tasks: true, q: '', nq: '' };

const docs = () => store.get().docs || [];
const byId = (id) => docs().find((d) => d.id === id);
const clientName = (id) => store.get().clients.find((c) => c.id === id)?.name || '';
const firstLine = (d) => (d.title || (d.body || '').split('\n').find((l) => l.trim()) || 'Untitled').slice(0, 120);
const snippet = (d) => { const b = (d.body || '').replace(/\s+/g, ' ').trim(); return (d.title ? b : b.slice(firstLine(d).length)).trim().slice(0, 140); };
const bsLong = (iso) => { const d = fromIso(iso); return d ? `${formatBs(adToBs(d))}, ${WD[d.getDay()]}` : ''; };
const clientOptions = (sel) => `<option value="">No client</option>${store.get().clients.filter((c) => !c.archived || c.id === sel).map((c) => `<option value="${esc(c.id)}"${c.id === sel ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}`;

function newDoc(fields) {
  const now = Date.now();
  const d = { id: uid(), kind: 'note', parentId: '', title: '', body: '', date: '', clientId: '', pinned: false, createdAt: now, updatedAt: now, ...fields };
  store.update((s) => { (s.docs ||= []).push(d); });
  return d;
}
function patchDoc(id, patch) {
  store.update((s) => { const d = s.docs.find((x) => x.id === id); if (d) Object.assign(d, patch, { updatedAt: Date.now() }); });
}
function removeDoc(id) {
  store.update((s) => { s.docs = s.docs.filter((x) => x.id !== id); });
  store.forget(id);
}
function pathOf(folderId) {
  const out = []; let f = byId(folderId);
  while (f) { out.unshift(f); f = byId(f.parentId); }
  return out;
}

// ---------- Diary ----------

function diaryScreen() {
  const s = store.get();
  const todayIso = isoDay();
  const curFy = fyStart(adToBs(new Date()));
  const q = ui.q.trim().toLowerCase();
  const entries = docs().filter((d) => d.kind === 'diary' && (!q || `${d.title} ${d.body} ${clientName(d.clientId)}`.toLowerCase().includes(q)));
  const tasks = ui.tasks && !q ? s.tasks.map((t) => ({ ...t, _task: true, _d: t.status === 'done' && t.doneAt ? isoDay(new Date(t.doneAt)) : t.due })) : [];
  const tree = fyTree([...entries, ...tasks], (x) => (x._task ? x._d : x.date));
  const fys = [...new Set([curFy, ...tree.map((f) => f.fy)])].sort((a, b) => b - a);
  const fy = ui.fy && fys.includes(ui.fy) ? ui.fy : curFy;
  const node = tree.find((f) => f.fy === fy);
  const curMonth = adToBs(new Date());

  const item = (x) => x._task
    ? `<li class="nb-task${x.status === 'done' ? ' is-done' : ''}">${icon(x.status === 'done' ? 'CircleCheck' : 'ListTodo')}<a href="${x.clientId ? `#/work/client/${esc(x.clientId)}` : '#/work?v=tasks'}">${esc(x.title)}</a>${x.clientId ? `<span class="muted"> ${esc(clientName(x.clientId))}</span>` : ''}<span class="muted"> ${x.status === 'done' ? 'done' : 'due'}</span></li>`
    : `<li><a class="nb-entry" href="#/notebook/${esc(x.id)}"><span class="t">${esc(firstLine(x))}</span>${snippet(x) ? `<span class="s">${esc(snippet(x))}</span>` : ''}${x.clientId ? `<span class="nb-client">${esc(clientName(x.clientId))}</span>` : ''}</a></li>`;

  const months = node ? node.months.map((mo, i) => `<details class="card nb-month"${(mo.y === curMonth.y && mo.m === curMonth.m) || (i === 0 && fy !== curFy) || q ? ' open' : ''}>
      <summary><span class="t">${esc(mo.label)}</span><span class="muted small">${mo.count} item${mo.count === 1 ? '' : 's'}</span>${icon('ChevronDown', 'i chev')}</summary>
      ${mo.days.map((d) => `<div class="nb-day"><div class="nb-day-head"><span>${esc(bsLong(d.iso))}</span><span class="muted">${esc(formatAd(fromIso(d.iso)))}</span></div>
        <ul class="nb-items">${d.items.sort((a, b) => (a._task ? 1 : 0) - (b._task ? 1 : 0)).map(item).join('')}</ul></div>`).join('')}
    </details>`).join('') : '';

  return `<form class="card card-pad stack" data-form="diary">
      <label class="label" for="nb-text">Diary for ${esc(bsLong(todayIso))}</label>
      <textarea class="input" id="nb-text" name="body" rows="3" placeholder="Work done, calls, decisions, things to remember"></textarea>
      <div class="row2">
        <div class="field"><label for="nb-date">Date</label><input class="input" type="date" id="nb-date" name="date" value="${todayIso}" /><span class="xsmall muted" id="nb-date-bs">${esc(formatBs(adToBs(new Date())))} BS</span></div>
        <div class="field"><label for="nb-client">Client</label><select class="input" id="nb-client" name="clientId">${clientOptions('')}</select></div>
      </div>
      <div class="btn-row"><button class="btn btn-primary" type="submit">${icon('Plus')}Add to diary</button></div>
    </form>
    <div class="nb-tools section">
      <div class="chips-row" role="group" aria-label="Fiscal year">${fys.map((f) => `<button class="chip" type="button" data-fy="${f}" aria-pressed="${f === fy}">FY ${fyLabel(f)}</button>`).join('')}</div>
      <div class="nb-filter"><input class="input" type="search" data-filter="q" value="${esc(ui.q)}" placeholder="Search the diary" aria-label="Search the diary" />
      <label class="checkline"><input type="checkbox" data-a="toggle-tasks"${ui.tasks ? ' checked' : ''} /> <span>Show tasks on their dates</span></label></div>
    </div>
    ${months || `<div class="card"><p class="empty">${q ? 'Nothing matches.' : `No entries in FY ${fyLabel(fy)} yet. Write the first one above.`}</p></div>`}`;
}

// ---------- Notebook ----------

function notebookScreen(folderId) {
  const all = docs();
  const q = ui.nq.trim().toLowerCase();
  const crumbs = pathOf(folderId);
  const here = folderId ? byId(folderId) : null;
  let folders = []; let notes = [];
  if (q) {
    notes = all.filter((d) => d.kind !== 'folder' && `${d.title} ${d.body} ${clientName(d.clientId)}`.toLowerCase().includes(q));
    folders = all.filter((d) => d.kind === 'folder' && d.title.toLowerCase().includes(q));
  } else {
    folders = all.filter((d) => d.kind === 'folder' && (d.parentId || '') === (folderId || ''));
    notes = all.filter((d) => d.kind === 'note' && (d.parentId || '') === (folderId || ''));
  }
  folders.sort((a, b) => a.title.localeCompare(b.title));
  notes.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updatedAt - a.updatedAt);
  const countIn = (id) => all.filter((d) => d.parentId === id).length;
  const where = (d) => { const p = pathOf(d.parentId).map((f) => f.title).join(' / '); return p || 'Notebook'; };
  return `<nav class="nb-crumbs" aria-label="Folder path"><a href="#/notebook?v=notes">Notebook</a>${crumbs.map((f) => ` / <a href="#/notebook?v=notes&f=${esc(f.id)}">${esc(f.title)}</a>`).join('')}</nav>
    <div class="btn-row">
      <a class="btn btn-primary" href="#/notebook/new?kind=note&parent=${esc(folderId || '')}">${icon('FilePlus')}New note</a>
      <button class="btn" type="button" data-a="new-folder">${icon('FolderPlus')}New folder</button>
      ${here ? `<button class="btn btn-quiet" type="button" data-a="rename-folder">${icon('Pencil')}Rename</button><button class="btn btn-quiet btn-danger" type="button" data-a="del-folder">${icon('Trash2')}Delete folder</button>` : ''}
    </div>
    <form class="wk-add section" data-form="folder" hidden><input class="input" name="title" placeholder="Folder name, for example FY 2083/84 or Audit files" autocomplete="off" /><button class="btn" type="submit">${icon('Check')}Save</button></form>
    <div class="nb-filter section"><input class="input" type="search" data-filter="nq" value="${esc(ui.nq)}" placeholder="Search every note and folder" aria-label="Search notes" /></div>
    ${folders.length || notes.length ? `<ul class="card list">
      ${folders.map((f) => `<li><a class="list-item" href="#/notebook?v=notes&f=${esc(f.id)}"><span class="nb-ic">${icon('Folder')}</span><span class="grow"><span class="t">${esc(f.title)}</span><span class="s">${countIn(f.id)} item${countIn(f.id) === 1 ? '' : 's'}${q ? `. In ${esc(where(f))}` : ''}</span></span>${icon('ChevronRight', 'i chev')}</a></li>`).join('')}
      ${notes.map((n) => `<li><a class="list-item" href="#/notebook/${esc(n.id)}"><span class="nb-ic">${icon(n.kind === 'diary' ? 'NotebookPen' : 'FileText')}</span><span class="grow"><span class="t">${n.pinned ? '<span class="flag">Pinned</span> ' : ''}${esc(firstLine(n))}</span><span class="s">${esc([snippet(n), clientName(n.clientId), q ? where(n) : '', formatBs(adToBs(new Date(n.updatedAt)))].filter(Boolean).join('. '))}</span></span>${icon('ChevronRight', 'i chev')}</a></li>`).join('')}
    </ul>` : `<div class="card"><p class="empty">${q ? 'Nothing matches.' : 'Empty. Add a note or a folder, for example one folder per client, per fiscal year or per subject.'}</p></div>`}`;
}

// ---------- Editor ----------

function editor(d) {
  const folders = docs().filter((x) => x.kind === 'folder');
  const label = (f) => pathOf(f.id).map((x) => x.title).join(' / ');
  return `<form class="card card-pad stack nb-editor" data-form="edit" autocomplete="off" onsubmit="return false">
      <input class="input nb-title" name="title" value="${esc(d.title)}" placeholder="${d.kind === 'diary' ? 'Title (optional)' : 'Title'}" aria-label="Title" />
      <textarea class="input nb-body" name="body" rows="14" placeholder="Write here. It saves as you type." aria-label="Text">${esc(d.body)}</textarea>
      <div class="row2">
        ${d.kind === 'diary'
          ? `<div class="field"><label for="ed-date">Date</label><input class="input" type="date" id="ed-date" name="date" value="${esc(d.date || isoDay())}" /><span class="xsmall muted" id="ed-date-bs">${esc(bsLong(d.date || isoDay()))}</span></div>`
          : `<div class="field"><label for="ed-folder">Folder</label><select class="input" id="ed-folder" name="parentId"><option value="">Notebook (top level)</option>${folders.map((f) => `<option value="${esc(f.id)}"${f.id === d.parentId ? ' selected' : ''}>${esc(label(f))}</option>`).join('')}</select></div>`}
        <div class="field"><label for="ed-client">Client</label><select class="input" id="ed-client" name="clientId">${clientOptions(d.clientId)}</select></div>
      </div>
      <div class="btn-row">
        ${d.kind !== 'diary' ? `<label class="checkline"><input type="checkbox" name="pinned"${d.pinned ? ' checked' : ''} /> <span>Pin to the top</span></label>` : ''}
        <button class="btn" type="button" data-a="copy">${icon('Copy')}Copy</button>
        ${navigator.share ? `<button class="btn" type="button" data-a="share">${icon('Share2')}Share</button>` : ''}
        <button class="btn btn-quiet btn-danger" type="button" data-a="delete">${icon('Trash2')}Delete</button>
      </div>
      <p class="xsmall muted" id="ed-status" role="status">Saved ${esc(formatBs(adToBs(new Date(d.updatedAt))))}</p>
    </form>`;
}

// ---------- Render and behaviour ----------

export function render({ params, query }) {
  if (params.id === 'new') {
    const kind = ['note', 'diary'].includes(query.get('kind')) ? query.get('kind') : 'note';
    const d = newDoc({ kind, parentId: query.get('parent') || '', clientId: query.get('client') || '', date: kind === 'diary' ? (query.get('date') || isoDay()) : '' });
    history.replaceState(null, '', `#/notebook/${d.id}`);
    params = { id: d.id };
  }
  if (params.id) {
    const d = byId(params.id);
    if (!d || d.kind === 'folder') return { title: 'Not found', html: `${pageHead('Note not found', 'It may have been deleted on another device.')}<p><a href="#/notebook">Back to the diary</a></p>` };
    const back = d.kind === 'diary' ? '<a href="#/notebook">Diary</a>' : `<a href="#/notebook?v=notes${d.parentId ? `&f=${esc(d.parentId)}` : ''}">Notebook</a>`;
    return {
      title: firstLine(d),
      html: `${pageHead(d.kind === 'diary' ? bsLong(d.date) : (d.title || 'New note'), d.kind === 'diary' && d.date ? esc(formatAd(fromIso(d.date))) : '', back)}${editor(d)}`,
      mount: (root) => mountEditor(root, d.id),
    };
  }
  const v = query.get('v');
  ui.v = v === 'notes' ? 'notes' : 'diary';
  const folderId = ui.v === 'notes' ? query.get('f') || '' : '';
  return {
    title: ui.v === 'notes' ? 'Notebook' : 'Diary',
    html: `${pageHead('Diary and notebook', 'Your daily diary by fiscal year, month and day, and your own folders and notes.')}
      <div class="wk-bar"><div class="segmented" role="tablist">
        <a role="tab" href="#/notebook" aria-pressed="${ui.v === 'diary'}">Diary</a>
        <a role="tab" href="#/notebook?v=notes" aria-pressed="${ui.v === 'notes'}">Notebook</a>
      </div></div>
      <div data-slot="body">${ui.v === 'notes' ? notebookScreen(folderId) : diaryScreen()}</div>`,
    mount: (root) => mountList(root, folderId),
  };
}

function mountList(root, folderId) {
  const body = root.querySelector('[data-slot="body"]');
  const redraw = () => {
    const a = document.activeElement; const key = a?.dataset?.filter; const pos = a?.selectionStart;
    body.innerHTML = ui.v === 'notes' ? notebookScreen(folderId) : diaryScreen();
    if (key) { const el = body.querySelector(`[data-filter="${key}"]`); el?.focus(); try { el?.setSelectionRange(pos, pos); } catch { /* search inputs */ } }
  };
  const onInput = (e) => {
    const f = e.target.dataset.filter;
    if (f) { ui[f] = e.target.value; redraw(); return; }
    if (e.target.name === 'date' && e.target.id === 'nb-date') {
      const d = fromIso(e.target.value); const out = body.querySelector('#nb-date-bs');
      if (d && out) out.textContent = `${formatBs(adToBs(d))} BS`;
    }
  };
  const onClick = (e) => {
    const fyb = e.target.closest('[data-fy]');
    if (fyb) { ui.fy = +fyb.dataset.fy; redraw(); return; }
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'toggle-tasks') { ui.tasks = e.target.checked; redraw(); }
    if (a === 'new-folder') { const f = body.querySelector('[data-form="folder"]'); f.hidden = false; f.dataset.mode = 'new'; f.title.value = ''; f.title.focus(); }
    if (a === 'rename-folder') { const f = body.querySelector('[data-form="folder"]'); f.hidden = false; f.dataset.mode = 'rename'; f.title.value = byId(folderId)?.title || ''; f.title.focus(); }
    if (a === 'del-folder') {
      const f = byId(folderId); if (!f) return;
      if (!confirm(`Delete the folder "${f.title}"? Notes and folders inside it move up one level; nothing else is deleted.`)) return;
      store.update((s) => { s.docs.forEach((d) => { if (d.parentId === f.id) { d.parentId = f.parentId || ''; d.updatedAt = Date.now(); } }); });
      removeDoc(f.id);
      location.hash = `#/notebook?v=notes${f.parentId ? `&f=${f.parentId}` : ''}`;
    }
  };
  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    if (form.dataset.form === 'diary') {
      const body_ = form.body.value.trim();
      if (!body_) { form.body.focus(); return; }
      newDoc({ kind: 'diary', body: body_, date: form.date.value || isoDay(), clientId: form.clientId.value });
      ui.fy = fyStart(adToBs(fromIso(form.date.value || isoDay())));
      toast('Added to the diary.');
      redraw();
    }
    if (form.dataset.form === 'folder') {
      const t = form.title.value.trim(); if (!t) return;
      if (form.dataset.mode === 'rename') patchDoc(folderId, { title: t });
      else newDoc({ kind: 'folder', title: t, parentId: folderId || '' });
      redraw();
    }
  };
  body.addEventListener('input', onInput); body.addEventListener('click', onClick); body.addEventListener('submit', onSubmit);
  return () => { body.removeEventListener('input', onInput); body.removeEventListener('click', onClick); body.removeEventListener('submit', onSubmit); };
}

function mountEditor(root, id) {
  const form = root.querySelector('[data-form="edit"]');
  const status = root.querySelector('#ed-status');
  const ta = form.body;
  const grow = () => { ta.style.height = 'auto'; ta.style.height = `${Math.max(ta.scrollHeight, 240)}px`; };
  grow();
  let t; let deleted = false;
  const save = () => {
    const patch = { title: form.title.value, body: ta.value, clientId: form.clientId.value };
    if (form.date) patch.date = form.date.value || isoDay();
    if (form.parentId) patch.parentId = form.parentId.value;
    if (form.pinned) patch.pinned = form.pinned.checked;
    patchDoc(id, patch);
    status.textContent = 'Saved';
  };
  const onInput = (e) => {
    if (e.target === ta) grow();
    if (e.target.name === 'date') { const o = root.querySelector('#ed-date-bs'); if (o) o.textContent = bsLong(e.target.value); }
    status.textContent = 'Saving';
    clearTimeout(t); t = setTimeout(save, 400);
  };
  const text = () => [form.title.value, ta.value].filter(Boolean).join('\n\n');
  const onClick = async (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'copy') { try { await navigator.clipboard.writeText(text()); toast('Copied.'); } catch { toast('Copy was blocked.'); } }
    if (a === 'share') navigator.share({ title: form.title.value || 'Note', text: text() }).catch(() => {});
    if (a === 'delete') {
      if (!confirm('Delete this entry? It is removed from every synced device.')) return;
      const d = byId(id); deleted = true; clearTimeout(t); removeDoc(id);
      location.hash = d?.kind === 'diary' ? '#/notebook' : `#/notebook?v=notes${d?.parentId ? `&f=${d.parentId}` : ''}`;
    }
  };
  form.addEventListener('input', onInput); form.addEventListener('change', onInput); form.addEventListener('click', onClick);
  if (!form.title.value && !ta.value) (byId(id)?.kind === 'diary' ? ta : form.title).focus();
  return () => {
    form.removeEventListener('input', onInput); form.removeEventListener('change', onInput); form.removeEventListener('click', onClick);
    if (deleted) return;
    clearTimeout(t); save();
    const d = byId(id);
    if (d && !d.title.trim() && !d.body.trim()) removeDoc(id); // an untouched new note leaves nothing behind
  };
}
