// One search over everything in the app: library articles (titles, summaries, tags and full text), modules and
// sections, tools, every rate, penalties, checklists, compliances, links, services, pages, and the owner's own
// clients, tasks, diary entries, notes and folders. Results appear from the first letter and narrow as you type.
import { articles, search as searchArticles } from './content.js';
import { MODULES, moduleById } from '../config/modules.js';
import { TOOLS } from '../config/tools.js';
import { LINK_GROUPS } from '../config/links.js';
import { CHECKLISTS } from '../config/checklists.js';
import { DOC_LISTS } from '../config/doc-checklists.js';
import { COUNTRIES } from '../config/countries.js';
import { COMPLIANCES } from '../config/compliance.js';
import { PENALTIES } from '../config/penalties.js';
import { SERVICES } from '../config/services.js';
import { RATES } from '../config/rates.js';
import { LEARN_ITEMS } from '../config/github.js';
import { GLOSSARY } from '../config/glossary.js';
import { REGISTRATIONS, FIRM } from '../config/firm.js';
import { JOURNALS } from '../config/journals.js';
import { ENTRIES as BOOK_ENTRIES, INDUSTRIES } from '../config/books/index.js';
import { ACCOUNTS as BOOK_ACCOUNTS } from '../config/books/accounts.js';
import { STANDARDS } from '../config/standards.js';
import { store } from './store.js';

export const KINDS = [
  ['article', 'Library', 'BookOpen'], ['tool', 'Tools', 'Calculator'], ['journal', 'Journal entries', 'BookText'], ['standard', 'Standards', 'BookOpenCheck'], ['rate', 'Rates', 'Percent'], ['penalty', 'Penalties', 'Gavel'],
  ['client', 'Clients', 'Users'], ['task', 'Tasks', 'ListTodo'], ['doc', 'Diary and notes', 'NotebookPen'], ['checklist', 'Checklists', 'ListChecks'],
  ['compliance', 'Deadlines', 'CalendarClock'], ['excel', 'Excel functions and formulas', 'FileSpreadsheet'], ['office', 'Word and PowerPoint', 'FileType'], ['module', 'Modules', 'Library'], ['link', 'Links', 'Globe'], ['page', 'Pages', 'Compass'],
];
export const KIND_LABEL = Object.fromEntries(KINDS.map(([k, l]) => [k, l]));
export const KIND_ICON = Object.fromEntries(KINDS.map(([k, , i]) => [k, i]));
// Filter chips group a few kinds together.
export const FILTERS = [['', 'All'], ['article', 'Library'], ['tool,rate,penalty,journal,standard', 'Tools and rates'], ['client,task,checklist,compliance', 'Work'], ['doc', 'Notes'], ['excel,office', 'Office apps'], ['link,module,page', 'Links and pages']];

