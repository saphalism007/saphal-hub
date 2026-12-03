// All user data lives in localStorage under one key. No backend, no tracking.
// Export and Import move it to and from a JSON file as a backup.

const KEY = 'scil.v1';
const DEFAULTS = () => ({
  bookmarks: [],        // article ids, newest first
  notes: {},            // articleId: [{ id, text, at }]
  highlights: {},       // articleId: [{ id, text, prefix, at }]
  recent: [],           // [{ id, at }], newest first, max 30
  progress: {},         // articleId: { pct, y, at }
  settings: { theme: 'system', textScale: 1, team: [] },
  clients: [],          // { id, name, pan, type, ticks, startBs, notes }
  deadlines: [],        // custom deadline items: { id, clientId, title, due (BS ISO), notes }
  deadlineDone: {},     // deadline key: time ticked done
  tasks: [],            // Work Hub: { id, clientId, title, notes, due 'YYYY-MM-DD', time, priority, status, assignee, repeat, checklist, createdAt, updatedAt, doneAt }
  docs: [],             // Notebook and diary: { id, kind: 'folder' | 'note' | 'diary', parentId, title, body, date 'YYYY-MM-DD', clientId, pinned, createdAt, updatedAt }
  profile: { private: null, items: [], done: {}, updatedAt: 0 }, // My Firm: private details, own renewals, renewals marked done
  timelogs: [],         // Time: { id, clientId, start, minutes, note, billedIn, updatedAt }
  timer: null,          // running timer { clientId, note, start }
  bills: [],            // Fee notes: { id, clientId, no, date 'YYYY-MM-DD', items: [{ id, text, amount }], vat, tdsRate, paid, paidAt, notes, createdAt, updatedAt }
  engagements: [],      // Portfolio tracker: { id 'clientId|fy|service', clientId, fy, service, status, note, updatedAt }
  routines: [],         // { id, title, every 'day' | 'week' | 'month', order, updatedAt }
  routineDone: {},      // 'routineId|period': time ticked
  audits: [],           // Audit files: { id, clientId, name, fy, sectors, team, materiality, due, items: { procId: { st, by, wp, note, at } }, updatedAt }
  doclists: [],         // Document checklists per client: { id, list, clientId, name, ticks: [docId], notes, updatedAt }
  tombstones: {},       // id: time deleted, so a merged backup does not bring a deleted record back
  lastBackupAt: null,
  lastSeenVersion: null,
});

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS();
    const d = JSON.parse(raw);
    return { ...DEFAULTS(), ...d, settings: { ...DEFAULTS().settings, ...(d.settings || {}) } };
  } catch { return DEFAULTS(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
  listeners.forEach((fn) => fn(state));
}

import { mergeState } from './work.js';

export const store = {
  get: () => state,
  subscribe: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
  update(fn) { fn(state); save(); },

  isBookmarked: (id) => state.bookmarks.includes(id),
  toggleBookmark(id) {
    const on = state.bookmarks.includes(id);
    state.bookmarks = on ? state.bookmarks.filter((x) => x !== id) : [id, ...state.bookmarks];
    save();
    return !on;
  },
  visit(id) {
    state.recent = [{ id, at: Date.now() }, ...state.recent.filter((r) => r.id !== id)].slice(0, 30);
    save();
  },
  setProgress(id, pct, y) {
    const prev = state.progress[id]?.pct || 0;
    state.progress[id] = { pct: Math.max(prev, pct), y, at: Date.now() };
    save();
  },
  addNote(id, text) {
    (state.notes[id] ||= []).unshift({ id: crypto.randomUUID?.() || String(Date.now()), text, at: Date.now() });
    save();
  },
  deleteNote(id, noteId) {
    state.notes[id] = (state.notes[id] || []).filter((n) => n.id !== noteId);
    state.tombstones[noteId] = Date.now();
    if (!state.notes[id].length) delete state.notes[id];
    save();
  },
  addHighlight(id, h) { (state.highlights[id] ||= []).push({ id: String(Date.now()), at: Date.now(), ...h }); save(); },
  deleteHighlight(id, hid) {
    state.highlights[id] = (state.highlights[id] || []).filter((h) => h.id !== hid);
    if (!state.highlights[id].length) delete state.highlights[id];
    save();
  },
  setting(k, v) { state.settings[k] = v; save(); },

  exportJson() {
    return JSON.stringify({ app: 'saphal-hub', exportedAt: new Date().toISOString(), data: state }, null, 2);
  },
  importJson(text) {
    const parsed = JSON.parse(text);
    const data = parsed.data || parsed;
    if (typeof data !== 'object' || !('bookmarks' in data)) throw new Error('This file is not a Saphal Hub backup.');
    state = { ...DEFAULTS(), ...data };
    save();
  },
  /** Combine a backup from another device with the data here; newer edits win. */
  mergeJson(text) {
    const parsed = JSON.parse(text);
    const data = parsed.data || parsed;
    if (typeof data !== 'object' || !('bookmarks' in data)) throw new Error('This file is not a Saphal Hub backup.');
    state = { ...DEFAULTS(), ...mergeState(state, { ...DEFAULTS(), ...data }) };
    save();
  },
  /** Merge another device's data object (from Drive sync) into this device. */
  mergeData(data) { state = { ...DEFAULTS(), ...mergeState(state, { ...DEFAULTS(), ...data }) }; save(); },
  /** Record a deletion so merging an older backup does not restore it. */
  forget(id) { state.tombstones[id] = Date.now(); },
  markBackup() { state.lastBackupAt = Date.now(); save(); },
  clear() { state = { ...DEFAULTS(), lastSeenVersion: state.lastSeenVersion }; save(); },
};
