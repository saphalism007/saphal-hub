// Books by industry (#/books): the complete bookkeeping reference. Pick an industry and see every entry it needs,
// from opening the books to closing them, each with live amounts, where every line goes in the statements, the cash
// flow and tax effect, and a full sample year that turns into a trial balance, profit or loss, balance sheet and
// closing entries. Routes: /books, /books/i/:id, /books/e/:id, /books/coa, /books/guide.
import { ENTRIES, ENTRY_BY_ID, INDUSTRIES, industryById, entriesFor, ownCount } from '../config/books/index.js';
import { ACCOUNTS, ACCOUNT_GROUPS, CLASS_INFO, STATEMENT_NAMES } from '../config/books/accounts.js';
import { STAGES, STAGE_NAME, postEntry, effectOf, whereOf, cashFlowOf, buildYear, runYear, trialBalance, statements, closingEntries } from '../lib/books.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { npr, parseAmount } from '../tools/_ui.js';
import { formatNumber } from '../lib/format.js';
import { pageHead } from './_parts.js';

const LAST = 'scil.books-ind';
const dec = (v) => (Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2);
const fmt = (v) => formatNumber(v, dec(v));
const nprf = (v) => npr(v, dec(v));
const txt = (s) => esc(s || '').replace(/\s*\{\{verify\}\}/g, ' <span class="flag flag-verify">Verify</span>');
const lastInd = () => { try { return localStorage.getItem(LAST) || ''; } catch { return ''; } };
const setLast = (id) => { try { localStorage.setItem(LAST, id); } catch { /* private mode */ } };
const isOwn = (e, indId) => indId !== 'all' && e.inds.includes(indId);
const indNames = (e) => e.inds.includes('all') ? 'Every business' : e.inds.map((i) => industryById(i)?.short || i).join(', ');
const plName = (ind) => (ind?.form === 'ngo' ? 'Income and expenditure account' : 'Profit or loss');

// ---------- shared pieces ----------
function journalTable(r) {
  return `<div class="table-wrap"><table class="working je-table bk-jt"><thead><tr><th>Account</th><th class="num">Debit NPR</th><th class="num">Credit NPR</th></tr></thead><tbody>
    ${r.lines.map((l) => `<tr><td class="${l.side === 'cr' ? 'je-cr' : ''}">${l.side === 'cr' ? 'To ' : ''}${esc(l.account)}</td><td class="num">${l.side === 'dr' ? fmt(l.amount) : ''}</td><td class="num">${l.side === 'cr' ? fmt(l.amount) : ''}</td></tr>`).join('')}
    <tr class="total"><td>Total${r.balanced ? '' : ' (does not balance)'}</td><td class="num">${fmt(r.dr)}</td><td class="num">${fmt(r.cr)}</td></tr></tbody></table></div>`;
}

const SHORT_STMT = { BS: 'Balance sheet', PL: 'Profit or loss', OCI: 'OCI', TMP: 'Closing only', SUS: 'Cleared before closing' };
const STMT_CLASS = { BS: 'bk-bs', PL: 'bk-pl', OCI: 'bk-oci', TMP: 'bk-tmp', SUS: 'bk-sus' };
function whereList(r) {
  return `<ul class="bk-where">${r.lines.map((l) => {
    const w = whereOf(l.key);
    return `<li class="bk-wline">
      <div class="bk-whead"><span class="bk-side ${l.side}">${l.side === 'dr' ? 'Dr' : 'Cr'}</span><span class="bk-wacc">${esc(l.account)}</span><span class="bk-wamt">${nprf(l.amount)}</span></div>
      <div class="bk-weff">${esc(effectOf(l.key, l.side))}</div>
      <div class="bk-wstmt"><span class="bk-stmt ${STMT_CLASS[w.stmt]}">${esc(w.statement)}</span> <span class="bk-wpart">${esc(w.part)}: ${esc(w.head)}</span></div>
      ${w.note ? `<div class="bk-wnote">${txt(w.note)}</div>` : ''}
    </li>`;
  }).join('')}</ul>`;
}

function cashTax(e, r) {
  const cf = cashFlowOf(e, r);
  return `<div class="bk-facts">
    <div class="bk-fact"><span class="bk-fk">${icon('Banknote')} Cash flow statement</span><span>${cf ? esc(cf.text) : 'No cash moves in this entry, so it does not appear in the cash flow statement (it may show as a non cash adjustment).'}</span></div>
    ${e.tax ? `<div class="bk-fact"><span class="bk-fk">${icon('Percent')} Tax and returns</span><span>${txt(e.tax)}</span></div>` : ''}
  </div>`;
}

