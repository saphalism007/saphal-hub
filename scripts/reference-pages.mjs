// Writes the Quick Reference and Due Date Calendar articles from src/config/rates.js, src/config/compliance.js
// and the BS calendar engine, so the printable pages never drift from the figures the tools use.
// Run: node scripts/reference-pages.mjs [fyStart]   (default: the FY containing today)
import fs from 'node:fs';
import { RATES } from '../src/config/rates.js';
import { COMPLIANCES } from '../src/config/compliance.js';
import { itemsFor, fyStartOf } from '../src/lib/deadlines.js';
import { adToBs, bsToAd, daysInBsMonth, formatAd, MONTHS_EN } from '../src/lib/nepali-date.js';
import { groupNepali } from '../src/lib/format.js';

const fy = +process.argv[2] || fyStartOf(adToBs(new Date()));
const fyl = (y) => `${y}/${String((y + 1) % 100).padStart(2, '0')}`;
const today = new Date().toISOString().slice(0, 10);
const n = (v) => groupNepali(String(Math.round(v)));
const p = (v) => `${+(v * 100).toFixed(2)}%`;
const DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function fm(o) {
  const lines = Object.entries(o).map(([k, v]) => {
    if (Array.isArray(v)) {
      if (v.length && typeof v[0] === 'object') return `${k}:\n${v.map((s) => `  - label: ${s.label}\n    url: ${s.url}`).join('\n')}`;
      return `${k}: [${v.map((x) => (/[:,]/.test(x) ? `"${x}"` : x)).join(', ')}]`;
    }
    return `${k}: ${typeof v === 'string' && /[:#]/.test(v) ? `"${v.replace(/"/g, '\\"')}"` : v}`;
  });
  return `---\n${lines.join('\n')}\n---\n`;
}

