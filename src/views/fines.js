// Penalties, fines, fees and interest (#/fines): every provision in one searchable table, interest rates on
// their own, and the OCR fee and late filing schedules. Data from src/config/penalties.js and rates.js.
import { PENALTIES } from '../config/penalties.js';
import { RATES } from '../config/rates.js';
import { esc } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { npr } from '../tools/_ui.js';
import { pageHead } from './_parts.js';

const ACTS = [...new Set(PENALTIES.map((p) => p.act))];
const short = (a) => a.replace(/ \d{4}$/, '').replace('Asset (Money) Laundering Prevention Act', 'AML Act').replace('Contribution Based Social Security Act', 'SSF Act');
const isInterest = (p) => /interest|additional fee/i.test(p.title) || (p.calc.type === 'annual' || p.calc.type === 'perDay');
const flag = (p) => (p.verify ? ' <span class="flag flag-verify">Verify</span>' : '');
const lakh = (n) => (n === Infinity ? 'and above' : `up to ${npr(n)}`);

function row(p) {
  return `<tr class="fn-row" data-t="${esc(`${p.act} ${p.section} ${p.title} ${p.basis}`.toLowerCase())}" data-act="${esc(p.act)}">
    <td><a href="#/tools/penalty?id=${p.id}">${esc(p.title)}</a>${flag(p)}<div class="xsmall muted">${esc(short(p.act))}, section ${esc(p.section)}</div></td>
    <td class="small">${esc(p.basis)}</td></tr>`;
}

export function render({ query }) {
  const act = query.get('act') || '';
  const list = PENALTIES.filter((p) => !act || p.act === act);
  const interest = PENALTIES.filter(isInterest);
  const o = RATES.ocr;
  const lf = o.lateFiling;
  return {
    title: 'Penalties, fines, fees and interest',
    html: `${pageHead('Penalties, fines, fees and interest', `${PENALTIES.length} provisions across ${ACTS.length} laws, the interest rates on late tax, and the OCR fee schedules. Tap a provision to compute it with dates.`, '<a href="#/tools">Tools</a>')}
      <div class="lk-filter"><input class="input" type="search" id="fn-q" placeholder="Search, for example late return, TDS, SSF, customs" aria-label="Search penalties"></div>
      <div class="chips-row"><a class="chip" href="#/fines" aria-pressed="${!act}">All laws</a>${ACTS.map((a) => `<a class="chip" href="#/fines?act=${encodeURIComponent(a)}" aria-pressed="${a === act}">${esc(short(a))}</a>`).join('')}</div>

      ${act ? '' : `<section class="section"><div class="section-head"><h2 class="section-title">Interest and late payment charges</h2></div>
        <div class="table-wrap card"><table class="working"><thead><tr><th>Charge</th><th>Rate and basis</th></tr></thead><tbody>${interest.map(row).join('')}</tbody></table></div>
        <p class="xsmall muted">Part of a month counts as a full month for income tax interest and fees. The normal interest rate under the Income Tax Act is 15% a year.</p></section>`}

      <section class="section"><div class="section-head"><h2 class="section-title">${act ? esc(act) : 'Every penalty and fine'}</h2><a class="link" href="#/tools/penalty">${icon('Calculator')} Calculator</a></div>
        <div class="table-wrap card"><table class="working" id="fn-table"><thead><tr><th>Provision</th><th>Penalty or fine</th></tr></thead><tbody>${list.map(row).join('')}</tbody></table></div>
        <p class="small muted" id="fn-none" hidden>No provision matches. Try another word.</p></section>

      ${act && !/Companies/.test(act) ? '' : `<section class="section"><div class="section-head"><h2 class="section-title">OCR late filing fines (Companies Act section 81)</h2></div>
        <div class="table-wrap card"><table class="working"><thead><tr><th>Paid up capital</th>${lf.stepsLabel.map((s) => `<th class="num">${esc(s)}</th>`).join('')}</tr></thead><tbody>
          ${lf.bands.map((b, i) => `<tr><td>${i === 0 ? lakh(b.upto) : b.upto === Infinity ? `Above ${npr(lf.bands[i - 1].upto)}` : `${npr(lf.bands[i - 1].upto)} to ${npr(b.upto)}`}</td>${b.steps.map((x) => `<td class="num">${npr(x)}</td>`).join('')}</tr>`).join('')}
          <tr><td>Not for profit company</td>${lf.notForProfit.map((x) => `<td class="num">${npr(x)}</td>`).join('')}</tr></tbody></table></div></section>

      <section class="section"><div class="section-head"><h2 class="section-title">Company registration fees (OCR)</h2><a class="link" href="#/tools/ocr-fee">${icon('Calculator')} Fee tool</a></div>
        <div class="row2 fn-fees">
          <div class="table-wrap card"><table class="working"><thead><tr><th>Private company, authorised capital</th><th class="num">Fee</th></tr></thead><tbody>${o.private.map((b) => `<tr><td>${lakh(b.upto)}</td><td class="num">${npr(b.fee)}</td></tr>`).join('')}<tr><td>Each further crore</td><td class="num">${npr(o.privateAbovePerCrore)}</td></tr></tbody></table></div>
          <div class="table-wrap card"><table class="working"><thead><tr><th>Public company, authorised capital</th><th class="num">Fee</th></tr></thead><tbody>${o.public.map((b) => `<tr><td>${lakh(b.upto)}</td><td class="num">${npr(b.fee)}</td></tr>`).join('')}<tr><td>Each further crore</td><td class="num">${npr(o.publicAbovePerCrore)}</td></tr><tr><td>Not for profit company</td><td class="num">${npr(o.notForProfit)}</td></tr></tbody></table></div>
        </div>
        <p class="xsmall muted">${esc(o.source)}. Increase of capital pays the difference between the fee for the new and the old capital.</p></section>`}

      <p class="xsmall muted section">Reference only. Penalties shown as a range use the upper limit in the calculator. Rules change with each Finance Act: confirm with the current text before advising.</p>`,
    mount(root) {
      const q = root.querySelector('#fn-q');
      const none = root.querySelector('#fn-none');
      const onInput = () => {
        const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        let shown = 0;
        root.querySelectorAll('#fn-table .fn-row').forEach((r) => { const hit = words.every((w) => r.dataset.t.includes(w)); r.hidden = !hit; if (hit) shown++; });
        root.querySelectorAll('.fn-row').forEach((r) => { if (!r.closest('#fn-table')) r.hidden = !words.every((w) => r.dataset.t.includes(w)); });
        none.hidden = shown > 0;
      };
      q.addEventListener('input', onInput);
      return () => q.removeEventListener('input', onInput);
    },
  };
}