const PAGES = [
  ['Home', '#/', 'start today dashboard'], ['Library', '#/library', 'modules articles'], ['Tools', '#/tools', 'calculators'],
  ['Work: Today', '#/work', 'to do daily list reminders'], ['Work: Tasks', '#/work?v=tasks', 'all tasks'], ['Work: Clients', '#/work?v=clients', 'client list'],
  ['Work: Checklists', '#/work?v=templates', 'templates compliance checklist'], ['Deadlines', '#/deadlines', 'due dates statutory compliance calendar'],
  ['Diary', '#/notebook', 'daily diary journal fiscal year month day'], ['Notebook', '#/notebook?v=notes', 'folders files notes'],
  ['Bookmarks and notes', '#/saved', 'saved highlights'], ['My Firm', '#/firm', 'my firm profile cv registration renewal cop membership pan website casaphalmaharjan contact card passport citizenship private'], ['Time', '#/time', 'timer time tracking hours billable timesheet'], ['Drafts and letters', '#/drafts', 'engagement letter representation letter board minute agm notice confirmation consent letter template draft'], ['Client portfolio', '#/portfolio', 'portfolio clients fees billed outstanding hours engagement tracker status audit progress board'], ['Engagement tracker', '#/portfolio?v=tracker', 'engagement tracker status board audit itr vat tds ocr progress'], ['Routines', '#/routine', 'routine daily weekly monthly checklist habit tick'], ['Audit files', '#/audit', 'audit file programme procedures working papers assign team staff fieldwork review completion bank cooperative ngo sector checklist'], ['Acts and laws index', '#/acts', 'acts laws index sections income tax vat companies labour rules directives legislation'], ['NFRS and NAS standards', '#/standards', 'nfrs nas ifrs ias accounting standards encyclopedia standard by standard'], ['Journal entries', '#/journal', 'accounting entries debit credit double entry journal voucher'], ['Books by industry', '#/books', 'bookkeeping industry journal entries chart of accounts closing entries trial balance construction hydropower ngo school hotel hospital investment private equity'], ['Chart of accounts', '#/books/coa', 'chart of accounts ledger heads balance sheet profit loss mapping'], ['Opening to closing', '#/books/guide', 'golden rules accounting equation cycle closing entries debit credit'], ['Penalties, fines, fees and interest', '#/fines', 'penalty fine fee interest table late filing ocr'], ['Fee bills', '#/bills', 'invoice fee note billing outstanding receivable payment'], ['Client messages', '#/messages', 'templates reminder viber whatsapp sms email nepali document request'], ['Glossary', '#/glossary', 'nepali english terms words meaning dictionary tax legal'], ['Compliance finder', '#/comply', 'which compliances apply wizard client duties obligations checklist new client'], ['AI assistants', '#/ai', 'claude chatgpt gemini notebooklm notebook lm ask ai chat openai google anthropic'], ['Learning hub', '#/learn', 'github projects study apps education saphal'], ['Important links', '#/links', 'ird ocr websites official'], ['Our services', '#/services', 'firm services contact'],
  ['Settings', '#/settings', 'backup sync google drive theme text size team'], ['Version history', '#/versions', 'changelog what is new updates'],
  ['Search', '#/search', 'find'],
  ['All features', '#/features', 'all features directory everything menu screens map'],
  ['Foreign clients desk', '#/foreign', 'foreign company client branch office liaison subsidiary joint venture fdi international china india usa uk australia uae saudi japan treaty'],
  ['Document checklists', '#/checklists', 'documents checklist register company firm ward tax clearance pan vat close liquidation deregistration share transfer director capital ngo branch foreign investment'],
];

const norm = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');
const pctS = (r) => `${+(r * 100).toFixed(2)}%`;