/* ---------- Quick Reference ---------- */
const R = RATES;
const v = (flag) => (flag ? ' {{verify}}' : '');
const qr = [];
qr.push(fm({
  title: `Rates and thresholds at a glance, FY ${R.fy}`,
  order: 1,
  summary: `Income tax slabs, corporate rates, TDS, capital gains, VAT, depreciation, advance tax, labour and OCR figures for FY ${R.fy} on one printable page, generated from the same rate table the calculators use.`,
  act: 'Income Tax Act 2058; VAT Act 2052; Labour Act 2074; Companies Act 2063; Finance Act 2083',
  refs: ['Schedule 1', 'Schedule 2', 'Sections 87 to 95Ka', 'Section 94', 'VAT Act Section 7'],
  last_updated: today,
  last_verified: R.checked,
  updated_fy: `"${R.fy}"`,
  verify: false,
  sources: [
    { label: 'IRD rate sheets FY 2083/84', url: 'https://ird.gov.np/' },
    { label: 'Finance Act 2083, Ministry of Finance', url: 'https://mof.gov.np/' },
  ],
  tags: ['quick reference', 'rates', 'tds', 'slabs', 'thresholds', 'printable', 'cheat sheet'],
  related: ['tax/direct-tax/03-finance-act-2083-changes', 'tax/direct-tax/13-tds', 'reference/calendar/01-due-date-calendar'],
}));
qr.push(`
## Key points

- Every figure on this page is read from the rate table behind the calculators (\`src/config/rates.js\`), last checked ${R.checked}. Print it from the article menu.
- Items marked Verify are not yet confirmed against the official text; see the linked articles for the detail and the source.
- Rates apply to FY ${R.fy}, the income year from 1 Shrawan ${fy} to the end of Ashadh ${fy + 1}.

## Resident natural persons, Schedule 1 section 1(1)

| Taxable income band (NPR) | Rate |
|---|---|
${R.slabs.bands.map((b) => `| ${b.label} | ${p(b.rate)}${b.ssTax ? ' (social security tax on employment income)' : ''} |`).join('\n')}

One table now applies to a single person and to a couple. The 1% band does not apply to: ${R.slabs.ssTaxWaivedFor.join(', ').toLowerCase()}.

| Deduction or credit | Limit |
|---|---|
| Retirement contribution (section 63) | Lower of NPR ${n(R.personal.retirementContribution.capAmount)} and one third of assessable income |
| Life insurance premium | NPR ${n(R.personal.lifeInsurance.cap)} |
| Health insurance premium | NPR ${n(R.personal.healthInsurance.cap)} |
| Private house insurance | NPR ${n(R.personal.houseInsurance.cap)} |
| Children's education fees | ${p(R.personal.childEducation.fraction)} of fees, up to NPR ${n(R.personal.childEducation.cap)} |
| Woman with only employment income | ${p(R.personal.femaleRebate.rate)} rebate on tax |
| Medical tax credit (section 51) | ${p(R.personal.medicalCredit.rate)} of expense, up to NPR ${n(R.personal.medicalCredit.cap)}${v(R.personal.medicalCredit.verify)} |
| Remote area allowance (classes A to E) | ${Object.entries(R.personal.remoteArea.classes).map(([k, x]) => `${k} ${n(x)}`).join(', ')} |

## Entities, Schedule 1 section 2

| Entity | Rate |
|---|---|
| General rate | ${p(R.corporate.general)} |
| Banks and financial institutions | ${p(R.corporate.banksAndFinance)} |
| Telecom and internet service | ${p(R.corporate.telecomInternet)} |
| Tobacco and alcohol | ${p(R.corporate.tobaccoAlcohol)} |
| General insurance, petroleum, capital market businesses | ${p(R.corporate.insuranceGeneral)} |
| Special industry | ${p(R.corporate.specialIndustry)} |
| Private school or guthi run school | ${p(R.corporate.guthiSchool)} |
| Savings and credit cooperative (${R.corporate.cooperative.note.toLowerCase()}) | ${R.corporate.cooperative.savingsCredit.map(p).join(', ')} |
| Other cooperatives (same order) | ${R.corporate.cooperative.other.map(p).join(', ')} |
| Repatriation of profit by a non resident's branch | ${p(R.corporate.nrRepatriation)} |

Concessions under sections 11 and 11Ka reduce these rates for qualifying industries; see the incentives article.

## Withholding tax (TDS)

| Payment | Rate |
|---|---|
${R.tds.items.map((t) => `| ${t.label} | ${p(t.rate)} |`).join('\n')}

Deposit and file e-TDS within 25 days of the month end (section 90).

## Capital gains, resident natural persons

| Disposal | Rate |
|---|---|
| Land or building held 5 years or more | ${p(R.capitalGains.landBuildingOver5)} |
| Land or building held under 5 years | ${p(R.capitalGains.landBuildingUnder5)} |
| Compulsory acquisition | ${p(R.capitalGains.compulsoryAcquisition)} |
| Listed securities held more than 365 days | ${p(R.capitalGains.listedOver365)} |
| Listed securities held 365 days or less | ${p(R.capitalGains.listedUpto365)} |
| Listed securities, entity | ${p(R.capitalGains.listedEntity)} |
| Unlisted shares, individual | ${p(R.capitalGains.unlistedIndividual)} |
| Unlisted shares, entity | ${p(R.capitalGains.unlistedEntity)} |

## VAT

| Item | Figure |
|---|---|
| Standard rate | ${p(R.vat.standard)} |
| Reduced rate (ride sharing transport and freight; electricity to final consumers) | ${p(R.vat.reduced)} |
| Registration threshold, goods | NPR ${n(R.vat.registration.goods)}${v(R.vat.registration.verify)} |
| Registration threshold, services | NPR ${n(R.vat.registration.services)}${v(R.vat.registration.verify)} |
| Share of VAT withheld by government bodies on payment | ${p(R.vat.withholdingShare)}${v(R.vat.withholdingVerify)} |

Return and payment within 25 days of the end of the tax period.

## Depreciation pools, Schedule 2

| Pool | Assets | Rate |
|---|---|---|
${Object.entries(R.depreciation.pools).map(([k, x]) => `| ${k} | ${x.label} | ${p(x.rate)} |`).join('\n')}

Repairs and improvements up to ${p(R.depreciation.repairLimit)} of the pool's opening written down value are deductible; the excess is added to the pool.

## Advance tax, section 94

| By the end of | Cumulative share of estimated tax |
|---|---|
${R.advanceTax.instalments.map((i) => `| ${i.by} | ${p(i.cumulative)} |`).join('\n')}

Not required when the year's estimate is below NPR ${n(R.advanceTax.thresholdNoAdvance)}. Interest on a shortfall is ${p(R.advanceTax.interestRate)} a year under section 118.

## Labour and SSF

| Item | Figure |
|---|---|
| Minimum wage from 1 Shrawan 2082 | Basic NPR ${n(R.labour.minimumBasic)} plus dearness allowance NPR ${n(R.labour.minimumDearness)}, total NPR ${n(R.labour.minimumMonthly)} a month |
| SSF contribution on basic salary | Employer ${p(R.labour.ssf.employer)}, employee ${p(R.labour.ssf.employee)}, total ${p(R.labour.ssf.total)} |
| Gratuity (non SSF) | ${p(R.labour.gratuityRate)} of basic salary |
| Provident fund (non SSF) | ${p(R.labour.pfRate)} each by employer and employee |
| Home leave | 1 day for every ${R.labour.homeLeave.workDaysPerLeaveDay} days worked, up to ${R.labour.homeLeave.maxAccumulate} days accumulated |
| Sick leave | ${R.labour.sickLeave.perYear} days a year, up to ${R.labour.sickLeave.maxAccumulate} days accumulated |

SSF deposits are due within 15 days of the month end.

## OCR

| Item | Figure |
|---|---|
| Registration fee, private company | NPR ${n(R.ocr.private[0].fee)} (capital up to ${n(R.ocr.private[0].upto)}) to NPR ${n(R.ocr.private.at(-1).fee)} (up to ${n(R.ocr.private.at(-1).upto)}), then NPR ${n(R.ocr.privateAbovePerCrore)} a crore |
| Registration fee, public company | NPR ${n(R.ocr.public[0].fee)} to NPR ${n(R.ocr.public.at(-1).fee)} (up to ${n(R.ocr.public.at(-1).upto)}), then NPR ${n(R.ocr.publicAbovePerCrore)} a crore${v(R.ocr.verifyAbove)} |
| Not for profit company | NPR ${n(R.ocr.notForProfit)} |
| Late filing fine (section 81(2)), paid up capital up to NPR 25 lakh | ${R.ocr.lateFiling.bands[0].steps.map(n).join(', ')} for ${R.ocr.lateFiling.stepsLabel.join(', ').toLowerCase()} |
| Late filing fine, NPR 25 lakh to 1 crore | ${R.ocr.lateFiling.bands[1].steps.map(n).join(', ')} |
| Late filing fine, above NPR 1 crore | ${R.ocr.lateFiling.bands[2].steps.map(n).join(', ')} |

The OCR fee calculator applies the full schedule.

## Practical tips

- Use the calculators for anything beyond a quick check; they show the working and the source.
- Rates change each Finance Act. Check the Updated badge and the date at the top before relying on a figure in a letter.
`);
fs.mkdirSync('content/reference/quick-reference', { recursive: true });
fs.writeFileSync('content/reference/quick-reference/01-rates-at-a-glance.md', qr.join(''));

