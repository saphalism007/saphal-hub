// Foreign clients desk (#/foreign, ?c=countryId): for overseas companies setting up in Nepal. Pick the
// entry route from three questions, open a country profile (treaty, parent reporting, practical points),
// copy an English brief for the client, and jump to the articles, checklists and calculators.
import { COUNTRIES, countryById, ROUTES, suggestRoute, interestCap } from '../config/countries.js';
import { RATES } from '../config/rates.js';
import { articles } from '../lib/content.js';
import { moduleById } from '../config/modules.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { pageHead } from './_parts.js';

const NR = RATES.nonResident;
const P = (r) => `${+(r * 100).toFixed(2)}%`;

export function clientBrief(c, routeId = 'branch') {
  const r = ROUTES.find((x) => x.id === routeId) || ROUTES[1];
  return [
    `Setting up in Nepal: notes for a company from ${c.name}`,
    '',
    `1. Suggested route: ${r.title}. ${r.best}`,
    `   Approvals: ${r.approval}.`,
    `   Tax: ${r.tax}`,
    '',
    '2. Tax on payments from Nepal to your company',
    `   Service fees, royalty and interest: ${P(NR.service)} withholding by the Nepali payer${c.treaty ? `, interest capped at ${P(interestCap(c.id, false))} for non banks and ${P(interestCap(c.id, true))} for banks under the ${c.name} treaty` : ` (no comprehensive tax treaty between Nepal and ${c.name})`}.`,
    `   Dividends: ${P(NR.dividend)}, final. Contract payments to a non resident: ${P(NR.contract)}.`,
    `   Profit sent abroad by a branch: ${P(NR.branchRepatriation)} on the amount repatriated, after tax on the branch profit at the entity rate (${P(RATES.corporate.general)} for most businesses).`,
    `   VAT: services bought from abroad bear ${P(NR.vatReverseCharge)} VAT under reverse charge, paid by the Nepali buyer.`,
    '',
    '3. Documents from your side',
    '   Certificate of incorporation, memorandum and articles, board resolution to open in Nepal, latest audited accounts, passports of directors, and a power of attorney for the representative in Nepal; notarised in your country, attested as the Nepal authorities require, and translated into English or Nepali.',
    '',
    '4. Accounting and reporting',
    `   Books are kept in Nepal in NPR under Nepal Financial Reporting Standards, audited by a Nepali chartered accountant, and filed with the Office of the Company Registrar within six months of the Nepal year end (mid July). We can also prepare reports for your head office in ${c.framework}, to your year end of ${c.yearEnd}.`,
    '',
    ...(c.notes.length ? ['5. Points particular to your country', ...c.notes.map((n) => `   ${n}`), ''] : []),
    'These notes are general guidance. We will confirm current rules with the authorities for your specific case.',
  ].join('\n');
}