let staticItems = null;
function buildStatic() {
  const out = [];
  for (const a of articles) {
    const m = moduleById(a.module);
    out.push({ kind: 'article', id: a.id, title: a.title, sub: a.summary, where: m?.short || a.module, href: `#/a/${a.id}`, keys: [a.act, ...(a.refs || []), ...(a.tags || [])].join(' '), mod: a.module });
  }
  for (const m of MODULES) {
    out.push({ kind: 'module', id: `m-${m.id}`, title: m.title, sub: m.blurb, href: `#/m/${m.id}`, keys: m.short, mod: m.id });
    for (const s of m.sections) out.push({ kind: 'module', id: `s-${m.id}-${s.id}`, title: s.title, sub: `Section of ${m.title}`, href: `#/m/${m.id}?s=${s.id}`, keys: '', mod: m.id });
  }
  for (const t of TOOLS) out.push({ kind: 'tool', id: `t-${t.id}`, title: t.title, sub: t.blurb, href: t.href || `#/tools/${t.id}`, keys: `${t.keys || ''} calculator ${t.group}` });
  for (const t of RATES.tds.items) out.push({ kind: 'rate', id: `r-tds-${t.id}`, title: `TDS: ${t.label}`, sub: pctS(t.rate), href: '#/tools/rates', keys: 'tds withholding rate' });
  for (const b of RATES.slabs.bands) out.push({ kind: 'rate', id: `r-slab-${b.upto}`, title: `Tax slab: ${b.label}`, sub: pctS(b.rate), href: '#/tools/rates', keys: 'slab individual salary income tax rate' });
  const C = RATES.corporate;
  [['General entity rate', C.general], ['Banks and financial institutions', C.banksAndFinance], ['Telecom and internet', C.telecomInternet], ['Special industry', C.specialIndustry], ['Capital market businesses', C.capitalMarket]]
    .forEach(([l, r]) => out.push({ kind: 'rate', id: `r-corp-${l}`, title: `Entity tax: ${l}`, sub: pctS(r), href: '#/tools/rates', keys: 'corporate company tax rate' }));
  out.push({ kind: 'rate', id: 'r-vat', title: 'VAT standard rate', sub: pctS(RATES.vat.standard), href: '#/tools/rates', keys: 'vat value added tax' });
  out.push({ kind: 'rate', id: 'r-ssf', title: 'SSF contribution', sub: `${pctS(RATES.labour.ssf.employer)} employer, ${pctS(RATES.labour.ssf.employee)} employee`, href: '#/tools/rates', keys: 'social security fund payroll' });
  out.push({ kind: 'rate', id: 'r-minwage', title: 'Minimum wage', sub: `${RATES.labour.minimumMonthly.toLocaleString('en-IN')} a month`, href: '#/tools/rates', keys: 'minimum salary labour' });
  Object.entries(RATES.depreciation.pools).forEach(([k, p]) => out.push({ kind: 'rate', id: `r-dep-${k}`, title: `Depreciation pool ${k}: ${p.label}`, sub: pctS(p.rate), href: '#/tools/rates', keys: 'depreciation schedule 2' }));
  for (const j of JOURNALS) out.push({ kind: 'journal', id: `j-${j.id}`, title: j.title, sub: j.when, href: `#/journal?e=${j.id}`, keys: `journal entry ${j.lines.map((l) => l[1]).join(' ')} ${j.ref}` });
  for (const i of INDUSTRIES) out.push({ kind: 'page', id: `bi-${i.id}`, title: `Books: ${i.name}`, sub: i.blurb, href: `#/books/i/${i.id}`, keys: 'books by industry journal entries bookkeeping accounts' });
  for (const e of BOOK_ENTRIES) out.push({ kind: 'journal', id: `b-${e.id}`, title: e.title, sub: e.when, href: `#/books/e/${e.id}`, keys: `books journal entry ${e.lines.map((l) => BOOK_ACCOUNTS[l[1]].name).join(' ')} ${e.ref} ${e.inds.join(' ')}` });
  for (const s of STANDARDS) out.push({ kind: 'standard', id: `std-${s.id}`, title: `${s.code}: ${s.title}`, sub: s.scope, href: `#/standards?s=${s.id}`, keys: `nfrs nas ifrs ias standard ${s.key.join(' ')} ${(s.nepal || []).join(' ')}` });
  for (const p of PENALTIES) out.push({ kind: 'penalty', id: `p-${p.id}`, title: p.title, sub: `${p.act}, section ${p.section}. ${p.basis}`, href: `#/tools/penalty?id=${p.id}`, keys: `fine interest late ${p.section}` });
  for (const c of COUNTRIES) out.push({ kind: 'page', id: `cty-${c.id}`, title: `Foreign client from ${c.name}`, sub: `${c.treaty ? 'Tax treaty with Nepal' : 'No tax treaty with Nepal'}. ${c.framework}, year end ${c.yearEnd}`, href: `#/foreign?c=${c.id}`, keys: `foreign client country ${c.name} ${c.currency} treaty dtaa branch` });
  for (const d of DOC_LISTS) out.push({ kind: 'checklist', id: `dl-${d.id}`, title: `Documents: ${d.title}`, sub: `${d.office}. ${d.docs.length} items`, href: `#/checklists?l=${d.id}`, keys: `documents checklist ${d.docs.map((x) => x[1]).join(' ')}` });
  for (const c of CHECKLISTS) out.push({ kind: 'checklist', id: `c-${c.id}`, title: c.title, sub: `${c.group} checklist, ${c.steps.length} steps`, href: '#/work?v=templates', keys: c.steps.join(' ') });
  for (const c of COMPLIANCES) out.push({ kind: 'compliance', id: `d-${c.id}`, title: c.label, sub: 'Statutory deadline', href: '#/deadlines', keys: `${c.short} due date` });
  for (const g of LINK_GROUPS) for (const [name, url, note] of g.links) out.push({ kind: 'link', id: `l-${url}`, title: name, sub: note, href: url, external: true, keys: `${g.title} ${url}` });
  for (const x of LEARN_ITEMS) out.push({ kind: 'link', id: `gh-${x.repo}`, title: x.name, sub: x.note, href: x.site || x.source, external: true, keys: `github learning hub study ${x.tags} ${x.repo}` });
  for (const r of REGISTRATIONS) out.push({ kind: 'page', id: `fr-${r.label}`, title: `My Firm: ${r.label} ${r.value}`, sub: r.detail, href: '#/firm', keys: `firm my registration ican cop membership pan ward ${FIRM.name}` });
  for (const g of GLOSSARY) for (const [np, en, note] of g.terms) out.push({ kind: 'page', id: `gl-${np}`, title: `${en} (${np})`, sub: `Glossary, ${g.title}${note ? `. ${note}` : ''}`, href: '#/glossary', keys: `glossary nepali ${np}` });
  for (const g of SERVICES) out.push({ kind: 'page', id: `sv-${g.heading}`, title: `Service: ${g.heading}`, sub: g.items.join(', '), href: '#/services', keys: 'services firm' });
  for (const [title, href, keys] of PAGES) out.push({ kind: 'page', id: `pg-${href}`, title, sub: '', href, keys });
  return out.map((x) => ({ ...x, _t: norm(x.title), _k: norm(`${x.sub} ${x.keys} ${x.where || ''}`) }));
}

