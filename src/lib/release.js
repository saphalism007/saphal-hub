// Version tally: compares the version this copy is running with the release on the live site (version.json,
// written at build and never cached by the service worker). "Tallied" means they are the same.
import release from 'virtual:version';

const KEY = 'scil.rel';
const listeners = new Set();
let state = read() || { local: release.version, live: '', status: 'unknown', at: 0 };
state.local = release.version;
if (state.live) state.status = state.live === release.version ? 'tallied' : cmp(state.live, release.version) > 0 ? 'behind' : 'ahead';

function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }
function cmp(a, b) {
  const x = String(a).split('.').map(Number); const y = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); }
  return 0;
}

export const releaseState = () => state;
export const onRelease = (fn) => (listeners.add(fn), () => listeners.delete(fn));

/** status: tallied, behind (a newer release is live), ahead (this copy is newer, for example the dev build), unknown */
export async function checkRelease() {
  if (!navigator.onLine) return state;
  try {
    const res = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(String(res.status));
    const live = (await res.json()).version;
    const c = cmp(live, release.version);
    state = { local: release.version, live, status: c === 0 ? 'tallied' : c > 0 ? 'behind' : 'ahead', at: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* blocked */ }
  } catch { /* offline or dev server: keep the last known state */ }
  listeners.forEach((fn) => fn(state));
  return state;
}

export function tallyText(s = state) {
  if (s.status === 'tallied') return `v${s.local}, tallied with the live release`;
  if (s.status === 'behind') return `v${s.local} here, v${s.live} is live: refresh to update`;
  if (s.status === 'ahead') return `v${s.local} here, newer than the live v${s.live}`;
  return `v${s.local}, live release not checked yet`;
}
