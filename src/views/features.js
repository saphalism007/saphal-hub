// All features (#/features): every screen in the app grouped by what you want to do, with a filter.
import { FEATURE_GROUPS } from '../config/features.js';
import { MODULES } from '../config/modules.js';
import { esc, modVars } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

export function render() {
  const total = FEATURE_GROUPS.reduce((n, g) => n + g.items.length, 0);
  return {
    title: 'All features',
    html: `${pageHead('All features', `Everything in Saphal Hub in one place, ${total} screens grouped by what you want to do, plus ${MODULES.length} library modules. Type to filter.`)}
      <div class="lk-filter"><input class="input" type="search" id="ft-q" placeholder="What do you want to do? For example capital gains, ward, audit, bill" aria-label="Filter features"></div>
      ${FEATURE_GROUPS.map((g) => `<section class="section ft-group"><div class="section-head"><h2 class="section-title">${esc(g.title)}</h2><span class="small muted">${esc(g.blurb)}</span></div>
        <div class="grid">${g.items.map((x) => `<a class="card mod-card ft-item" href="${x.href}" data-t="${esc(`${x.label} ${x.blurb} ${g.title}`.toLowerCase())}"><div class="mod-card-head"><span class="mod-icon">${icon(x.icon)}</span><h3>${esc(x.label)}</h3></div><p>${esc(x.blurb)}</p></a>`).join('')}</div></section>`).join('')}
      <section class="section ft-group"><div class="section-head"><h2 class="section-title">Library modules</h2></div>
        <div class="card list">${MODULES.map((m) => `<a class="list-item mod-scope ft-item" href="#/m/${m.id}" style="${modVars(m)}" data-t="${esc(`${m.title} ${m.blurb}`.toLowerCase())}"><span class="grow"><span class="t">${esc(m.title)}</span><span class="s">${esc(m.blurb)}</span></span>${icon('ChevronRight')}</a>`).join('')}</div></section>`,
    mount(root) {
      const q = root.querySelector('#ft-q');
      const on = () => {
        const t = q.value.trim().toLowerCase();
        root.querySelectorAll('.ft-item').forEach((el) => { el.hidden = !!t && !t.split(/\s+/).every((w) => el.dataset.t.includes(w)); });
        root.querySelectorAll('.ft-group').forEach((g) => { g.hidden = ![...g.querySelectorAll('.ft-item')].some((el) => !el.hidden); });
      };
      q.addEventListener('input', on);
      return () => q.removeEventListener('input', on);
    },
  };
}