const asText = (e, r) => [e.title, ...r.lines.map((l) => `${l.side === 'dr' ? 'Dr' : '   Cr'} ${l.account}  ${fmt(l.amount)}`), `Total Dr ${fmt(r.dr)} Cr ${fmt(r.cr)}`, ...r.lines.map((l) => `${l.account}: ${effectOf(l.key, l.side)}; ${whereOf(l.key).statement}, ${whereOf(l.key).part}`), e.x ? `Why: ${e.x}` : '', e.ref ? `Ref: ${e.ref}` : ''].filter(Boolean).join('\n').replace(/\s*\{\{verify\}\}/g, '');

const entryRow = (e, indId) => `<a class="list-item bk-row" href="#/books/e/${e.id}${indId ? `?i=${indId}` : ''}" data-t="${esc(`${e.title} ${e.when} ${e.lines.map((l) => ACCOUNTS[l[1]].name).join(' ')} ${e.ref} ${STAGE_NAME[e.stage]}`.toLowerCase())}" data-own="${isOwn(e, indId) ? 1 : 0}">
  <span class="grow"><span class="t">${esc(e.title)}${isOwn(e, indId) ? ' <span class="flag flag-template">Industry</span>' : ''}${e.verify ? ' <span class="flag flag-verify">Verify</span>' : ''}</span><span class="s">${esc(e.when)}</span></span>${icon('ChevronRight', 'i chev')}</a>`;

function wireSearch(root) {
  const q = root.querySelector('#bk-q'); const own = root.querySelector('#bk-own'); const count = root.querySelector('#bk-count');
  const apply = () => {
    const t = (q?.value || '').trim().toLowerCase(); const onlyOwn = own?.getAttribute('aria-pressed') === 'true';
    let n = 0;
    root.querySelectorAll('.bk-stage').forEach((sec) => {
      let any = false;
      sec.querySelectorAll('.bk-row').forEach((r) => { const hit = (!t || t.split(/\s+/).every((w) => r.dataset.t.includes(w))) && (!onlyOwn || r.dataset.own === '1'); r.hidden = !hit; if (hit) { any = true; n++; } });
      sec.hidden = !any;
    });
    if (count) count.textContent = `${n} entr${n === 1 ? 'y' : 'ies'}`;
  };
  q?.addEventListener('input', apply);
  own?.addEventListener('click', () => { own.setAttribute('aria-pressed', String(own.getAttribute('aria-pressed') !== 'true')); apply(); });
  apply();
}

// ---------- home ----------
function home() {
  const last = industryById(lastInd());
  const list = INDUSTRIES.filter((i) => i.id !== 'all');
  return {
    title: 'Books by industry',
    html: `${pageHead('Books by industry', `The complete bookkeeping reference: ${ENTRIES.length} journal entries for ${list.length} industries, from opening the books to closing them. Every entry shows where each line goes (balance sheet, profit or loss, OCI, cash flow), the tax effect, and balances itself with your own amounts. Each industry also has a full sample year that becomes a trial balance, financial statements and closing entries.`, '<a href="#/tools">Tools</a>')}
      ${last && last.id !== 'all' ? `<a class="card card-pad bk-continue" href="#/books/i/${last.id}">${icon(last.icon)}<span class="grow"><span class="small muted">Continue with</span><strong>${esc(last.name)}</strong></span>${icon('ChevronRight', 'i chev')}</a>` : ''}
      <div class="grid bk-quick">
        <a class="card card-pad bk-qcard" href="#/books/i/all">${icon('BookText')}<span><strong>Every business</strong><span class="small muted">${entriesFor('all').length} common entries in lifecycle order</span></span></a>
        <a class="card card-pad bk-qcard" href="#/books/guide">${icon('Route')}<span><strong>Opening to closing</strong><span class="small muted">The accounting cycle, golden rules and where every account goes</span></span></a>
        <a class="card card-pad bk-qcard" href="#/books/coa">${icon('Table')}<span><strong>Chart of accounts</strong><span class="small muted">${Object.keys(ACCOUNTS).length} accounts with their statement and tax notes</span></span></a>
      </div>
      <section class="section"><div class="section-head"><h2 class="section-title">Choose your industry</h2></div>
        <div class="lk-filter"><input class="input" type="search" id="bk-iq" placeholder="Find an industry, for example school, hydropower, NGO" aria-label="Find an industry"></div>
        <div class="grid bk-inds">${list.map((i) => `<a class="card card-pad bk-ind" href="#/books/i/${i.id}" data-t="${esc(`${i.name} ${i.blurb}`.toLowerCase())}">
          <span class="bk-ind-head">${icon(i.icon)}<strong>${esc(i.name)}</strong></span>
          <span class="small muted">${esc(i.blurb)}</span>
          <span class="xsmall bk-ind-n">${ownCount(i.id)} industry entries, ${entriesFor(i.id).length} in all</span></a>`).join('')}</div>
      </section>
      <section class="section"><div class="section-head"><h2 class="section-title">The year in the books</h2></div>
        <ol class="bk-cycle">${STAGES.map(([k, n, d]) => `<li><a href="#/books/i/all?stage=${k}"><strong>${esc(n)}</strong><span class="small muted">${esc(d)}</span></a></li>`).join('')}</ol>
      </section>`,
    mount(root) {
      const q = root.querySelector('#bk-iq');
      q.addEventListener('input', () => { const t = q.value.trim().toLowerCase(); root.querySelectorAll('.bk-ind').forEach((c) => { c.hidden = !!t && !t.split(/\s+/).every((w) => c.dataset.t.includes(w)); }); });
    },
  };
}

