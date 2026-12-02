// Shared view fragments.
import { moduleById, MODULES } from '../config/modules.js';
import { countIn, getMeta } from '../lib/content.js';
import { icon } from '../lib/icons.js';
import { esc, modVars } from '../lib/dom.js';

export function moduleCard(m) {
  const n = countIn(m.id);
  const status = n ? `${n} article${n === 1 ? '' : 's'}` : m.phase ? `Content arrives in Phase ${m.phase}` : '';
  return `<a class="card mod-card mod-scope" href="#/m/${m.id}" style="${modVars(m)}">
    <div class="mod-card-head"><span class="mod-icon">${icon(m.icon)}</span><h3>${esc(m.title)}</h3></div>
    <p>${esc(m.blurb)}</p>
    <div class="meta">${esc(status)}</div>
  </a>`;
}

export const moduleGrid = (list = MODULES) => `<div class="grid">${list.map(moduleCard).join('')}</div>`;

export function articleItem(a, extra = '') {
  const m = moduleById(a.module);
  return `<a class="list-item mod-scope" href="#/a/${a.id}" style="${modVars(m)}">
    <span class="grow"><span class="t">${esc(a.title)}</span>${a.summary || extra ? `<span class="s">${extra || esc(a.summary)}</span>` : ''}</span>
    ${icon('ChevronRight', 'i chev')}
  </a>`;
}

export function articleList(ids, emptyText) {
  const items = ids.map((id) => getMeta(id)).filter(Boolean);
  if (!items.length) return `<div class="card"><div class="empty">${esc(emptyText)}</div></div>`;
  return `<div class="card"><div class="list">${items.map((a) => articleItem(a, `${esc(moduleById(a.module)?.short || '')}${a.act ? ', ' + esc(a.act) : ''}`)).join('')}</div></div>`;
}

export const pageHead = (title, lede = '', eyebrow = '') => `<header class="page-head">
  ${eyebrow ? `<div class="eyebrow">${eyebrow}</div>` : ''}
  <h1 class="page-title">${esc(title)}</h1>
  ${lede ? `<p class="page-lede">${lede}</p>` : ''}
</header>`;
