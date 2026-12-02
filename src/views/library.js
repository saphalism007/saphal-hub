import { MODULES } from '../config/modules.js';
import { articles } from '../lib/content.js';
import { moduleGrid, pageHead } from './_parts.js';
import { icon } from '../lib/icons.js';

export function render() {
  const html = `${pageHead('Library', `Every module in one place. ${articles.length} article${articles.length === 1 ? '' : 's'} so far, growing phase by phase. Everything here works offline.`)}
    <div class="btn-row" style="margin-bottom:var(--s-5)">
      <button class="btn" type="button" data-action="open-search">${icon('Search')}Search the library</button>
      <a class="btn" href="#/saved">${icon('Bookmark')}Bookmarks and notes</a>
    </div>
    ${moduleGrid(MODULES)}`;
  return { title: 'Library', html };
}