// ---------- industry ----------
function entriesPane(ind, focusStage) {
  const list = entriesFor(ind.id);
  const stages = STAGES.filter(([k]) => list.some((e) => e.stage === k));
  return `<div class="bk-tools">
      <input class="input" type="search" id="bk-q" placeholder="Search entries, for example advance tax, retention, donation" aria-label="Search entries">
      ${ind.id !== 'all' ? `<button type="button" class="chip" id="bk-own" aria-pressed="false">Only ${esc(ind.short)} entries</button>` : ''}
      <span class="small muted" id="bk-count"></span>
    </div>
    <nav class="chips-row bk-jump" aria-label="Jump to a stage">${stages.map(([k, n]) => `<a class="chip" href="#bk-s-${k}" data-jump="${k}">${esc(n)}</a>`).join('')}</nav>
    ${stages.map(([k, n, d]) => `<section class="section bk-stage" id="bk-s-${k}"${focusStage === k ? ' data-focus="1"' : ''}><div class="section-head"><h2 class="section-title">${esc(n)}</h2></div><p class="small muted bk-sdesc">${esc(d)}</p>
      <div class="card"><div class="list">${list.filter((e) => e.stage === k).map((e) => entryRow(e, ind.id)).join('')}</div></div></section>`).join('')}`;
}

function stmtRows(rows, sign) {
  return rows.map((r) => `<tr><td class="indent">${esc(r.name)}</td><td class="num">${fmt(sign * r.v)}</td></tr>`).join('');
}

