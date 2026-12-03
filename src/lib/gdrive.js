// Sync through the owner's own Google Drive, in the hidden app data folder that only this app can see.
// No server of ours is involved: the browser talks to Google directly with a short lived access token.
// Sign in uses the OAuth redirect flow, which works inside an installed web app on iPhone and iPad.
//
// How a sync runs: download the Drive copy, merge it into this device (newer edit wins, deletions carry),
// then upload the merged copy if it differs from what Drive holds.

import { store } from './store.js';
import { SITE } from '../config/site.js';

const AUTH_KEY = 'scil.gd';            // { token, exp, connected, email, lastSync, lastError } kept apart from the backup
const FILE_NAME = 'saphal-hub-sync.json';
const SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const SYNCED = ['clients', 'tasks', 'docs', 'bills', 'timelogs', 'engagements', 'routines', 'routineDone', 'audits', 'doclists', 'profile', 'deadlines', 'deadlineDone', 'bookmarks', 'notes', 'highlights', 'tombstones'];

const listeners = new Set();
let auth = readAuth();
let busy = null;
let fileId = null;
let lastPushed = '';
let timer = null;

function readAuth() { try { return JSON.parse(localStorage.getItem(AUTH_KEY)) || {}; } catch { return {}; } }
function writeAuth(patch) {
  auth = { ...auth, ...patch };
  try { localStorage.setItem(AUTH_KEY, JSON.stringify(auth)); } catch { /* storage blocked */ }
  listeners.forEach((fn) => fn(status()));
}

export const clientId = () => SITE.googleClientId || store.get().settings.googleClientId || '';
export const hasToken = () => !!auth.token && auth.exp > Date.now() + 60000;
export const status = () => ({ connected: !!auth.connected, signedIn: hasToken(), email: auth.email || '', lastSync: auth.lastSync || null, error: auth.lastError || '', busy: !!busy, configured: !!clientId() });
export const onStatus = (fn) => (listeners.add(fn), () => listeners.delete(fn));
const redirectUri = () => location.origin + location.pathname;

/** Send the browser to Google to sign in. silent: no prompt if already signed in and consented. */
export function connect({ silent = false } = {}) {
  const id = clientId();
  if (!id) throw new Error('Add the Google client ID first.');
  const p = new URLSearchParams({
    client_id: id, redirect_uri: redirectUri(), response_type: 'token', scope: SCOPE,
    include_granted_scopes: 'true', state: `sh:${location.hash || '#/'}`,
  });
  if (silent) p.set('prompt', 'none');
  if (auth.email) p.set('login_hint', auth.email);
  location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${p}`);
}

export function disconnect() {
  const t = auth.token;
  writeAuth({ token: null, exp: 0, connected: false, email: '', lastSync: null, lastError: '' });
  if (t) fetch(`https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(t)}`, { method: 'POST' }).catch(() => {});
}

/** Run once at start, before the router: picks up the token Google returns in the address. */
export function handleRedirect() {
  const h = location.hash;
  if (!/(^#|&)(access_token|error)=/.test(h)) return false;
  const p = new URLSearchParams(h.slice(1));
  const back = (p.get('state') || '').startsWith('sh:') ? p.get('state').slice(3) : '#/settings';
  if (p.get('access_token')) {
    writeAuth({ token: p.get('access_token'), exp: Date.now() + (+p.get('expires_in') || 3600) * 1000, connected: true, lastError: '' });
    sessionStorage.setItem('scil.gd.justSignedIn', '1');
  } else {
    const err = p.get('error');
    writeAuth({ lastError: err === 'access_denied' ? 'Google access was not allowed.' : err === 'interaction_required' || err === 'login_required' ? 'Sign in again to keep syncing.' : `Google sign in failed (${err}).` });
  }
  history.replaceState(null, '', location.pathname + location.search + back);
  return true;
}

async function api(url, opts = {}) {
  const res = await fetch(url, { ...opts, headers: { Authorization: `Bearer ${auth.token}`, ...(opts.headers || {}) } });
  if (res.status === 401) { writeAuth({ token: null, exp: 0 }); throw new Error('expired'); }
  if (!res.ok) throw new Error(`Drive error ${res.status}`);
  return res;
}

const pick = (s) => Object.fromEntries(SYNCED.map((k) => [k, s[k]]).concat([['team', s.settings?.team || []]]));

async function findFile() {
  if (fileId) return fileId;
  const q = encodeURIComponent(`name='${FILE_NAME}'`);
  const r = await (await api(`https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id,modifiedTime)&orderBy=modifiedTime desc`)).json();
  fileId = r.files?.[0]?.id || null;
  return fileId;
}

async function upload(body) {
  const data = JSON.stringify({ app: 'saphal-hub', at: new Date().toISOString(), data: body });
  if (fileId) {
    await api(`https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: data });
  } else {
    const meta = { name: FILE_NAME, parents: ['appDataFolder'], mimeType: 'application/json' };
    const form = new FormData();
    form.append('metadata', new Blob([JSON.stringify(meta)], { type: 'application/json' }));
    form.append('file', new Blob([data], { type: 'application/json' }));
    const r = await (await api('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id', { method: 'POST', body: form })).json();
    fileId = r.id;
  }
}

