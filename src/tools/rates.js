// Every rate the app uses, in one searchable page, drawn straight from src/config/rates.js so it never disagrees with the calculators.
import { RATES } from '../config/rates.js';
import { esc } from '../lib/dom.js';
import { npr, pct } from './_ui.js';
import { pageHead } from '../views/_parts.js';

const P = (r) => pct(r * 100);
const table = (head, rows) => `<div class="table-wrap"><table class="working"><thead><tr>${head.map((h, i) => `<th${i ? ' class="num"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td${i ? ' class="num"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const block = (id, title, src, verify, body) => `<section class="section rt-block" id="${id}" data-text="${esc(title)}">
  <div class="section-head"><h2 class="section-title">${esc(title)}</h2>${verify ? '<span class="flag flag-verify">Verify</span>' : ''}</div>
  ${body}<p class="xsmall muted">${esc(src)}</p></section>`;

export function render() {
  const R = RATES;
  const C = R.corporate;
  const L = R.labour;
  const blocks = [
    block('slabs', `Individual and couple tax slabs, FY ${R.fy}`, R.slabs.source, R.slabs.verify, table(['Taxable income', 'Rate'], R.slabs.bands.map((b) => [esc(b.label), P(b.rate)])) +
      `<p class="small">The first band is the 1% social security tax on employment income. It is not charged to ${esc(R.slabs.ssTaxWaivedFor.join(', ').toLowerCase())}.</p>`),
    block('reliefs', 'Reductions and credits for individuals', 'Income Tax Act 2058, Schedule 1, sections 51 and 63', false, table(['Item', 'Limit'], [
      ['Retirement contribution (approved fund, SSF, CIT)', `${npr(R.personal.retirementContribution.capAmount)} or one third of income`],
      ['Life insurance premium', npr(R.personal.lifeInsurance.cap)],
      ['Health insurance premium', npr(R.personal.healthInsurance.cap)],
      ['Private building insurance', npr(R.personal.houseInsurance.cap)],
      ['Children\'s education fee', `${P(R.personal.childEducation.fraction)} up to ${npr(R.personal.childEducation.cap)}`],
      ['Resident woman with only employment income', `${P(R.personal.femaleRebate.rate)} rebate of tax`],
      ['Medical tax credit', `${P(R.personal.medicalCredit.rate)} up to ${npr(R.personal.medicalCredit.cap)}`],
      ...Object.entries(R.personal.remoteArea.classes).map(([k, v]) => [`Remote area allowance, class ${k}`, npr(v)]),
    ])),
    block('tds', `TDS rates, FY ${R.fy}`, R.tds.source, R.tds.verify, table(['Payment', 'Rate'], R.tds.items.map((t) => [esc(t.label), P(t.rate)]))),
    block('corporate', 'Entity tax rates', C.source, C.verify, table(['Entity', 'Rate'], [
      ['General rate', P(C.general)], ['Banks and financial institutions', P(C.banksAndFinance)], ['Telecom and internet service', P(C.telecomInternet)],
      ['Tobacco and alcohol', P(C.tobaccoAlcohol)], ['General insurance', P(C.insuranceGeneral)], ['Petroleum', P(C.petroleum)], ['Capital market businesses', P(C.capitalMarket)],
      ['Special industry', P(C.specialIndustry)], ['Guthi and community schools', P(C.guthiSchool)], ['Repatriation by a non resident branch', P(C.nrRepatriation)],
      ['Savings and credit cooperative (by area)', C.cooperative.savingsCredit.map(P).join(', ')], ['Other cooperatives (by area)', C.cooperative.other.map(P).join(', ')],
    ]) + `<p class="small muted">Cooperative rates by area: ${esc(C.cooperative.note)}.</p>`),
    block('cgt', 'Capital gains', R.capitalGains.source, R.capitalGains.verify, table(['Disposal', 'Rate'], [
      ['Land or building held 5 years or more, individual', P(R.capitalGains.landBuildingOver5)], ['Land or building held under 5 years, individual', P(R.capitalGains.landBuildingUnder5)],
      ['Compulsory acquisition', P(R.capitalGains.compulsoryAcquisition)], ['Listed shares held over 365 days, individual', P(R.capitalGains.listedOver365)],
      ['Listed shares held up to 365 days, individual', P(R.capitalGains.listedUpto365)], ['Listed shares, entity', P(R.capitalGains.listedEntity)],
      ['Unlisted shares, individual', P(R.capitalGains.unlistedIndividual)], ['Unlisted shares, entity', P(R.capitalGains.unlistedEntity)],
    ])),
    block('vat', 'VAT', R.vat.source, R.vat.registration.verify || R.vat.withholdingVerify, table(['Item', 'Rate or limit'], [
      ['Standard rate', P(R.vat.standard)], ['Reduced rate (ride sharing, freight on platforms, electricity to consumers)', P(R.vat.reduced)],
      ['Registration threshold, goods', npr(R.vat.registration.goods)], ['Registration threshold, services', npr(R.vat.registration.services)],
      ['VAT deposited by a government payer in the supplier\'s name', P(R.vat.withholdingShare)],
    ])),
    block('advance', 'Advance tax and interest', R.advanceTax.source, R.advanceTax.verify, table(['Instalment by end of', 'Cumulative share'], R.advanceTax.instalments.map((i) => [i.by, P(i.cumulative)])) +
      `<p class="small">No advance tax when the estimated tax is ${npr(R.advanceTax.thresholdNoAdvance)} or less. Interest on shortfall at ${P(R.advanceTax.interestRate)} a year; a shortfall is ignored when ${P(R.advanceTax.tolerance)} of the instalment was paid.</p>`),
    block('dep', 'Depreciation pools', R.depreciation.source, R.depreciation.verify, table(['Pool', 'Rate'], Object.entries(R.depreciation.pools).map(([k, p]) => [`${k}: ${esc(p.label)}`, P(p.rate)])) +
      `<p class="small">Repairs above ${P(R.depreciation.repairLimit)} of the pool's opening value are added to the pool.</p>`),
    block('labour', 'Payroll, SSF and labour', L.source, L.verify, table(['Item', 'Rate or amount'], [
      ['SSF employer contribution', P(L.ssf.employer)], ['SSF employee contribution', P(L.ssf.employee)], ['SSF total on basic salary', P(L.ssf.total)],
      ['Gratuity (outside SSF)', P(L.gratuityRate)], ['Provident fund (outside SSF)', P(L.pfRate)],
      ['Minimum basic salary a month', npr(L.minimumBasic)], ['Minimum dearness allowance a month', npr(L.minimumDearness)], ['Minimum total a month', npr(L.minimumMonthly)],
      ['Festival allowance', `${L.festivalAllowanceMonths} month's basic a year`], ['Home leave', `1 day for every ${L.homeLeave.workDaysPerLeaveDay} days worked, up to ${L.homeLeave.maxAccumulate}`],
      ['Sick leave', `${L.sickLeave.perYear} days a year, up to ${L.sickLeave.maxAccumulate}`],
    ])),
    block('ocr', 'OCR late filing fines (Companies Act section 81)', R.ocr.source, false, table(['Paid up capital', ...R.ocr.lateFiling.stepsLabel], R.ocr.lateFiling.bands.map((b, i, a) => [i === a.length - 1 ? `Above ${npr(a[i - 1].upto)}` : `Up to ${npr(b.upto)}`, ...b.steps.map((s) => npr(s))]))),
  ];
  return {
    title: 'All rates',
    html: `${pageHead(`All rates, FY ${R.fy}`, `Every rate the calculators use, with its source. Checked ${esc(R.checked)}. The Penalty table has fines and interest by law.`, '<a href="#/tools">Tools</a>')}
      <div class="lk-filter"><input class="input" type="search" id="rt-q" placeholder="Filter, for example rent, SSF or 27" aria-label="Filter rates"></div>
      <nav class="chips-row">${['slabs', 'tds', 'corporate', 'cgt', 'vat', 'advance', 'dep', 'labour', 'ocr', 'reliefs'].map((id) => `<a class="chip" href="#/tools/rates" data-jump="${id}">${{ slabs: 'Slabs', tds: 'TDS', corporate: 'Entities', cgt: 'Capital gains', vat: 'VAT', advance: 'Advance tax', dep: 'Depreciation', labour: 'Payroll', ocr: 'OCR fines', reliefs: 'Reliefs' }[id]}</a>`).join('')}<a class="chip" href="#/a/penalties/master-table/01-penalty-master-table">Penalties</a></nav>
      <div id="rt-list">${blocks.join('')}</div>`,
    mount(root) {
      const q = root.querySelector('#rt-q');
      const onInput = () => {
        const t = q.value.trim().toLowerCase();
        root.querySelectorAll('.rt-block').forEach((b) => {
          let any = !t || b.dataset.text.toLowerCase().includes(t);
          b.querySelectorAll('tbody tr').forEach((tr) => { const hit = !t || any || tr.textContent.toLowerCase().includes(t); tr.hidden = !hit; if (hit) any = true; });
          b.hidden = !any;
        });
      };
      const onClick = (e) => { const j = e.target.closest('[data-jump]'); if (j) { e.preventDefault(); root.querySelector(`#${j.dataset.jump}`)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } };
      q.addEventListener('input', onInput); root.addEventListener('click', onClick);
      return () => { q.removeEventListener('input', onInput); root.removeEventListener('click', onClick); };
    },
  };
}
