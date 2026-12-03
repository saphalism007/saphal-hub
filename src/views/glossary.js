// Nepali and English glossary (#/glossary): terms from notices, Acts and forms, searchable either way.
import { GLOSSARY } from '../config/glossary.js';
import { esc } from '../lib/dom.js';
import { pageHead } from './_parts.js';

export function render() {
  const n = GLOSSARY.reduce((s, g) => s + g.terms.length, 0);
  return {
    title: 'Glossary',
    html: `${pageHead('Nepali and English glossary', `${n} terms from notices, Acts, forms and client conversations. Type in either language.`)}
      <div class="lk-filter"><input class="input" type="search" id="gl-q" placeholder="Search, for example उपदान or gratuity" aria-label="Search the glossary"></div>
      <div id="gl-list">${GLOSSARY.map((g) => `<section class="section"><div class="section-head"><h2 class="section-title">${esc(g.title)}</h2></div>
        <div class="card"><div class="list">${g.terms.map(([np, en, note]) => `<div class="list-item gl-row" data-t="${esc(`${np} ${en} ${note}`.toLowerCase())}"><span class="grow"><span class="t" lang="ne">${esc(np)}</span><span class="s">${esc(en)}${note ? `. ${esc(note)}` : ''}</span></span></div>`).join('')}</div></div></section>`).join('')}</div>`,
    mount(root) {
      const q = root.querySelector('#gl-q');
      const onInput = () => {
        const t = q.value.trim().toLowerCase();
        root.querySelectorAll('#gl-list .section').forEach((sec) => {
          let any = false;
          sec.querySelectorAll('.gl-row').forEach((r) => { const hit = !t || r.dataset.t.includes(t); r.hidden = !hit; any ||= hit; });
          sec.hidden = !any;
        });
      };
      q.addEventListener('input', onInput);
      return () => q.removeEventListener('input', onInput);
    },
  };
}