export function render({ query }) {
  const c = countryById[query.get('c')];
  const secs = (moduleById('inbound')?.sections || []).map((x) => x.id);
  const mod = articles.filter((a) => a.module === 'inbound').sort((a, b) => secs.indexOf(a.section) - secs.indexOf(b.section) || a.order - b.order);
  return {
    title: c ? `Foreign clients: ${c.name}` : 'Foreign clients desk',
    html: `${pageHead('Foreign clients desk', 'For companies from abroad setting up in Nepal: choose the entry route, see what changes for each country, and send the client a clear brief. The full guides are in the Foreign Clients in Nepal module.', '<a href="#/m/inbound">Foreign Clients in Nepal</a>')}
      <section class="card card-pad stack">
        <h2 class="h3">Which route fits?</h2>
        <label class="checkline"><input type="checkbox" id="fr-earn" checked> <span>The client will earn income in Nepal (sell, contract, provide services)</span></label>
        <label class="checkline"><input type="checkbox" id="fr-long"> <span>The business is long term, not one project or contract</span></label>
        <label class="checkline"><input type="checkbox" id="fr-partner"> <span>A Nepali partner will hold shares</span></label>
        <div id="fr-route" aria-live="polite"></div>
      </section>
      <div class="table-wrap section"><table class="working"><thead><tr><th>Route</th><th>Earn income</th><th>Approval</th><th>Tax</th></tr></thead><tbody>
        ${ROUTES.map((r) => `<tr><td><strong>${esc(r.title)}</strong><div class="xsmall muted">${esc(r.best)}</div></td><td>${r.earn ? 'Yes' : 'No'}</td><td class="small">${esc(r.approval)}</td><td class="small">${esc(r.tax)}</td></tr>`).join('')}
      </tbody></table></div>
      <section class="section">
        <h2 class="h3">Country profiles</h2>
        <div class="chips-row">${COUNTRIES.map((x) => `<a class="chip" href="#/foreign?c=${x.id}" aria-pressed="${c?.id === x.id}">${esc(x.name)}</a>`).join('')}</div>
        ${c ? `<article class="card card-pad stack" id="fr-country">
          <h3 class="h3">${esc(c.name)}${c.verify ? ' <span class="flag flag-verify">Verify</span>' : ''}</h3>
          <div class="table-wrap"><table class="working"><tbody>
            <tr><td>Tax treaty with Nepal</td><td>${c.treaty ? `Yes. ${esc(c.treatyNote || '')}` : 'No comprehensive treaty: Nepal domestic rates apply'}</td></tr>
            <tr><td>Interest withholding cap</td><td>${P(interestCap(c.id, false))} for others, ${P(interestCap(c.id, true))} for a bank</td></tr>
            <tr><td>Dividend withholding</td><td>${P(NR.dividend)} final${c.treaty ? ' (domestic rate, already below the treaty limit)' : ''}</td></tr>
            <tr><td>Service fee and royalty</td><td>${P(NR.service)}${c.treaty ? ', check the treaty article on business profits and royalties' : ''}</td></tr>
            <tr><td>Parent reporting framework</td><td>${esc(c.framework)}</td></tr>
            <tr><td>Parent year end</td><td>${esc(c.yearEnd)}</td></tr>
            <tr><td>Currency</td><td>${esc(c.currency)}</td></tr>
          </tbody></table></div>
          <ul class="sd-list">${c.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
          <div class="field"><label for="fr-brief-route">Brief for route</label><select class="input" id="fr-brief-route">${ROUTES.map((r) => `<option value="${r.id}"${r.id === 'branch' ? ' selected' : ''}>${esc(r.title)}</option>`).join('')}</select></div>
          <div class="btn-row no-print"><button class="btn btn-primary" type="button" data-a="brief">${icon('Copy')} Copy client brief</button><button class="btn" type="button" onclick="print()">${icon('Printer')} Print</button></div>
        </article>` : '<p class="small muted">Pick a country to see its profile and copy a brief for the client.</p>'}
      </section>
      <section class="section"><h2 class="h3">Use next</h2><div class="card list">
        <a class="list-item" href="#/checklists?l=branch">${icon('ClipboardList')}<span class="grow"><span class="t">Documents: branch or liaison office</span></span>${icon('ChevronRight')}</a>
        <a class="list-item" href="#/checklists?l=fdi-co">${icon('ClipboardList')}<span class="grow"><span class="t">Documents: company with foreign investment</span></span>${icon('ChevronRight')}</a>
        <a class="list-item" href="#/tools/branch-tax">${icon('Calculator')}<span class="grow"><span class="t">Branch profit and repatriation tax</span></span>${icon('ChevronRight')}</a>
        <a class="list-item" href="#/tools/foreign-payment">${icon('Globe')}<span class="grow"><span class="t">Paying a foreign party: TDS, treaty and VAT</span></span>${icon('ChevronRight')}</a>
      </div></section>
      ${mod.length ? `<section class="section"><h2 class="h3">Guides</h2><div class="card list">${mod.map((a) => `<a class="list-item" href="#/a/${esc(a.id)}"><span class="grow"><span class="t">${esc(a.title)}</span><span class="s">${esc(a.summary)}</span></span>${icon('ChevronRight')}</a>`).join('')}</div></section>` : ''}`,
    mount(root) {
      const box = root.querySelector('#fr-route');
      const show = () => {
        const id = suggestRoute({ earn: root.querySelector('#fr-earn').checked, longTerm: root.querySelector('#fr-long').checked, partner: root.querySelector('#fr-partner').checked });
        const r = ROUTES.find((x) => x.id === id);
        box.innerHTML = `<div class="headline"><div class="hl-item main"><div class="k">Suggested route</div><div class="v">${esc(r.title)}</div></div></div><p class="small">${esc(r.best)} ${esc(r.tax)}</p>`;
        const sel = root.querySelector('#fr-brief-route'); if (sel) sel.value = id;
      };
      const onChange = (e) => { if (e.target.closest('.checkline')) show(); };
      const onClick = async (e) => {
        if (e.target.closest('[data-a="brief"]') && c && await copyText(clientBrief(c, root.querySelector('#fr-brief-route').value))) toast('Brief copied');
      };
      root.addEventListener('change', onChange); root.addEventListener('click', onClick); show();
      if (c) root.querySelector('#fr-country')?.scrollIntoView({ block: 'start' });
      return () => { root.removeEventListener('change', onChange); root.removeEventListener('click', onClick); };
    },
  };
}
