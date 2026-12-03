// Hash router. Hash routes work on GitHub Pages and offline with no server rewrites.
// Routes:  #/  #/library  #/m/<module>  #/a/<module>/<section>/<slug>  #/tools  #/tools/<id>
//          #/work  #/work/client/<id>  #/deadlines  #/search  #/saved  #/settings  #/versions

const routes = [];
let current = null;
let onChange = () => {};

export function route(pattern, load) {
  const keys = [];
  const re = new RegExp('^' + pattern.replace(/:(\w+)\*/g, (_, k) => (keys.push(k), '(.+)')).replace(/:(\w+)/g, (_, k) => (keys.push(k), '([^/]+)')) + '/?$');
  routes.push({ re, keys, load, pattern });
}

export function parse(hash = location.hash) {
  const raw = hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  for (const r of routes) {
    const m = path.match(r.re);
    if (m) {
      const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
      return { ...r, params, query: new URLSearchParams(qs || ''), path };
    }
  }
  return { pattern: '404', params: {}, query: new URLSearchParams(), path, load: routes.find((r) => r.pattern === '404')?.load };
}

export const navigate = (to) => { location.hash = to; };
export const allRoutes = () => routes;
export const currentRoute = () => current;

export function startRouter(handler) {
  onChange = handler;
  const go = () => { current = parse(); onChange(current); };
  window.addEventListener('hashchange', go);
  go();
}