function yearPane(ind) {
  let items; let bal; let journal;
  try { items = buildYear(ind.year, ENTRY_BY_ID); ({ bal, journal } = runYear(items)); } catch (err) { return `<div class="card card-pad">Sample year not available: ${esc(err.message)}</div>`; }
  const tb = trialBalance(bal); const st = statements(bal); const cl = closingEntries(bal, ind.form); const after = trialBalance(cl.after);
  const p = st.pl; const b = st.bs;
  const profitWord = ind.form === 'ngo' ? (p.profit >= 0 ? 'Surplus' : 'Deficit') : (p.profit >= 0 ? 'Profit' : 'Loss');
  const eqLabel = ind.form === 'ngo' ? 'Funds' : 'Equity';
  const tbTable = (t) => `<div class="table-wrap"><table class="working bk-jt"><thead><tr><th>Account</th><th class="num">Debit NPR</th><th class="num">Credit NPR</th></tr></thead><tbody>
    ${t.rows.map((r) => `<tr><td>${esc(r.name)}</td><td class="num">${r.dr ? fmt(r.dr) : ''}</td><td class="num">${r.cr ? fmt(r.cr) : ''}</td></tr>`).join('')}
    <tr class="total"><td>Total</td><td class="num">${fmt(t.dr)}</td><td class="num">${fmt(t.cr)}</td></tr></tbody></table></div>`;
  return `<p class="small muted">A worked year for a typical business in this industry (${esc(ind.name)}), with illustrative figures. Steps marked "worked out" read the balances so far (VAT set off, tax, depreciation, settling dues). Open any step to change its amounts on its own page.</p>
    <section class="section"><div class="section-head"><h2 class="section-title">1. Journal for the year</h2><span class="small muted">${journal.length} entries</span></div>
      <ol class="bk-steps">${journal.map(({ e, r }, i) => `<li class="card card-pad"><div class="bk-step-head"><span class="bk-step-n">${i + 1}</span><span class="grow"><strong>${esc(e.title)}</strong> <span class="xsmall muted">${esc(STAGE_NAME[e.stage])}${e.auto ? ', worked out' : ''}</span></span>${e.auto ? '' : `<a class="small" href="#/books/e/${e.id}?i=${ind.id}">Open</a>`}</div>${journalTable(r)}</li>`).join('')}</ol></section>
    <section class="section"><div class="section-head"><h2 class="section-title">2. Trial balance before closing</h2></div>${tbTable(tb)}
      <p class="small ${tb.dr === tb.cr ? 'muted' : ''}">${tb.dr === tb.cr ? 'Debits equal credits, so the books are arithmetically correct. (A balanced trial balance does not prove every entry went to the right account.)' : 'The trial balance does not agree.'}</p></section>
    <section class="section"><div class="section-head"><h2 class="section-title">3. ${esc(plName(ind))}</h2></div>
      <div class="table-wrap"><table class="working bk-jt"><tbody><tr><th></th><th class="num">NPR</th></tr>
        <tr class="sub"><th colspan="2">Revenue</th></tr>${stmtRows(p.rev, -1)}<tr class="total"><td>Total revenue</td><td class="num">${fmt(p.revenue)}</td></tr>
        ${p.cos.length ? `<tr class="sub"><th colspan="2">Cost of sales</th></tr>${stmtRows(p.cos, 1)}<tr class="total"><td>Gross profit</td><td class="num">${fmt(p.gross)}</td></tr>` : ''}
        ${p.oi.length ? `<tr class="sub"><th colspan="2">Other income</th></tr>${stmtRows(p.oi, -1)}` : ''}
        ${p.opx.length ? `<tr class="sub"><th colspan="2">Operating expenses</th></tr>${stmtRows(p.opx, 1)}` : ''}
        ${p.fin.length ? `<tr class="sub"><th colspan="2">Finance costs</th></tr>${stmtRows(p.fin, 1)}` : ''}
        <tr class="total"><td>${ind.form === 'ngo' ? 'Surplus before tax' : 'Profit before tax'}</td><td class="num">${fmt(p.pbt)}</td></tr>
        ${p.tax ? `<tr><td class="indent">Income tax expense</td><td class="num">${fmt(p.tax)}</td></tr>` : ''}
        <tr class="total"><td>${profitWord} for the year</td><td class="num">${fmt(p.profit)}</td></tr>
        ${p.oci.length ? `<tr class="sub"><th colspan="2">Other comprehensive income</th></tr>${stmtRows(p.oci, -1)}<tr class="total"><td>Total comprehensive income</td><td class="num">${fmt(p.profit + p.ociTotal)}</td></tr>` : ''}
      </tbody></table></div></section>
    <section class="section"><div class="section-head"><h2 class="section-title">4. Balance sheet at year end</h2></div>
      <div class="table-wrap"><table class="working bk-jt"><tbody><tr><th></th><th class="num">NPR</th></tr>
        ${b.nca.length ? `<tr class="sub"><th colspan="2">Non current assets</th></tr>${stmtRows(b.nca, 1)}` : ''}
        <tr class="sub"><th colspan="2">Current assets</th></tr>${stmtRows(b.ca, 1)}
        <tr class="total"><td>Total assets</td><td class="num">${fmt(b.assets)}</td></tr>
        <tr class="sub"><th colspan="2">${eqLabel}</th></tr>${stmtRows([...b.eq, ...b.fund], -1)}
        ${b.appropT ? `<tr><td class="indent">Appropriations to partners during the year</td><td class="num">${fmt(-b.appropT)}</td></tr>` : ''}
        <tr><td class="indent">${profitWord} for the year</td><td class="num">${fmt(b.profit)}</td></tr>
        ${b.ociTotal ? `<tr><td class="indent">Other comprehensive income</td><td class="num">${fmt(b.ociTotal)}</td></tr>` : ''}
        <tr class="total"><td>Total ${eqLabel.toLowerCase()}</td><td class="num">${fmt(b.equity)}</td></tr>
        ${b.ncl.length ? `<tr class="sub"><th colspan="2">Non current liabilities</th></tr>${stmtRows(b.ncl, -1)}` : ''}
        ${b.cl.length ? `<tr class="sub"><th colspan="2">Current liabilities</th></tr>${stmtRows(b.cl, -1)}` : ''}
        <tr class="total"><td>Total ${eqLabel.toLowerCase()} and liabilities</td><td class="num">${fmt(b.equity + b.liab)}</td></tr>
      </tbody></table></div>
      <p class="small muted">${st.balanced ? 'Assets equal equity plus liabilities.' : 'The balance sheet does not balance.'}</p></section>
    <section class="section"><div class="section-head"><h2 class="section-title">5. Closing entries</h2></div>
      <p class="small muted">Income and expense accounts are emptied into the ${esc(ACCOUNTS.pl.name.toLowerCase())}, and the result goes to ${esc(ACCOUNTS[{ company: 'retained', proprietor: 'capital', partnership: 'capital', ngo: 'genfund', coop: 'retained' }[ind.form]].name.toLowerCase())}.</p>
      ${cl.entries.map((c) => `<div class="card card-pad bk-close"><strong>${esc(c.title)}</strong>${journalTable({ lines: c.lines, dr: c.lines.filter((l) => l.side === 'dr').reduce((n, l) => n + l.amount, 0), cr: c.lines.filter((l) => l.side === 'cr').reduce((n, l) => n + l.amount, 0), balanced: true })}</div>`).join('')}</section>
    <section class="section"><div class="section-head"><h2 class="section-title">6. Trial balance after closing</h2></div>${tbTable(after)}
      <p class="small muted">Only balance sheet accounts remain. These balances are next year's opening entry (step 7).</p></section>
    <section class="section"><div class="section-head"><h2 class="section-title">7. Reopening next year</h2></div>
      <p class="small">On the first day of the new year every balance above is brought forward as it stands: debit balances as debits, credit balances as credits. Then reverse last year's accruals and prepayments (see <a href="#/books/e/reverse-accrual?i=${ind.id}">reversing entries</a>).</p></section>`;
}

