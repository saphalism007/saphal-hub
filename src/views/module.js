import { moduleById } from '../config/modules.js';
import { articlesIn } from '../lib/content.js';
import { icon } from '../lib/icons.js';
import { esc } from '../lib/dom.js';
import { articleItem } from './_parts.js';

export function render({ params }) {
  const m = moduleById(params.module);
  if (!m) return import('./notfound.js').then((v) => v.render());
  const toc = m.sections.length > 1
    ? `<nav class="btn-row" aria-label="Sections" style="margin-bottom:var(--s-2)">${m.sections.map((s) => `<a class="btn btn-quiet" href="#/m/${m.id}?s=${s.id}" data-jump="${s.id}">${esc(s.title)}</a>`).join('')}</nav>`
    : '';
  const sections = m.sections.map((s) => {
    const list = articlesIn(m.id, s.id);
    const body = s.comingSoon
      ? `<div class="card card-pad"><p><span class="flag flag-soon">Coming soon</span></p><p class="small muted" style="margin-top:var(--s-2)">${esc(s.planned[0] || '')}</p></div>`
      : list.length
        ? `<div class="card"><div class="list">${list.map((a) => articleItem(a)).join('')}</div></div>`
        : `<div class="card card-pad">
             <p class="small muted" style="margin-bottom:var(--s-3)">${s.phase ? `Articles for this section are written in Phase ${s.phase}. Planned coverage:` : 'Planned coverage:'}</p>
             <ul class="planned">${s.planned.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
           </div>`;
    return `<section class="section" id="sec-${s.id}">
      <div class="section-head"><h2 class="section-title">${esc(s.title)}</h2>${list.length ? `<span class="xsmall muted">${list.length} article${list.length === 1 ? '' : 's'}</span>` : ''}</div>
      ${body}
    </section>`;
  }).join('');

  const html = `<header class="page-head">
      <div class="eyebrow"><a href="#/library">Library</a></div>
      <div style="display:flex;gap:var(--s-3);align-items:center">
        <span class="mod-icon" style="width:44px;height:44px;border-radius:11px">${icon(m.icon)}</span>
        <h1 class="page-title">${esc(m.title)}</h1>
      </div>
      <p class="page-lede">${esc(m.blurb)}</p>
    </header>
    ${toc}
    ${sections}`;

  return {
    title: m.short === 'AFR' || m.short === 'AFM' ? m.short : m.title,
    module: m.id,
    html,
    mount(root) {
      const jump = (id) => root.querySelector(`#sec-${id}`)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      const onClick = (e) => { const a = e.target.closest('[data-jump]'); if (a) { e.preventDefault(); jump(a.dataset.jump); } };
      root.addEventListener('click', onClick);
      const s = new URLSearchParams(location.hash.split('?')[1] || '').get('s');
      if (s) requestAnimationFrame(() => jump(s));
      return () => root.removeEventListener('click', onClick);
    },
  };
}
