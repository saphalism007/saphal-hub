// Fee notes (#/bills): bill clients, track what is paid and outstanding, print or save as PDF.
// Routes: /bills (list), /bills/:id (edit and print; id "new" takes ?client=).
import { store } from '../lib/store.js';
import { uid, isoDay } from '../lib/work.js';
import { billTotals, nextBillNo, fyLabel, TDS_CHOICES } from '../lib/bills.js';
import { amountInWords } from '../lib/words.js';
import { SITE } from '../config/site.js';
import { CONTACT } from '../config/services.js';
import { RATES } from '../config/rates.js';
import { adToBs, formatBs, formatAd } from '../lib/nepali-date.js';
import { esc, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { npr } from '../tools/_ui.js';
import { pageHead } from './_parts.js';

const STATUS = { draft: 'Draft', unpaid: 'Unpaid', part: 'Part paid', paid: 'Paid' };
const clientName = (s, id) => s.clients.find((c) => c.id === id)?.name || 'No client';
const bsOf = (iso) => formatBs(adToBs(new Date(`${iso}T00:00:00`)));

function listPage(query) {
  const s = store.get();
  const f = query.get('f') || 'open';
  const all = [...(s.bills || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.no).localeCompare(String(a.no)));
  const rows = all.map((b) => ({ b, t: billTotals(b) }));
  const shown = rows.filter(({ t }) => f === 'all' || (f === 'open' ? t.status === 'unpaid' || t.status === 'part' : t.status === f));
  const outstanding = rows.reduce((n, { t }) => n + (t.status === 'draft' ? 0 : t.due), 0);
  const fy = fyLabel(isoDay());
  const thisFy = rows.filter(({ b }) => fyLabel(b.date) === fy);
  const billed = thisFy.reduce((n, { t }) => n + t.sub, 0);
  const received = thisFy.reduce((n, { t }) => n + t.paid, 0);
  // Outstanding by client
  const byClient = new Map();
  rows.forEach(({ b, t }) => { if (t.due > 0 && t.status !== 'draft') byClient.set(b.clientId, (byClient.get(b.clientId) || 0) + t.due); });
  const chips = [['open', 'Outstanding'], ['paid', 'Paid'], ['draft', 'Drafts'], ['all', 'All']];
  return {
    title: 'Fee bills',
    html: `${pageHead('Fee bills', 'Fee notes for clients with VAT and the TDS the client deducts. Track what is paid and what is outstanding, and print or save as PDF.', '<a href="#/work">Work</a>')}
      <div class="headline"><div class="hl-item main"><div class="k">Outstanding</div><div class="v num">${npr(outstanding)}</div></div>
        <div class="hl-item"><div class="k">Billed in FY ${fy}, before VAT</div><div class="v num">${npr(billed)}</div></div>
        <div class="hl-item"><div class="k">Received in FY ${fy}</div><div class="v num">${npr(received)}</div></div></div>
      <div class="btn-row section"><a class="btn btn-primary" href="#/bills/new">${icon('Plus')} New fee bill</a></div>
      <div class="chips-row">${chips.map(([k, l]) => `<a class="chip" href="#/bills?f=${k}" aria-pressed="${f === k}">${l}</a>`).join('')}</div>
      <div class="card section"><div class="list">${shown.length ? shown.map(({ b, t }) => `<a class="list-item" href="#/bills/${b.id}"><span class="grow"><span class="t">${esc(clientName(s, b.clientId))} <span class="muted small">${esc(b.no || '')}</span></span><span class="s">${esc(bsOf(b.date))}. ${STATUS[t.status]}${t.status !== 'draft' && t.due ? `, due ${npr(t.due)}` : ''}</span></span><span class="num">${npr(t.total)}</span></a>`).join('') : '<div class="empty">No bills here yet.</div>'}</div></div>
      ${byClient.size ? `<section class="section"><div class="section-head"><h2 class="section-title">Outstanding by client</h2></div><div class="card"><div class="list">${[...byClient].sort((a, b) => b[1] - a[1]).map(([cid, v]) => `<a class="list-item" href="${cid ? `#/work/client/${cid}` : '#/bills'}"><span class="grow"><span class="t">${esc(clientName(s, cid))}</span></span><span class="num">${npr(v)}</span></a>`).join('')}</div></div></section>` : ''}`,
  };
}

function docHtml(s, b) {
  const t = billTotals(b);
  const c = s.clients.find((x) => x.id === b.clientId);
  const tdsPct = +(b.tdsRate * 100).toFixed(2);
  return `<article class="card card-pad bill-doc">
    <header class="bill-head"><img src="logo.svg" alt="" width="56" height="56"><div><div class="bill-firm">${esc(SITE.firmLong)}</div><div class="small muted">${esc(CONTACT.address)}. ${esc(CONTACT.phone)}. ${esc(CONTACT.email)}</div></div></header>
    <h2 class="bill-title">Fee note</h2>
    <div class="bill-meta"><div><div class="muted xsmall">To</div><strong>${esc(c?.name || '')}</strong>${c?.pan ? `<div class="small">PAN ${esc(c.pan)}</div>` : ''}${c?.address ? `<div class="small">${esc(c.address)}</div>` : ''}</div>
      <div class="bill-right"><div><span class="muted xsmall">No.</span> ${esc(b.no || '')}</div><div><span class="muted xsmall">Date</span> ${esc(bsOf(b.date))}</div><div class="small muted">${esc(formatAd(new Date(`${b.date}T00:00:00`)))}</div></div></div>
    <div class="table-wrap"><table class="working"><thead><tr><th>Particulars</th><th class="num">NPR</th></tr></thead><tbody>
      ${(b.items || []).filter((x) => x.text || +x.amount).map((x) => `<tr><td>${esc(x.text)}</td><td class="num">${npr(+x.amount || 0, 2)}</td></tr>`).join('')}
      <tr class="sub"><td>Total fee</td><td class="num">${npr(t.sub, 2)}</td></tr>
      ${b.vat ? `<tr><td>VAT ${RATES.vat.standard * 100}%</td><td class="num">${npr(t.vat, 2)}</td></tr>` : ''}
      <tr class="total"><td>Amount payable</td><td class="num">${npr(t.total, 2)}</td></tr>
    </tbody></table></div>
    <p class="small"><strong>In words:</strong> ${esc(amountInWords(t.total))}</p>
    ${t.tds ? `<p class="small">TDS at ${tdsPct}% on the fee (${npr(t.tds, 2)}) is deducted by the client under section 88 of the Income Tax Act 2058 and deposited by the 25th of the following month; please share the e-TDS details. Net payable after TDS: <strong>${npr(t.receivable, 2)}</strong>.</p>` : ''}
    ${t.paid ? `<p class="small">Received: ${npr(t.paid, 2)}. Balance due: <strong>${npr(t.due, 2)}</strong>.</p>` : ''}
    ${b.notes ? `<p class="small">${esc(b.notes).replace(/\n/g, '<br>')}</p>` : ''}
    <footer class="bill-foot"><div class="small">For ${esc(SITE.firmLong)}</div><div class="bill-sign">${esc(SITE.proprietor)}</div></footer>
  </article>`;
}

function editPage(s, b) {
  const item = (x) => `<li class="bill-item"><input class="input" data-it="text" data-id="${x.id}" value="${esc(x.text)}" placeholder="Statutory audit for FY 2082/83" aria-label="Particulars"><input class="input num" data-it="amount" data-id="${x.id}" value="${esc(x.amount)}" inputmode="decimal" placeholder="0" aria-label="Amount"><button class="icon-btn" type="button" data-del-item="${x.id}" aria-label="Remove line">${icon('X')}</button></li>`;
  return `
    <form class="card card-pad stack no-print" id="bill-form" autocomplete="off" onsubmit="return false">
      <div class="row2">
        <div class="field"><label for="b-client">Client</label><select class="input" id="b-client" name="clientId"><option value="">Choose</option>${s.clients.filter((c) => !c.archived || c.id === b.clientId).map((c) => `<option value="${c.id}"${c.id === b.clientId ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="b-no">Bill number</label><input class="input" id="b-no" name="no" value="${esc(b.no)}"></div>
      </div>
      <div class="row2">
        <div class="field"><label for="b-date">Date</label><input class="input" type="date" id="b-date" name="date" value="${esc(b.date)}"><span class="xsmall muted" id="b-bs">${esc(bsOf(b.date))}</span></div>
        <div class="field"><label for="b-tds">TDS the client deducts</label><select class="input" id="b-tds" name="tdsRate">${TDS_CHOICES.map(([r, l]) => `<option value="${r}"${+b.tdsRate === r ? ' selected' : ''}>${esc(l)}${r ? `, ${+(r * 100).toFixed(2)}%` : ''}</option>`).join('')}</select></div>
      </div>
      <label class="checkline"><input type="checkbox" name="vat"${b.vat ? ' checked' : ''}> <span>Add VAT at ${RATES.vat.standard * 100}%</span></label>
      <div class="label">Particulars</div>
      <ul class="bill-items" id="b-items">${(b.items || []).map(item).join('')}</ul>
      <button class="btn" type="button" id="b-add">${icon('Plus')} Add a line</button>
      <div class="row2">
        <div class="field"><label for="b-paid">Amount received so far</label><input class="input num" id="b-paid" name="paid" inputmode="decimal" value="${esc(b.paid || '')}"></div>
        <div class="field"><label>&nbsp;</label><button class="btn" type="button" id="b-full">Mark fully received</button></div>
      </div>
      <div class="field"><label for="b-notes">Note on the bill</label><textarea class="input" id="b-notes" name="notes" rows="2" placeholder="Bank details or payment terms">${esc(b.notes || '')}</textarea></div>
      <div class="btn-row"><button class="btn btn-primary" type="button" onclick="print()">${icon('Printer')} Print or save as PDF</button><a class="btn" href="#/bills">Done</a><button class="btn" type="button" id="b-del">${icon('Trash2')} Delete</button></div>
      <p class="xsmall muted">Saved as you type. This is a fee note. If the firm is registered for VAT, issue the tax invoice from the IRD approved billing system as well.</p>
    </form>
    <div id="b-doc" class="section">${docHtml(s, b)}</div>`;
}

export function render({ params, query }) {
  const s = store.get();
  s.bills ||= [];
  if (!params.id) return listPage(query);
  let b = s.bills.find((x) => x.id === params.id);
  if (!b && params.id === 'new') {
    const date = isoDay();
    const last = [...s.bills].filter((x) => x.clientId === query.get('client')).sort((x, y) => String(y.date).localeCompare(String(x.date)))[0];
    b = { id: uid(), clientId: query.get('client') || '', no: nextBillNo(s.bills, date), date, items: last ? last.items.map((x) => ({ ...x, id: uid() })) : [{ id: uid(), text: '', amount: '' }], vat: last ? last.vat : true, tdsRate: last ? last.tdsRate : TDS_CHOICES[1][0], paid: 0, notes: last?.notes || '', createdAt: Date.now(), updatedAt: Date.now() };
    store.update((st) => { (st.bills ||= []).push(b); });
    history.replaceState(null, '', `#/bills/${b.id}`);
  }
  if (!b) return { title: 'Fee bill', html: `${pageHead('Fee bill', 'This bill was not found. It may have been deleted.', '<a href="#/bills">Fee bills</a>')}` };
  return {
    title: `Fee bill ${b.no || ''}`,
    html: `${pageHead(`Fee bill ${b.no || ''}`, 'Fill in the lines; the bill below updates as you type.', '<a href="#/bills">Fee bills</a>')}${editPage(s, b)}`,
    mount(root) {
      const form = root.querySelector('#bill-form');
      const id = b.id;
      const cur = () => store.get().bills.find((x) => x.id === id);
      const redrawDoc = () => { root.querySelector('#b-doc').innerHTML = docHtml(store.get(), cur()); };
      const save = (fn) => { store.update((st) => { const x = st.bills.find((y) => y.id === id); fn(x); x.updatedAt = Date.now(); }); redrawDoc(); };
      const onInput = (e) => {
        const el = e.target;
        if (el.dataset.it) return save((x) => { const it = x.items.find((i) => i.id === el.dataset.id); it[el.dataset.it] = el.dataset.it === 'amount' ? el.value.replace(/,/g, '') : el.value; });
        if (!el.name) return;
        save((x) => {
          if (el.name === 'vat') x.vat = el.checked;
          else if (el.name === 'tdsRate') x.tdsRate = +el.value;
          else if (el.name === 'paid') { x.paid = parseFloat(el.value.replace(/,/g, '')) || 0; x.paidAt = Date.now(); } else x[el.name] = el.value;
        });
        if (el.name === 'date') root.querySelector('#b-bs').textContent = el.value ? bsOf(el.value) : '';
      };
      const onClick = (e) => {
        if (e.target.closest('#b-add')) {
          const it = { id: uid(), text: '', amount: '' };
          save((x) => x.items.push(it));
          root.querySelector('#b-items').insertAdjacentHTML('beforeend', `<li class="bill-item"><input class="input" data-it="text" data-id="${it.id}" placeholder="Particulars" aria-label="Particulars"><input class="input num" data-it="amount" data-id="${it.id}" inputmode="decimal" placeholder="0" aria-label="Amount"><button class="icon-btn" type="button" data-del-item="${it.id}" aria-label="Remove line">${icon('X')}</button></li>`);
          root.querySelector(`[data-id="${it.id}"]`).focus();
        }
        const del = e.target.closest('[data-del-item]');
        if (del) { save((x) => { x.items = x.items.filter((i) => i.id !== del.dataset.delItem); }); del.closest('li').remove(); }
        if (e.target.closest('#b-full')) { const t = billTotals(cur()); root.querySelector('#b-paid').value = t.receivable; save((x) => { x.paid = t.receivable; x.paidAt = Date.now(); }); toast('Marked as received'); }
        if (e.target.closest('#b-del') && confirm('Delete this bill? It moves out of every device on the next sync.')) {
          store.update((st) => { st.bills = st.bills.filter((x) => x.id !== id); st.tombstones[id] = Date.now(); });
          location.hash = '#/bills';
        }
      };
      form.addEventListener('input', onInput); form.addEventListener('change', onInput);
      root.addEventListener('click', onClick);
      return () => root.removeEventListener('click', onClick);
    },
  };
}