function pointsPane(ind) {
  const own = ENTRIES.filter((e) => e.inds.includes(ind.id));
  return `<div class="card card-pad"><ul class="bk-points">${ind.points.map((p) => `<li>${txt(p)}</li>`).join('')}</ul></div>
    ${own.length ? `<p class="small muted">${own.length} entries are written for this industry alone; the rest are the common entries every business uses.</p>` : ''}`;
}

function accountsPane(ind) {
  const used = new Set(); for (const e of entriesFor(ind.id)) for (const l of e.lines) used.add(l[1]);
  return accountTable([...used]);
}

function accountTable(keys) {
  const byStmt = {};
  for (const k of keys) { const a = ACCOUNTS[k]; const st = CLASS_INFO[a.cls].stmt; (byStmt[st] ||= []).push(a); }
  return ['BS', 'PL', 'OCI', 'TMP', 'SUS'].filter((s) => byStmt[s]).map((s) => `<section class="section bk-stage"><div class="section-head"><h2 class="section-title">${esc(STATEMENT_NAMES[s])}</h2></div>
    <div class="card"><div class="list">${byStmt[s].map((a) => `<div class="list-item bk-acc" data-t="${esc(`${a.name} ${a.head} ${a.note} ${a.group}`.toLowerCase())}"><span class="grow"><span class="t">${esc(a.name)}</span><span class="s">${esc(CLASS_INFO[a.cls].part)}: ${esc(a.head)}${a.note ? `. ${txt(a.note)}` : ''}</span></span></div>`).join('')}</div></div></section>`).join('');
}

