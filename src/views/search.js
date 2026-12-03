import { bindSearch, filterChips, SEARCH_HINT } from '../components/search.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

export function render({ query }) {
  return {
    title: 'Search',
    html: `${pageHead('Search', 'Everything in the app, from the first letter, even offline.')}
      <div class="card" style="overflow:hidden">
        <div class="palette-input">${icon('Search')}<input id="q" type="search" placeholder="Search everything: a section, rate, client, note or tool" aria-label="Search" autocomplete="off" spellcheck="false" enterkeyhint="search" /></div>
        <div class="palette-filters" id="filters">${filterChips('')}</div>
        <div class="palette-results" id="results" role="listbox"></div>
      </div>`,
    mount(root) {
      const input = root.querySelector('#q');
      const run = bindSearch({
        input,
        filters: root.querySelector('#filters'),
        results: root.querySelector('#results'),
        emptyHtml: SEARCH_HINT,
        perGroup: 8,
      });
      input.value = query.get('q') || '';
      if (input.value) run(); else root.querySelector('#results').innerHTML = SEARCH_HINT;
      if (matchMedia('(min-width: 960px)').matches) input.focus();
    },
  };
}
