// Standards encyclopedia (#/standards, ?s=id, ?g=group): every NFRS and NAS in the full set with the rules
// that matter, how to apply them when preparing statements in Nepal, what the auditor checks, disclosures,
// Nepal notes and common mistakes. Search filters the list as you type.
import { STANDARDS, STANDARD_GROUPS } from '../config/standards.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const block = (title, items) => (items?.length ? `<h3 class="h4">${title}</h3><ul class="sd-list">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '');
const asText = (s) => [`${s.code}: ${s.title}`, s.scope, ...[['Key rules', s.key], ['Preparing statements', s.prep], ['Auditor checks', s.audit], ['Disclose', s.disclose], ['Nepal notes', s.nepal], ['Common mistakes', s.mistakes]].filter(([, l]) => l?.length).map(([t, l]) => `\n${t}\n${l.map((x) => `- ${x}`).join('\n')}`)].join('\n');

function detail(s) {
  const i = STANDARDS.indexOf(s);
  const prev = STANDARDS[i - 1]; const next = STANDARDS[i + 1];
  return `<article class="card card-pad stack sd-detail" id="sd-detail">
    <div class="small muted">${esc(s.group)}${s.verify ? ' <span class="flag flag-verify">Verify</span>' : ''}</div>
    <h2 class="section-title">${esc(s.code)}: ${esc(s.title)}</h2>
    <p>${esc(s.scope)}</p>
    ${block('Key rules', s.key)}${block('Preparing the statements', s.prep)}${block('What the auditor checks', s.audit)}${block('Disclose', s.disclose)}${block('Nepal notes', s.nepal)}${block('Common mistakes', s.mistakes)}
    <p class="xsmall muted">Summary in plain words for reference; read the standard as issued by ASB Nepal for the full requirements.</p>
    <div class="btn-row no-print">${s.article ? `<a class="btn" href="#/a/${esc(s.article)}">${icon('BookOpen')} Full article</a>` : ''}<button class="btn" type="button" data-a="copy">${icon('Copy')} Copy</button><button class="btn" type="button" onclick="print()">${icon('Printer')} Print</button></div>
    <div class="btn-row no-print">${prev ? `<a class="btn" href="#/standards?s=${prev.id}">${icon('ChevronLeft')} ${esc(prev.code)}</a>` : ''}${next ? `<a class="btn" href="#/standards?s=${next.id}">${esc(next.code)} ${icon('ChevronRight')}</a>` : ''}</div>
  </article>`;
}

export function render({ query }) {
  const open = STANDARDS.find((x) => x.id === query.get('s'));
  const g = query.get('g') || '';
  return {
    title: open ? `${open.code}: ${open.title}` : 'NFRS and NAS standards',
    html: `${pageHead('NFRS and NAS, standard by standard', `All ${STANDARDS.length} pronouncements in Nepal's full NFRS set, each with the rules that matter, how to apply them when preparing statements, what the auditor checks, the disclosures, Nepal notes and the usual mistakes.`, '<a href="#/m/afr">Financial reporting</a>')}
      ${open ? detail(open) : ''}
      <div class="lk-filter no-print${open ? ' section' : ''}"><input class="input" type="search" id="sd-q" placeholder="Search, for example lease, gratuity, deferred tax, ECL" aria-label="Search standards"></div>
      <div class="chips-row no-print"><a class="chip" href="#/standards" aria-pressed="${!g}">All</a>${STANDARD_GROUPS.map((x) => `<a class="chip" href="#/standards?g=${x}" aria-pressed="${g === x}">${x}</a>`).join('')}</div>
      <div class="card no-print"><div class="list" id="sd-list">${STANDARDS.filter((x) => !g || x.group === g).map((x) => `<a class="list-item sd-row" href="#/standards?s=${x.id}${g ? `&g=${g}` : ''}" data-t="${esc(`${x.code} ${x.title} ${x.scope} ${x.key.join(' ')} ${(x.nepal || []).join(' ')} ${(x.prep || []).join(' ')}`.toLowerCase())}"><span class="sd-code">${esc(x.code)}</span><span class="grow"><span class="t">${esc(x.title)}</span><span class="s">${esc(x.scope)}</span></span>${icon('ChevronRight')}</a>`).join('')}</div></div>`,
    mount(root) {
      const q = root.querySelector('#sd-q');
      const onInput = (ev) => {
        if (ev.target !== q) return;
        const t = q.value.trim().toLowerCase();
        root.querySelectorAll('.sd-row').forEach((r) => { r.hidden = !!t && !t.split(/\s+/).every((w) => r.dataset.t.includes(w)); });
      };
      const onClick = async (ev) => { if (ev.target.closest('[data-a="copy"]') && open && await copyText(asText(open))) toast('Copied'); };
      root.addEventListener('input', onInput); root.addEventListener('click', onClick);
      if (open) root.querySelector('#sd-detail')?.scrollIntoView({ block: 'start' });
      return () => { root.removeEventListener('input', onInput); root.removeEventListener('click', onClick); };
    },
  };
}