function industry(id, query) {
  const ind = industryById(id);
  if (!ind) return notFound('industry');
  if (id !== 'all') setLast(id);
  const TABS = [['entries', 'Entries'], ['year', 'Full year'], ['points', 'Key points'], ['accounts', 'Accounts used']];
  const want = query?.get('tab') || 'entries'; const cur = TABS.some(([k]) => k === want) ? want : 'entries';
  const stage = query?.get('stage') || '';
  return {
    title: `${ind.name}: books`,
    html: `<div class="xr-page">${pageHead(ind.id === 'all' ? 'Entries every business uses' : ind.name, esc(ind.blurb) + ` ${entriesFor(ind.id).length} entries${ind.id !== 'all' ? `, ${ownCount(ind.id)} of them written for this industry` : ''}.`, '<a href="#/books">Books by industry</a>')}
      <div class="xr-tabs-wrap"><div class="segmented xr-tabs" role="tablist" aria-label="${esc(ind.name)}">${TABS.map(([k, l]) => `<button type="button" role="tab" data-tab="${k}" aria-pressed="${k === cur}">${esc(l)}</button>`).join('')}</div></div>
      <div id="bk-body"></div></div>`,
    mount(root) {
      const body = root.querySelector('#bk-body');
      const show = (t) => {
        root.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === t)));
        history.replaceState(null, '', `#/books/i/${ind.id}?tab=${t}`);
        if (t === 'year') body.innerHTML = yearPane(ind);
        else if (t === 'points') body.innerHTML = pointsPane(ind);
        else if (t === 'accounts') body.innerHTML = accountsPane(ind);
        else { body.innerHTML = entriesPane(ind, stage); wireSearch(body); }
      };
      root.querySelector('.xr-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) show(b.dataset.tab); });
      body.addEventListener('click', (e) => {
        const j = e.target.closest('[data-jump]'); if (!j) return;
        e.preventDefault(); root.querySelector(`#bk-s-${j.dataset.jump}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
      show(cur);
      if (stage) requestAnimationFrame(() => root.querySelector(`#bk-s-${stage}`)?.scrollIntoView({ block: 'start' }));
    },
  };
}

// ---------- entry ----------
function entry(id, query) {
  const e = ENTRY_BY_ID[id];
  if (!e) return notFound('entry');
  const indId = query?.get('i') || (e.inds.includes('all') ? lastInd() || 'all' : e.inds[0]);
  const ind = industryById(indId) || industryById('all');
  const list = entriesFor(ind.id); const i = list.findIndex((x) => x.id === e.id);
  const prev = i > 0 ? list[i - 1] : null; const next = i >= 0 && i < list.length - 1 ? list[i + 1] : null;
  const related = [...e.also.map((x) => ENTRY_BY_ID[x]).filter(Boolean), ...list.filter((x) => x.stage === e.stage && x.id !== e.id)].slice(0, 6);
  const r = postEntry(e, {});
  return {
    title: e.title,
    html: `<article class="bk-entry" id="bk-entry">
      ${pageHead(e.title, esc(e.when), `<span><a href="#/books/i/${ind.id}">${esc(ind.id === 'all' ? 'Every business' : ind.short)}</a>, ${esc(STAGE_NAME[e.stage])}</span>`)}
      <div class="small muted bk-tags">${esc(indNames(e))}${e.verify ? ' <span class="flag flag-verify">Verify</span>' : ''}</div>
      ${e.vars.length ? `<form class="je-vars bk-vars" autocomplete="off" onsubmit="return false">${e.vars.map(([vid, label, def, suf]) => `<div class="field"><label for="bv-${vid}">${esc(label)}${suf ? ` <span class="muted">(${esc(suf)})</span>` : ''}</label><input class="input num" id="bv-${vid}" data-v="${vid}" inputmode="decimal" value="${esc(Math.abs(def) >= 1000 ? formatNumber(def, 0) : String(def))}"></div>`).join('')}</form>` : ''}
      <section class="section"><div class="section-head"><h2 class="section-title">The entry</h2></div><div id="bk-je">${journalTable(r)}</div></section>
      <section class="section"><div class="section-head"><h2 class="section-title">Where each line goes</h2></div><div id="bk-where">${whereList(r)}</div><div id="bk-ct">${cashTax(e, r)}</div></section>
      <section class="section"><div class="section-head"><h2 class="section-title">Why this entry</h2></div>
        <div class="card card-pad stack bk-explain"><p>${txt(e.x)}</p>
          ${e.tip ? `<p><strong>Practical tip.</strong> ${txt(e.tip)}</p>` : ''}
          ${e.mis ? `<p><strong>Common mistake.</strong> ${txt(e.mis)}</p>` : ''}
          ${e.ref ? `<p class="xsmall muted">${txt(e.ref)}</p>` : ''}
        </div></section>
      <div class="btn-row no-print"><button class="btn" type="button" data-a="copy">${icon('Copy')} Copy entry</button><button class="btn" type="button" onclick="print()">${icon('Printer')} Print</button><a class="btn" href="#/books/i/${ind.id}">All ${esc(ind.short.toLowerCase())} entries</a></div>
      ${related.length ? `<section class="section no-print"><div class="section-head"><h2 class="section-title">Related entries</h2></div><div class="card"><div class="list">${related.map((x) => entryRow(x, ind.id)).join('')}</div></div></section>` : ''}
      <nav class="bk-prevnext no-print">${prev ? `<a class="card card-pad" href="#/books/e/${prev.id}?i=${ind.id}"><span class="xsmall muted">Previous</span><span>${esc(prev.title)}</span></a>` : '<span></span>'}${next ? `<a class="card card-pad" href="#/books/e/${next.id}?i=${ind.id}"><span class="xsmall muted">Next</span><span>${esc(next.title)}</span></a>` : ''}</nav>
    </article>`,
    mount(root) {
      const vals = () => { const v = {}; root.querySelectorAll('[data-v]').forEach((el) => { if (el.value.trim() !== '') v[el.dataset.v] = parseAmount(el.value); }); return v; };
      const onInput = (ev) => {
        if (!ev.target.dataset.v) return;
        try { const rr = postEntry(e, vals()); root.querySelector('#bk-je').innerHTML = journalTable(rr); root.querySelector('#bk-where').innerHTML = whereList(rr); root.querySelector('#bk-ct').innerHTML = cashTax(e, rr); } catch { /* keep the last good figures */ }
      };
      const onClick = async (ev) => { if (ev.target.closest('[data-a="copy"]') && await copyText(asText(e, postEntry(e, vals())))) toast('Entry copied'); };
      root.addEventListener('input', onInput); root.addEventListener('click', onClick);
      return () => { root.removeEventListener('input', onInput); root.removeEventListener('click', onClick); };
    },
  };
}

// ---------- chart of accounts ----------
function coa() {
  return {
    title: 'Chart of accounts',
    html: `${pageHead('Chart of accounts', `${Object.keys(ACCOUNTS).length} accounts used across every industry, each with the statement and heading it lands in and the tax or practice point to remember.`, '<a href="#/books">Books by industry</a>')}
      <div class="lk-filter"><input class="input" type="search" id="bk-cq" placeholder="Search accounts, for example retention, VAT, donation" aria-label="Search accounts"></div>
      ${ACCOUNT_GROUPS.map((g) => `<section class="section bk-stage"><div class="section-head"><h2 class="section-title">${esc(g)}</h2></div><div class="card"><div class="list">${Object.values(ACCOUNTS).filter((a) => a.group === g).map((a) => { const w = whereOf(a.key); return `<div class="list-item bk-acc" data-t="${esc(`${a.name} ${a.head} ${a.note} ${w.statement}`.toLowerCase())}"><span class="grow"><span class="t">${esc(a.name)}</span><span class="s"><span class="bk-stmt ${STMT_CLASS[w.stmt]}">${esc(w.statement)}</span> ${esc(w.part)}: ${esc(a.head)}. Normal balance: ${CLASS_INFO[a.cls].side === 'dr' ? 'debit' : 'credit'}.${a.note ? ` ${txt(a.note)}` : ''}</span></span></div>`; }).join('')}</div></div></section>`).join('')}`,
    mount(root) {
      const q = root.querySelector('#bk-cq');
      q.addEventListener('input', () => { const t = q.value.trim().toLowerCase(); root.querySelectorAll('.bk-stage').forEach((sec) => { let any = false; sec.querySelectorAll('.bk-acc').forEach((r) => { const hit = !t || t.split(/\s+/).every((w) => r.dataset.t.includes(w)); r.hidden = !hit; any ||= hit; }); sec.hidden = !any; }); });
    },
  };
}

// ---------- guide ----------
function guide() {
  const row = (a, b, c, d) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`;
  return {
    title: 'Opening to closing',
    html: `${pageHead('Opening to closing: how the books work', 'The rules behind every entry in this section, the accounting cycle from the first day to the last, and where each kind of account ends up.', '<a href="#/books">Books by industry</a>')}
    <div class="stack bk-guide">
      <section class="section"><div class="section-head"><h2 class="section-title">The accounting equation</h2></div>
        <div class="card card-pad stack"><p><strong>Assets = Liabilities + Equity</strong>. Profit increases equity, so during the year: Assets = Liabilities + Capital + Income minus Expenses minus Drawings.</p><p>Every transaction changes at least two items so the equation still holds. That is why every entry has equal debits and credits.</p></div></section>
      <section class="section"><div class="section-head"><h2 class="section-title">Debit and credit: the modern rule</h2></div>
        <div class="table-wrap"><table class="working"><thead><tr><th>Type</th><th>To increase</th><th>Ends up in</th></tr></thead><tbody>
          <tr><td>Asset</td><td>Debit</td><td>Balance sheet</td></tr><tr><td>Expense</td><td>Debit</td><td>Profit or loss</td></tr><tr><td>Drawings, dividends</td><td>Debit</td><td>Changes in equity</td></tr><tr><td>Liability</td><td>Credit</td><td>Balance sheet</td></tr><tr><td>Equity and funds</td><td>Credit</td><td>Balance sheet</td></tr><tr><td>Income</td><td>Credit</td><td>Profit or loss</td></tr><tr><td>Contra asset (depreciation, allowance)</td><td>Credit</td><td>Less from the asset</td></tr>
        </tbody></table></div><p class="small muted">To decrease, use the opposite side.</p></section>
      <section class="section"><div class="section-head"><h2 class="section-title">The traditional golden rules</h2></div>
        <div class="table-wrap"><table class="working"><thead><tr><th>Account</th><th>Debit</th><th>Credit</th><th>Example</th></tr></thead><tbody>
          ${row('Personal (people, firms, banks)', 'The receiver', 'The giver', 'Customer who receives goods is debited')}${row('Real (assets)', 'What comes in', 'What goes out', 'Cash received is debited')}${row('Nominal (income, expenses)', 'All expenses and losses', 'All income and gains', 'Rent paid is debited')}
        </tbody></table></div></section>
      <section class="section"><div class="section-head"><h2 class="section-title">The cycle, start to finish</h2></div>
        <ol class="bk-points card card-pad">
          <li><strong>Open the books.</strong> Record capital and opening balances (assets debit, liabilities and capital credit).</li>
          <li><strong>Record every transaction</strong> in the journal or day books (sales, purchases, cash, bank), with a voucher and supporting bill.</li>
          <li><strong>Post to ledgers.</strong> Every account gathers its debits and credits; software does this at once.</li>
          <li><strong>Monthly routines.</strong> Bank reconciliation, VAT set off and return by the 25th, TDS deposit and e-TDS by the 25th, SSF by the 15th, payroll, petty cash.</li>
          <li><strong>Trial balance.</strong> Debits must equal credits. Clear the suspense account.</li>
          <li><strong>Year end adjustments.</strong> Closing stock, depreciation, accruals, prepayments, allowances, provisions, foreign currency restatement, bonus and tax.</li>
          <li><strong>Financial statements.</strong> Profit or loss, balance sheet, cash flow, changes in equity, notes.</li>
          <li><strong>Closing entries.</strong> Income and expense accounts go to the profit and loss summary; profit goes to retained earnings or capital; drawings and dividends are closed.</li>
          <li><strong>Reopen next year.</strong> Bring balance sheet accounts forward and reverse accruals.</li>
        </ol></section>
      <section class="section"><div class="section-head"><h2 class="section-title">Where each kind of account goes</h2></div>
        <div class="table-wrap"><table class="working"><thead><tr><th>Kind</th><th>Statement</th><th>Part</th><th>Normal</th></tr></thead><tbody>
          ${Object.entries(CLASS_INFO).map(([, c]) => row(esc(c.kind), esc(SHORT_STMT[c.stmt]), esc(c.part), c.side === 'dr' ? 'Dr' : 'Cr')).join('')}
        </tbody></table></div></section>
      <section class="section"><div class="section-head"><h2 class="section-title">Cash flow classification</h2></div>
        <div class="card card-pad stack"><p><strong>Operating:</strong> receipts from customers, payments to suppliers and staff, taxes, interest paid (one of the options NAS 7 allows).</p><p><strong>Investing:</strong> buying and selling fixed assets and investments, deposits over 3 months, interest and dividends received (for non financial entities).</p><p><strong>Financing:</strong> share capital, loans taken and repaid, lease principal, dividends paid.</p><p>Moving money between cash and bank is not a cash flow. Each entry page in this section says which part of the cash flow statement it falls in.</p></div></section>
      <section class="section"><div class="section-head"><h2 class="section-title">Book profit and taxable profit</h2></div>
        <div class="card card-pad stack"><p>Some expenses are correct in the books but not allowed for tax: income tax itself, fines and penalties for breaking any law, personal expenses, donations above the limit, general provisions, and book depreciation (replaced by Schedule 2 depreciation). Every such account carries a tax note in this section.</p><p>Timing differences between book and tax create deferred tax under NAS 12.</p></div></section>
    </div>`,
  };
}

function notFound(what) {
  return { title: 'Not found', html: `${pageHead('Not found', `That ${what} is not in Books by industry.`, '<a href="#/books">Books by industry</a>')}<p><a class="btn" href="#/books">Back to Books by industry</a></p>` };
}

export function render({ params, query, path }) {
  if (path === '/books/coa') return coa();
  if (path === '/books/guide') return guide();
  if (path.startsWith('/books/i/')) return industry(params.id, query);
  if (path.startsWith('/books/e/')) return entry(params.id, query);
  return home();
}