function userItems() {
  const s = store.get();
  const cn = (id) => s.clients.find((c) => c.id === id)?.name || '';
  const out = [];
  for (const c of s.clients) out.push({ kind: 'client', id: `cl-${c.id}`, title: c.name, sub: [c.group, c.pan && `PAN ${c.pan}`, c.contact, c.phone, c.archived && 'Archived'].filter(Boolean).join('. '), href: `#/work/client/${c.id}`, keys: `${c.email || ''} ${c.address || ''} ${c.notes || ''} ${(c.reqs || []).map((r) => r.text).join(' ')} ${(c.log || []).map((l) => l.text).join(' ')}` });
  for (const t of s.tasks) out.push({ kind: 'task', id: `tk-${t.id}`, title: t.title, sub: [cn(t.clientId), t.due, t.status === 'done' ? 'Done' : '', t.assignee].filter(Boolean).join('. '), href: t.clientId ? `#/work/client/${t.clientId}` : '#/work?v=tasks', keys: `${t.notes || ''} ${(t.checklist || []).map((c) => c.text).join(' ')}`, done: t.status === 'done' });
  for (const d of s.docs || []) {
    const first = (d.title || (d.body || '').split('\n').find((l) => l.trim()) || (d.kind === 'folder' ? 'Folder' : 'Untitled')).slice(0, 120);
    out.push({ kind: 'doc', id: `doc-${d.id}`, title: d.kind === 'diary' ? `Diary ${d.date}: ${first}` : first, sub: [d.kind === 'folder' ? 'Folder' : d.kind === 'diary' ? 'Diary' : 'Note', cn(d.clientId)].filter(Boolean).join('. '), href: d.kind === 'folder' ? `#/notebook?v=notes&f=${d.id}` : `#/notebook/${d.id}`, keys: d.body || '' });
  }
  for (const [aid, list] of Object.entries(s.notes || {})) for (const n of list) out.push({ kind: 'doc', id: `an-${n.id}`, title: n.text.slice(0, 100), sub: 'Note on an article', href: `#/a/${aid}`, keys: n.text });
  return out.map((x) => ({ ...x, _t: norm(x.title), _k: norm(`${x.sub} ${x.keys}`) }));
}

// Excel functions and advanced formulas load on the first search of two or more letters.
let excelPool = null;
async function excelItems() {
  if (excelPool) return excelPool;
  const [{ excelFunctions }, { MIXED }] = await Promise.all([import('../config/excel-functions.js'), import('../config/excel-mixed.js')]);
  const out = excelFunctions().map((f) => ({ kind: 'excel', id: `xf-${f.name}`, title: f.name, sub: `${f.desc} ${f.cat}.`, href: `#/excel/f/${encodeURIComponent(f.name)}`, keys: `excel function formula ${f.cat} ${f.args}` }));
  for (const m of MIXED) out.push({ kind: 'excel', id: `xm-${m.id}`, title: m.t, sub: `Advanced formula: ${m.formula}`, href: `#/excel/m/${m.id}`, keys: `excel formula ${m.fns.join(' ')} ${m.s} ${m.real.join(' ')}` });
  excelPool = out.map((x) => ({ ...x, _t: norm(x.title), _k: norm(`${x.sub} ${x.keys}`) }));
  return excelPool;
}

