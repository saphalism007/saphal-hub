// Acts and laws index (#/acts): every Act, Rules, Code and Directive the library covers, built from the
// articles' own `act` and `refs` fields, so it stays complete as articles are added. Each Act lists the
// articles that explain it with the sections they cite. Search filters Acts, sections and article titles.
import { articles } from '../lib/content.js';
import { moduleById } from '../config/modules.js';
import { esc } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';
import { actsOf } from '../lib/acts.js';

export function actIndex(list = articles) {
  const map = new Map();
  for (const a of list) for (const name of actsOf(a.act)) {
    if (!map.has(name)) map.set(name, []);
    map.get(name).push(a);
  }
  return [...map.entries()].map(([name, arts]) => ({ name, arts: arts.sort((x, y) => x.title.localeCompare(y.title)) }))
    .sort((a, b) => b.arts.length - a.arts.length || a.name.localeCompare(b.name));
}

export function render() {
  const idx = actIndex();
  return {
    title: 'Acts and laws index',
    html: `${pageHead('Acts and laws index', `${idx.length} Acts, Rules, Codes and Directives covered in this library, each with the articles that explain it and the sections they cite. Built from the articles, so it grows with them.`, '<a href="#/library">Library</a>')}
      <div class="lk-filter"><input class="input" type="search" id="ac-q" placeholder="Search an Act or section, for example Income Tax 88, Labour, Companies 81" aria-label="Search Acts"></div>
      <div id="ac-list">${idx.map((x) => `<details class="card ac-act" data-t="${esc(`${x.name} ${x.arts.map((a) => `${a.title} ${a.refs.join(' ')}`).join(' ')}`.toLowerCase())}">
        <summary class="ac-sum"><span class="grow t">${esc(x.name)}</span><span class="xsmall muted">${x.arts.length} ${x.arts.length === 1 ? 'article' : 'articles'}</span>${icon('ChevronDown')}</summary>
        <div class="list">${x.arts.map((a) => `<a class="list-item" href="#/a/${esc(a.id)}"><span class="grow"><span class="t">${esc(a.title)}</span><span class="s">${esc(moduleById(a.module)?.short || a.module)}${a.refs.length ? `. ${esc(a.refs.slice(0, 8).join(', '))}${a.refs.length > 8 ? ', and more' : ''}` : ''}</span></span>${icon('ChevronRight')}</a>`).join('')}</div>
      </details>`).join('')}</div>`,
    mount(root) {
      const q = root.querySelector('#ac-q');
      const onInput = () => {
        const t = q.value.trim().toLowerCase();
        root.querySelectorAll('.ac-act').forEach((d) => { const hit = !t || t.split(/\s+/).every((w) => d.dataset.t.includes(w)); d.hidden = !hit; if (t && hit) d.open = true; });
      };
      q.addEventListener('input', onInput);
      return () => q.removeEventListener('input', onInput);
    },
  };
}
