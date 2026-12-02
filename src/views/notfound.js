import { pageHead } from './_parts.js';
export function render() {
  return { title: 'Not found', html: `${pageHead('Page not found', 'This page does not exist, or the article has moved. Try the Library or Search.')}<div class="btn-row"><a class="btn btn-primary" href="#/library">Open the Library</a><a class="btn" href="#/search">Search</a></div>` };
}
