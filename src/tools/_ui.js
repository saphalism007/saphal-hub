// Shared calculator UI: inputs, step by step working, Copy result and Print with firm branding.
import { SITE } from '../config/site.js';
import { icon } from '../lib/icons.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { formatNpr, formatNumber } from '../lib/format.js';
import { formatBoth } from '../lib/nepali-date.js';

export const npr = (v, d = 0) => formatNpr(v, { decimals: d });
export const num = (v, d = 2) => formatNumber(v, d);
export const pct = (v, d = 2) => `${(+v).toFixed(d).replace(/\.?0+$/, '')}%`;

/** Parse "12,34,567.50" or "1234567" into a number. Empty gives 0. */
export const parseAmount = (s) => {
  const n = parseFloat(String(s ?? '').replace(/[,\s]/g, ''));
  return Number.isFinite(n) ? n : 0;
};

export function field({ id, label, value = '', type = 'amount', hint = '', options, step, min, max, suffix }) {
  let input;
  if (options) {
    input = `<select class="input" id="${id}" name="${id}">${options.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  } else if (type === 'amount') {
    input = `<input class="input num" id="${id}" name="${id}" inputmode="decimal" autocomplete="off" value="${esc(value)}" />`;
  } else {
    input = `<input class="input num" id="${id}" name="${id}" type="${type}"${step ? ` step="${step}"` : ''}${min != null ? ` min="${min}"` : ''}${max != null ? ` max="${max}"` : ''} value="${esc(value)}" />`;
  }
  return `<div class="field"><label for="${id}">${esc(label)}${suffix ? ` <span class="muted">(${esc(suffix)})</span>` : ''}</label>${input}${hint ? `<span class="xsmall muted">${hint}</span>` : ''}</div>`;
}

export const check = (id, label, checked = false) =>
  `<label class="checkline"><input type="checkbox" id="${id}" name="${id}"${checked ? ' checked' : ''} /> <span>${esc(label)}</span></label>`;

/** rows: [label, value, {strong, note, indent}] or a string for a sub heading. */
export function working(rows) {
  return `<div class="table-wrap"><table class="working"><tbody>${rows.map((r) => {
    if (typeof r === 'string') return `<tr class="sub"><th colspan="2">${esc(r)}</th></tr>`;
    const [label, value, o = {}] = r;
    // Amounts and rates stay on one line and align right; words wrap so the table fits a phone.
    const plain = String(value).replace(/<[^>]+>/g, '').trim();
    const numeric = /^(NPR\s)?[-()\d,.\s]+%?$|^NPR\s/.test(plain) && plain.length <= 24;
    return `<tr class="${o.strong ? 'total' : ''}"><td${o.indent ? ' class="indent"' : ''}>${esc(label)}${o.note ? `<div class="xsmall muted">${esc(o.note)}</div>` : ''}</td><td class="${numeric ? 'num' : 'val'}">${value}</td></tr>`;
  }).join('')}</tbody></table></div>`;
}

export function grid(rowsHtml, head) {
  return `<div class="table-wrap"><table class="working"><thead><tr>${head.map((h, i) => `<th${i ? ' class="num"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rowsHtml}</tbody></table></div>`;
}

export function headline(items) {
  return `<div class="headline">${items.map(([k, v, cls]) => `<div class="hl-item ${cls || ''}"><div class="k">${esc(k)}</div><div class="v num">${v}</div></div>`).join('')}</div>`;
}

/** Page frame for a calculator: inputs on the left (or top), results on the right. */
export function frame({ title, lede, inputs, sourceNote = '' }) {
  return `
  <div class="print-head">
    <img src="logo.svg" alt="" />
    <div><div class="firm">${esc(SITE.firmLong)}</div><div class="sub">${esc(SITE.appName)}: ${esc(title)}</div></div>
    <div class="right">${esc(SITE.websiteLabel)}<br />Printed ${esc(formatBoth(new Date()))}</div>
  </div>
  <header class="page-head">
    <div class="eyebrow"><a href="#/tools">Tools</a></div>
    <h1 class="page-title">${esc(title)}</h1>
    ${lede ? `<p class="page-lede">${lede}</p>` : ''}
  </header>
  <div class="calc">
    <form class="card card-pad calc-inputs stack no-print-inputs" autocomplete="off" onsubmit="return false">${inputs}</form>
    <section class="calc-output" aria-live="polite">
      <div id="result"></div>
      <div class="btn-row no-print" style="margin-top:var(--s-4)">
        <button class="btn" type="button" data-tool="copy">${icon('Copy')}Copy result</button>
        <button class="btn" type="button" data-tool="print">${icon('Printer')}Print or save as PDF</button>
      </div>
      ${sourceNote ? `<div class="xsmall muted source-note">${sourceNote}</div>` : ''}
    </section>
  </div>
  <div class="print-foot">${esc(SITE.firmLong)}, ${esc(SITE.city)}. Calculation prepared with ${esc(SITE.appName)}. ${esc(SITE.disclaimer)}</div>`;
}

/**
 * Wires a calculator. compute(values) returns { html, text } or throws Error with a user message.
 * values: object of every input/select/checkbox in the form, by id.
 */
export function wire(root, compute) {
  const form = root.querySelector('form');
  const out = root.querySelector('#result');
  let lastText = '';
  const read = () => {
    const v = {};
    form.querySelectorAll('input, select').forEach((el) => {
      v[el.id] = el.type === 'checkbox' ? el.checked : el.value;
    });
    return v;
  };
  const run = () => {
    try {
      const r = compute(read());
      out.innerHTML = r.html;
      lastText = r.text || out.innerText;
    } catch (e) {
      out.innerHTML = `<div class="card card-pad"><p class="small" style="color:var(--bad)">${esc(e.message)}</p></div>`;
      lastText = '';
    }
  };
  let t;
  form.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 60); });
  form.addEventListener('change', run);
  // Format amount fields with Nepali grouping when the field loses focus.
  form.addEventListener('focusout', (e) => {
    const el = e.target;
    if (el.matches('input[inputmode="decimal"]') && el.value.trim()) {
      const n = parseAmount(el.value);
      const d = (String(el.value).split('.')[1] || '').replace(/,/g, '').length;
      el.value = formatNumber(n, Math.min(d, 2));
    }
  });
  root.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-tool]')?.dataset.tool;
    if (a === 'copy') { if (lastText && (await copyText(lastText))) toast('Result copied'); }
    if (a === 'print') window.print();
  });
  run();
  return run;
}
