// Access to library content: the eager manifest, lazy article bodies and the lazy search index.
import manifest from 'virtual:content-manifest';
import { MODULES, moduleById } from '../config/modules.js';
import { SEARCH_OPTIONS } from './search-options.js';

const loaders = import.meta.glob('/content/**/*.md');
const byId = new Map(manifest.map((a) => [a.id, a]));

export const articles = manifest;
export const getMeta = (id) => byId.get(id);
export const articlesIn = (moduleId, sectionId) =>
  manifest.filter((a) => a.module === moduleId && (!sectionId || a.section === sectionId))
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
export const countIn = (moduleId) => manifest.filter((a) => a.module === moduleId).length;

/** Fetch every article and the search index quietly, a few at a time, so the library works offline.
 * Runs once per version, only when online and the offline copy is active. */
export async function warmArticles(version) {
  try {
    if (!navigator.onLine || !navigator.serviceWorker?.controller) return;
    if (localStorage.getItem('scil.warm') === version) return;
    const list = Object.values(loaders);
    for (let i = 0; i < list.length; i += 6) {
      await Promise.all(list.slice(i, i + 6).map((l) => l().catch(() => {})));
      await new Promise((r) => setTimeout(r, 120));
    }
    await import('virtual:search-index').catch(() => {});
    localStorage.setItem('scil.warm', version);
  } catch { /* try again next time */ }
}

export async function loadArticle(id) {
  const load = loaders[`/content/${id}.md`];
  if (!load) return null;
  const mod = await load();
  return mod.default;
}

/** Previous and next article within the same module, in reading order. */
export function neighbours(id) {
  const a = byId.get(id);
  if (!a) return {};
  const m = moduleById(a.module);
  const order = (m?.sections || []).flatMap((s) => articlesIn(a.module, s.id));
  const i = order.findIndex((x) => x.id === id);
  return { prev: order[i - 1], next: order[i + 1] };
}

let searchPromise;
export function getSearch() {
  searchPromise ||= Promise.all([import('minisearch'), import('virtual:search-index')]).then(
    ([{ default: MiniSearch }, { default: json }]) => MiniSearch.loadJSON(json, SEARCH_OPTIONS),
  );
  return searchPromise;
}

export async function search(query, moduleId) {
  const q = query.trim();
  if (!q) return [];
  const ms = await getSearch();
  const opts = moduleId ? { filter: (r) => r.module === moduleId } : {};
  let res = ms.search(q, opts);
  if (!res.length) res = ms.search(q, { ...opts, combineWith: 'OR' });
  return res.slice(0, 40);
}

export { MODULES };
