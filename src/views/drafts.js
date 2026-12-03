// Drafts (#/drafts): letters and documents for audit and company work, filled with the client and the firm,
// editable in place, then printed or saved as PDF. Letters from the firm print on the firm's letterhead.
import { DRAFTS } from '../config/drafts.js';
import { FIRM, PROPRIETOR } from '../config/firm.js';
import { store } from '../lib/store.js';
import { isoDay } from '../lib/work.js';
import { adToBs, formatBs } from '../lib/nepali-date.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

function fyDefaults() {
  const bs = adToBs(new Date());
  const start = bs.m >= 4 ? bs.y - 1 : bs.y - 2; // the last completed fiscal year
  return { fy: `${start}/${String((start + 1) % 100).padStart(2, '0')}`, fyEnd: String(start + 1) };
}

export function render({ query }) {
  const s = store.get();
  const d0 = DRAFTS.find((x) => x.id === query.get('d')) || DRAFTS[0];
  const cid = query.get('client') || '';
  const fy = fyDefaults();
  return {
    title: 'Drafts and letters',
    html: `${pageHead('Drafts and letters', 'Engagement and representation letters, confirmations, board minutes, AGM notices and more, filled with the client and the firm. Edit the text in place, then print or save as PDF.', '<a href="#/work">Work</a>')}
      <div class="chips-row no-print" id="df-list">${DRAFTS.map((x) => `<a class="chip" href="#/drafts?d=${x.id}${cid ? `&client=${cid}` : ''}" aria-pressed="${x.id === d0.id}">${esc(x.title)}</a>`).join('')}</div>
      <div class="calc section">
        <form class="card card-pad calc-inputs stack no-print" id="df" autocomplete="off" onsubmit="return false">
          <div class="small muted">${esc(d0.basis)}. ${d0.from === 'firm' ? 'Printed on the firm letterhead.' : 'Print on the client\'s letterhead.'}</div>
          <div class="field"><label for="df-client">Client</label><select class="input" id="df-client" name="client"><option value="">Type a name below</option>${s.clients.filter((c) => !c.archived).map((c) => `<option value="${c.id}"${c.id === cid ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="df-cname">Client name as it should appear</label><input class="input" id="df-cname" name="cname"></div>
          <div class="row2"><div class="field"><label for="df-fy">Fiscal year</label><input class="input" id="df-fy" name="fy" value="${fy.fy}"></div>
            <div class="field"><label for="df-date">Date</label><input class="input" id="df-date" name="date" data-bs-date autocomplete="off" value="${esc(formatBs(adToBs(new Date())))}"></div></div>
          ${d0.fields.map(([id, label, def]) => `<div class="field"><label for="df-${id}">${esc(label)}</label><input class="input" id="df-${id}" name="${id}" value="${esc(def)}"></div>`).join('')}
        </form>
        <section class="calc-output">
          <article class="card card-pad draft-doc" id="df-doc" contenteditable="true" spellcheck="true" aria-label="Draft text, editable"></article>
          <div class="btn-row no-print" style="margin-top:var(--s-2)"><button class="btn btn-primary" type="button" onclick="print()">${icon('Printer')} Print or save as PDF</button><button class="btn" type="button" id="df-copy">${icon('Copy')} Copy text</button><button class="btn" type="button" id="df-reset">Reset edits</button></div>
          <p class="xsmall muted no-print">A starting draft in original wording. Adapt it to the engagement, the entity's Articles and any regulator's format before signing.</p>
        </section>
      </div>`,
    mount(root) {
      const form = root.querySelector('#df'); const doc = root.querySelector('#df-doc');
      let edited = false;
      const fill = () => {
        const st = store.get();
        const c = st.clients.find((x) => x.id === form.client.value);
        if (c && document.activeElement !== form.cname && (!form.cname.value || form.cname.dataset.auto === '1')) { form.cname.value = c.name; form.cname.dataset.auto = '1'; }
        const v = Object.fromEntries(new FormData(form).entries());
        const fyEnd = String((parseInt(v.fy, 10) || 0) + 1);
        const vals = {
          ...v, client: v.cname || '[Client name]', fyEnd, date: v.date,
          firm: FIRM.name, firmAddress: FIRM.address, firmEmail: FIRM.email,
          signoff: `For ${FIRM.name}\n\n\n${PROPRIETOR.name}\nProprietor\nICAN Membership No. 2358, COP No. 1596, Firm No. 1421\nDate: ${v.date}\nPlace: ${FIRM.city}`,
        };
        const text = d0.body.replace(/\{\{verify\}\}/g, '[Verify:]').replace(/\{(\w+)\}/g, (m, k) => (vals[k] !== undefined && vals[k] !== '' ? vals[k] : `[${k}]`));
        const head = d0.from === 'firm' ? `<header class="draft-lh"><img src="logo.svg" alt="" width="48" height="48"><div><div class="bill-firm">${esc(FIRM.name)}</div><div class="xsmall muted">Membership No. 2358, COP No. 1596, Firm No. 1421, PAN ${esc(FIRM.pan)}</div><div class="xsmall muted">${esc(FIRM.address)}. ${esc(FIRM.phone)}. ${esc(FIRM.email)}. ${esc(FIRM.websiteLabel)}</div></div></header><div class="small" style="text-align:right">Date: ${esc(v.date)}</div>` : '';
        doc.innerHTML = head + text.split(/\n\n+/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
        edited = false;
      };
      const onInput = (e) => { if (e.target.name === 'cname') e.target.dataset.auto = '0'; if (!edited || confirm('Refill the draft? Your edits in the text will be replaced.')) fill(); };
      form.addEventListener('change', onInput);
      form.addEventListener('input', (e) => { if (!edited) onInput(e); });
      doc.addEventListener('input', () => { edited = true; });
      const onClick = async (e) => {
        if (e.target.closest('#df-copy') && (await copyText(doc.innerText))) toast('Copied');
        if (e.target.closest('#df-reset')) { edited = false; fill(); }
      };
      root.addEventListener('click', onClick);
      fill();
      return () => root.removeEventListener('click', onClick);
    },
  };
}
