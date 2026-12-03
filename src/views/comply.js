// Compliance finder (#/comply): answer a few questions about a client and see every duty that applies,
// then add the client with the right deadline ticks in one tap.
import { assess } from '../lib/comply.js';
import { CLIENT_TYPES } from '../config/compliance.js';
import { getMeta } from '../lib/content.js';
import { store } from '../lib/store.js';
import { uid } from '../lib/work.js';
import { adToBs, formatBsIso } from '../lib/nepali-date.js';
import { esc, toast, copyText } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const sel = (id, label, opts, v) => `<div class="field"><label for="cf-${id}">${label}</label><select class="input" id="cf-${id}" name="${id}">${opts.map(([k, l]) => `<option value="${k}"${k === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></div>`;
const chk = (id, label, on = false) => `<label class="checkline"><input type="checkbox" name="${id}"${on ? ' checked' : ''}> <span>${esc(label)}</span></label>`;

export function render() {
  return {
    title: 'Compliance finder',
    html: `${pageHead('Compliance finder', 'Answer a few questions about a client. See every duty that applies, when it falls due and where the law is explained. Then add the client with the right deadlines.')}
      <div class="calc">
        <form class="card card-pad calc-inputs stack" id="cf" autocomplete="off" onsubmit="return false">
          ${sel('type', 'Type of client', CLIENT_TYPES, 'private')}
          ${sel('vat', 'Registered for VAT?', [['yes', 'Yes'], ['no', 'No']], 'yes')}
          <div class="row2">
            <div class="field"><label for="cf-turnover">Turnover, last 12 months (NPR)</label><input class="input num" id="cf-turnover" name="turnover" inputmode="decimal" value="0"></div>
            ${sel('supply', 'Mainly supplies', [['goods', 'Goods'], ['services', 'Services'], ['both', 'Both']], 'both')}
          </div>
          <div class="row2">
            <div class="field"><label for="cf-staff">Number of employees</label><input class="input num" id="cf-staff" name="staff" inputmode="numeric" value="0"></div>
            ${sel('ssf', 'Enrolled with SSF?', [['yes', 'Yes'], ['no', 'No or not sure']], 'no')}
          </div>
          <fieldset class="stack"><legend class="label">The client</legend>
            ${chk('tdsPay', 'Pays for services, contracts, interest or commission')}
            ${chk('rent', 'Pays rent')}
            ${chk('imports', 'Imports goods')}
            ${chk('exports', 'Exports goods or services')}
            ${chk('excise', 'Holds an excise licence')}
            ${chk('foreign', 'Has foreign investment')}
            ${chk('listed', 'Is listed on NEPSE')}
          </fieldset>
        </form>
        <section class="calc-output" aria-live="polite"><div id="cf-out"></div>
          <div class="card card-pad stack no-print" style="margin-top:var(--s-3)">
            <div class="field"><label for="cf-name">Client name</label><input class="input" id="cf-name" autocomplete="off" placeholder="To add as a client"></div>
            <div class="btn-row"><button class="btn btn-primary" type="button" id="cf-add">${icon('UserPlus')} Add as client with these deadlines</button>
            <button class="btn" type="button" id="cf-copy">${icon('Copy')} Copy list</button><button class="btn" type="button" onclick="print()">${icon('Printer')} Print</button></div>
          </div>
        </section>
      </div>`,
    mount(root) {
      const form = root.querySelector('#cf');
      let res = null;
      const read = () => {
        const fd = new FormData(form);
        const o = Object.fromEntries(fd.entries());
        ['tdsPay', 'rent', 'imports', 'exports', 'excise', 'foreign', 'listed'].forEach((k) => { o[k] = fd.has(k); });
        o.turnover = parseFloat(String(o.turnover).replace(/,/g, '')) || 0;
        o.staff = parseInt(o.staff, 10) || 0;
        return o;
      };
      const draw = () => {
        res = assess(read());
        root.querySelector('#cf-out').innerHTML = `<h3 class="calc-h">${res.items.length} duties apply</h3><div class="card"><div class="list">${res.items.map((x) => {
          const a = getMeta(x.article);
          return `<a class="list-item" href="#/a/${esc(x.article)}"><span class="grow"><span class="t">${esc(x.title)}${x.verify ? ' <span class="flag flag-verify">Verify</span>' : ''}</span><span class="s">${esc(x.when)}. ${esc(x.why)}${a ? ` Read: ${esc(a.title)}.` : ''}</span></span>${icon('ChevronRight', 'i chev')}</a>`;
        }).join('')}</div></div><p class="xsmall muted">A starting point drawn from this library, not a full legal review. Sector rules (banks, insurers, hydropower, schools, hospitals) add more; see the Entities and Law modules.</p>`;
      };
      const onClick = async (e) => {
        if (e.target.closest('#cf-copy') && res) { if (await copyText(res.items.map((x, i) => `${i + 1}. ${x.title}: ${x.when}.`).join('\n'))) toast('Copied'); }
        if (e.target.closest('#cf-add') && res) {
          const name = root.querySelector('#cf-name').value.trim();
          if (!name) { root.querySelector('#cf-name').focus(); toast('Enter the client name'); return; }
          const id = uid(); const now = Date.now(); const a = read();
          store.update((st) => {
            st.clients.push({ id, name, type: a.type, ticks: res.ticks, pan: '', contact: '', phone: '', email: '', address: '', fee: '', group: '', sinceFy: '', notes: `Added from the compliance finder. ${a.staff} employees; VAT ${a.vat === 'yes' ? 'registered' : 'not registered'}.`, startBs: formatBsIso({ ...adToBs(new Date()), d: 1 }), reqs: [], log: [], createdAt: now, updatedAt: now });
            st.clients.sort((x, y) => x.name.localeCompare(y.name));
          });
          toast('Client added');
          location.hash = `#/work/client/${id}`;
        }
      };
      form.addEventListener('input', draw); form.addEventListener('change', draw);
      root.addEventListener('click', onClick);
      draw();
      return () => root.removeEventListener('click', onClick);
    },
  };
}