let officePool = null;
async function officeItems() {
  if (officePool) return officePool;
  const { OFFICE_APPS } = await import('../config/office-apps.js');
  const out = [];
  for (const app of Object.values(OFFICE_APPS)) {
    const d = await app.load();
    for (const f of d.features) out.push({ kind: 'office', id: `${app.id}-f-${f.id}`, title: `${f.name} (${app.short})`, sub: `${f.what} ${f.path.join(', ')}.`, href: `#${app.base}/f/${f.id}`, keys: `${app.short} ${f.tab} ${f.use}` });
    for (const c of d.catalog) {
      if (app.id === 'word') out.push({ kind: 'office', id: `word-x-${c.name}`, title: `${c.name} field (Word)`, sub: `${c.what} ${c.example}`, href: `#/word/x/${encodeURIComponent(c.name)}`, keys: `word field code ${c.cat} ${c.syntax}` });
      else out.push({ kind: 'office', id: `ppt-x-${c.id}`, title: `${c.name} (PowerPoint ${c.kind.toLowerCase()})`, sub: `${c.what} ${c.grp}.`, href: `#/powerpoint/x/${c.id}`, keys: `powerpoint ${c.grp} ${c.when} animation transition` });
    }
    for (const r of d.recipes) out.push({ kind: 'office', id: `${app.id}-m-${r.id}`, title: r.t, sub: `${app.short} recipe: ${r.s}`, href: `#${app.base}/m/${r.id}`, keys: `${app.short} ${r.real.join(' ')} ${(r.uses || []).join(' ')}` });
  }
  officePool = out.map((x) => ({ ...x, _t: norm(x.title), _k: norm(`${x.sub} ${x.keys}`) }));
  return officePool;
}

/** Score one item for the query terms. Every term must match somewhere. */
function score(x, terms, whole) {
  let total = 0;
  const words = x._t.split(/[^a-z0-9ऀ-ॿ]+/);
  for (const t of terms) {
    let s = 0;
    if (words.some((w) => w === t)) s = 12;
    else if (words.some((w) => w.startsWith(t))) s = 9;
    else if (t.length > 1 && x._t.includes(t)) s = 6;
    else if (x._k.split(/[^a-z0-9ऀ-ॿ]+/).some((w) => w.startsWith(t))) s = 3;
    else if (t.length > 2 && x._k.includes(t)) s = 2;
    if (!s) return 0;
    total += s;
  }
  if (x._t.startsWith(whole)) total += 15;
  else if (terms.length > 1 && x._t.includes(whole)) total += 10;
  if (terms.length > 1 && x._k.includes(whole)) total += 14;
  if (x.done) total -= 2;
  return total;
}

/**
 * Returns [{ kind, items: [...] }] grouped, best group first. filter: '' or a comma list of kinds.
 * Full text of articles is searched as well once the query has two letters.
 */
export async function findAll(query, filter = '') {
  const whole = norm(query).trim();
  if (!whole) return [];
  staticItems ||= buildStatic();
  const kinds = filter ? new Set(filter.split(',')) : null;
  const terms = whole.split(/\s+/).filter(Boolean);
  const xl = (!kinds || kinds.has('excel')) && whole.length > 1 ? await excelItems() : [];
  const of = (!kinds || kinds.has('office')) && whole.length > 1 ? await officeItems() : [];
  const pool = [...staticItems, ...userItems(), ...xl, ...of].filter((x) => !kinds || kinds.has(x.kind));
  const hits = new Map();
  for (const x of pool) { const sc = score(x, terms, whole); if (sc) hits.set(x.id, { ...x, score: sc }); }
  if ((!kinds || kinds.has('article')) && whole.length > 1) {
    const res = await searchArticles(query);
    res.forEach((r, i) => {
      const cur = hits.get(r.id);
      const bonus = Math.max(1, 8 - i * 0.3);
      if (cur) cur.score += bonus;
      else { const a = staticItems.find((y) => y.id === r.id); if (a) hits.set(r.id, { ...a, score: bonus, body: true }); }
    });
  }
  const groups = new Map();
  [...hits.values()].sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).forEach((x) => {
    if (!groups.has(x.kind)) groups.set(x.kind, []);
    groups.get(x.kind).push(x);
  });
  return [...groups.entries()].map(([kind, items]) => ({ kind, items, best: items[0].score })).sort((a, b) => b.best - a.best);
}

/** Invalidate cached static items (not needed at runtime; content changes only with a new build). */
export const _reset = () => { staticItems = null; };