async function whoAmI() {
  try {
    const r = await (await api('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)')).json();
    if (r.user?.emailAddress) writeAuth({ email: r.user.emailAddress });
  } catch { /* not essential */ }
}

/** Pull, merge, push. Returns 'synced', 'offline', 'signed-out' or throws. */
export function syncNow() {
  if (busy) return busy;
  busy = (async () => {
    if (!auth.connected) return 'signed-out';
    if (!hasToken()) { writeAuth({ lastError: 'Sign in again to keep syncing.' }); return 'signed-out'; }
    if (!navigator.onLine) return 'offline';
    listeners.forEach((fn) => fn(status()));
    try {
      if (!auth.email) whoAmI();
      const id = await findFile();
      let remote = null;
      if (id) remote = (await (await api(`https://www.googleapis.com/drive/v3/files/${id}?alt=media`)).json())?.data || null;
      const remoteStr = remote ? JSON.stringify(pick({ ...remote, settings: { team: remote.team } })) : '';
      if (remote) store.mergeData({ ...remote, settings: { team: remote.team || [] } });
      const merged = pick(store.get());
      const mergedStr = JSON.stringify(merged);
      if (mergedStr !== remoteStr) await upload(merged);
      lastPushed = mergedStr;
      writeAuth({ lastSync: Date.now(), lastError: '' });
      return 'synced';
    } catch (e) {
      if (e.message !== 'expired') writeAuth({ lastError: navigator.onLine ? e.message : '' });
      else writeAuth({ lastError: 'Sign in again to keep syncing.' });
      throw e;
    } finally { busy = null; listeners.forEach((fn) => fn(status())); }
  })();
  return busy;
}

/** Start automatic sync: shortly after each change, when the app comes back to the front, and every two minutes while open. */
export function startAutoSync() {
  if (!auth.connected) return;
  // A connected device whose token has expired goes to Google once per launch, silently; it comes straight back.
  if (!hasToken() && clientId() && navigator.onLine && !sessionStorage.getItem('scil.gd.tried')) {
    sessionStorage.setItem('scil.gd.tried', '1');
    connect({ silent: true });
    return;
  }
  const quiet = () => syncNow().catch(() => {});
  store.subscribe((s) => {
    if (JSON.stringify(pick(s)) === lastPushed) return;
    clearTimeout(timer);
    timer = setTimeout(quiet, 3000);
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) quiet(); });
  window.addEventListener('online', quiet);
  setInterval(() => { if (!document.hidden) quiet(); }, 120000);
  quiet();
}