/* ---------- Due Date Calendar ---------- */
const rows = [];
const add = (due, what, law) => rows.push({ due, what, law, ad: bsToAd(due.y, due.m, due.d) });
const monthly = COMPLIANCES.filter((c) => c.kind === 'monthly');
for (const c of COMPLIANCES) {
  for (const it of itemsFor(c, fy)) {
    const what = c.kind === 'monthly' ? `${c.label}, for ${it.periodLabel}` : c.kind === 'instalments' ? `Advance tax instalment, ${it.periodLabel}` : `${c.label.replace(' for the previous FY', '')}, ${it.periodLabel}`;
    if (c.kind === 'monthly') continue; // listed in the monthly table below
    add(it.due, what, c.law.split(':')[0] + (c.verify ? ' {{verify}}' : ''));
  }
}
const shrawan1 = bsToAd(fy, 4, 1);
const ican = adToBs(new Date(shrawan1.getTime() + 59 * 86400000));
add(ican, 'ICAN membership and certificate of practice renewal (within 60 days of the FY start)', 'ICAN; see the firm compliance guide {{verify}}');
add({ y: fy, m: 6, d: daysInBsMonth(fy, 6) }, 'Excise licence renewal under the Finance Act 2083 amnesty, with the 2082/83 fee', 'Finance Act 2083, section 43');
add({ y: fy, m: 9, d: daysInBsMonth(fy, 9) }, 'Finance Act 2083 amnesty schemes close (income tax, VAT, excise, OCR arrears)', 'Finance Act 2083, sections 40 to 48');
add({ y: fy + 1, m: 2, d: 15 }, `Budget for FY ${fyl(fy + 1)} presented to Parliament`, 'Constitution of Nepal, Article 119(3)');
rows.sort((a, b) => a.ad - b.ad);

