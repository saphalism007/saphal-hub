import { bindSearch, filterChips } from '../components/search.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

export function render({ query }) {
  return {
    title: 'Search',
    html: `${pageHead('Search', 'Every module, instantly, even offline.')}
      <div class="card" style="overflow:hidden">
        <div class="palette-input">${icon('Search')}<input id="q" type="search" placeholder="Section, standard, topic or keyword" aria-label="Search" autocomplete="off" spellcheck="false" enterkeyhint="search" /></div>
        <div class="palette-filters" id="filters">${filterChips('')}</div>
        <div class="palette-results" id="results" role="listbox"></div>
      </div>`,
    mount(root) {
      const input = root.querySelector('#q');
      const run = bindSearch({
        input,
        filters: root.querySelector('#filters'),
        results: root.querySelector('#results'),
        emptyHtml: '<div class="empty">Try a section number, a standard such as NAS 16, or a topic such as residence.</div>',
      });
      input.value = query.get('q') || '';
      run();
      if (matchMedia('(min-width: 960px)').matches) input.focus();
    },
  };
}