const monthlyRows = [];
let [py, pm] = [fy, 3];
for (let i = 0; i < 12; i++) {
  const [dy, dm] = pm === 12 ? [py + 1, 1] : [py, pm + 1];
  const cells = monthly.map((c) => {
    const d = Math.min(c.day, daysInBsMonth(dy, dm));
    const ad = bsToAd(dy, dm, d);
    return `${d} ${MONTHS_EN[dm - 1]} (${formatAd(ad).replace(/ \d{4}$/, '')})`;
  });
  monthlyRows.push(`| ${MONTHS_EN[pm - 1]} ${py} | ${cells.join(' | ')} |`);
  [py, pm] = pm === 12 ? [py + 1, 1] : [py, pm + 1];
}

const cal = [];
cal.push(fm({
  title: `Statutory due date calendar, FY ${fyl(fy)}`,
  order: 1,
  summary: `Every recurring statutory due date for FY ${fyl(fy)} (Shrawan ${fy} to Ashadh ${fy + 1}) in BS with the AD date and weekday, computed from the calendar checked against Hamro Patro: TDS, VAT, SSF and excise each month, advance tax, the income tax return, AGM and OCR filing, and this year's one off deadlines.`,
  act: 'Income Tax Act 2058; VAT Act 2052; Companies Act 2063; Contribution Based Social Security Act 2074; Finance Act 2083',
  refs: ['ITA sections 90, 94, 96', 'VAT Act Section 19', 'Companies Act sections 76, 80', 'Finance Act 2083'],
  last_updated: today,
  last_verified: today,
  updated_fy: `"${fyl(fy)}"`,
  verify: false,
  sources: [
    { label: 'Inland Revenue Department', url: 'https://ird.gov.np/' },
    { label: 'Office of the Company Registrar', url: 'https://ocr.gov.np/' },
    { label: 'Social Security Fund', url: 'https://ssf.gov.np/' },
  ],
  tags: ['due dates', 'calendar', 'deadlines', 'tds', 'vat', 'ssf', 'advance tax', 'return', 'agm', 'ocr', `fy ${fyl(fy)}`],
  related: ['law/lifecycle/04-annual-and-event-compliance', 'reference/quick-reference/01-rates-at-a-glance', 'tax/direct-tax/14-advance-tax'],
}));
cal.push(`
## Key points

- Dates are computed by the app's BS calendar, not typed by hand. The calendar for 2070 to 2086 is checked against Hamro Patro.
- When a due date falls on a public holiday or a Saturday, the law moves it to the next working day. Check IRD and OCR notices for extensions, which are common for the income tax return and OCR filings.
- The Deadlines tracker applies these same rules to each client and shows what is overdue or due within 7 days.

## Monthly deposits and returns

The month of the transaction is on the left; the due date is in the following month.

| Month of the transaction | ${monthly.map((c) => c.short).join(' | ')} |
|---|${monthly.map(() => '---').join('|')}|
${monthlyRows.join('\n')}

TDS and VAT: within 25 days of the month end. SSF: within 15 days. Excise (self removal): by the 25th of the following month. VAT filers approved for four monthly periods file within 25 days of the end of each period.

## Annual and one off dates, FY ${fyl(fy)}

| BS date | AD date | Day | What is due | Law |
|---|---|---|---|---|
${rows.map((r) => `| ${r.due.d} ${MONTHS_EN[r.due.m - 1]} ${r.due.y} | ${formatAd(r.ad)} | ${DOW[r.ad.getDay()]} | ${r.what} | ${r.law} |`).join('\n')}

The income tax return can be extended on application by up to three months, to Poush end. Public companies file the annual return with OCR within 30 days of the AGM.

## Event based deadlines

These run from the date of the event, so they are not on the calendar: change of directors or address, share transfers, capital changes, a change in control under section 57 (separate return within three months), and licence renewals. See the annual and event compliance guide.

## Practical tips

- Put every client into the Deadlines tracker at the start of the year and set each one's starting date, so only real deadlines appear.
- Agree audit completion dates with clients by Bhadra so that the return and the AGM can follow on time.

## Common mistakes

- Treating the 25th as the deadline when it falls on a Saturday and the office is closed the previous day as well; file early.
- Counting Ashadh as 31 days. Ashadh has ${daysInBsMonth(fy + 1, 3)} days in ${fy + 1}, so the year ends on ${daysInBsMonth(fy + 1, 3)} Ashadh ${fy + 1} (${formatAd(bsToAd(fy + 1, 3, daysInBsMonth(fy + 1, 3)))}).
`);
fs.mkdirSync('content/reference/calendar', { recursive: true });
fs.writeFileSync('content/reference/calendar/01-due-date-calendar.md', cal.join(''));
console.log(`Quick Reference for FY ${R.fy} and Due Date Calendar for FY ${fyl(fy)} written (${rows.length} annual dates).`);
