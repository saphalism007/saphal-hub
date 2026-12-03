// Compliance finder: from a few facts about a client, the statutory duties that apply, each with when it falls
// due, why it applies and the library article that explains it. Rules follow the articles in this library;
// items the library itself marks for verification carry verify: true.
import { RATES } from '../config/rates.js';

/**
 * a: { type, vat ('yes'|'no'), turnover, supply ('goods'|'services'|'both'), staff (number), ssf ('yes'|'no'),
 *      tdsPay (bool), excise (bool), imports (bool), exports (bool), foreign (bool), rent (bool), listed (bool) }
 * Returns { ticks: [compliance ids for the Deadlines tracker], items: [{ title, when, why, article, verify, tick }] }
 */
export function assess(a) {
  const items = [];
  const add = (x) => items.push(x);
  const company = a.type === 'private' || a.type === 'public';
  const reg = RATES.vat.registration;
  const vatLimit = a.supply === 'services' || a.supply === 'both' ? reg.services : reg.goods;

  add({ title: 'PAN and annual income tax return', when: 'Ashwin end each year, for the previous FY (extension to Poush end on application)', why: 'Every person with taxable income or a business PAN files a return.', article: 'tax/direct-tax/15-returns-and-assessment', tick: 'itr' });
  if (a.type !== 'individual' || (+a.turnover || 0) > 0) {
    add({ title: 'Advance tax instalments', when: '40% by Poush end, 70% by Chaitra end, 100% by Ashadh end', why: 'Business or investment income that is not fully covered by final TDS.', article: 'tax/direct-tax/14-advance-tax', tick: 'advance' });
  }

  if (a.vat === 'yes') {
    add({ title: 'VAT return and payment', when: 'By the 25th of the following month (monthly period)', why: 'The client is registered for VAT.', article: 'tax/indirect-tax/03-credit-returns-refunds', tick: 'vat' });
    add({ title: 'VAT invoices, sales and purchase books, e-billing where required', when: 'Every sale', why: 'Registered persons issue tax invoices and keep the prescribed books.', article: 'tax/indirect-tax/02-invoice-ebilling-cbms' });
  } else if ((+a.turnover || 0) > vatLimit) {
    add({ title: 'Register for VAT now', when: 'Within the period the VAT Act allows after crossing the threshold', why: `Turnover in the last 12 months exceeds the VAT threshold of NPR ${vatLimit.toLocaleString('en-IN')} for ${a.supply === 'goods' ? 'goods' : 'services or mixed supplies'}.`, article: 'tax/indirect-tax/01-vat-scheme-and-registration', verify: !!reg.verify });
  }

  if ((+a.staff || 0) > 0 || a.tdsPay || a.rent) {
    add({ title: 'TDS deposit and e-TDS return', when: 'Within 25 days of the end of each month', why: [(+a.staff || 0) > 0 && 'salary to staff', a.tdsPay && 'payments for services, interest, commission or contracts', a.rent && 'rent paid'].filter(Boolean).join(', ').replace(/^./, (c) => c.toUpperCase()) + ' attract TDS.', article: 'tax/direct-tax/13-tds', tick: 'tds' });
  }
  if ((+a.staff || 0) > 0) {
    add({ title: 'SSF enrolment and monthly contribution', when: 'Deposit within 15 days of the end of each month', why: a.ssf === 'yes' ? 'The employer is enrolled with the Social Security Fund.' : 'Every employer must enrol staff in the SSF; check whether the client has done so.', article: 'law/corporate-laws/04-social-security-and-bonus', tick: 'ssf', verify: a.ssf !== 'yes' });
    add({ title: 'Employer duties: contracts, minimum wage, leave, gratuity, bonus, labour audit', when: 'Ongoing; labour audit report each year', why: 'The client employs staff.', article: 'entities/by-entity/08-every-employer', verify: true });
  }
  if (a.excise) add({ title: 'Excise return and duty', when: 'By the 25th of the following month', why: 'The client holds an excise licence.', article: 'tax/indirect-tax/05-excise-duty', tick: 'excise' });
  if (a.imports || a.exports) add({ title: 'Customs, EXIM code and foreign exchange rules', when: 'Each shipment; export proceeds within the NRB period', why: [a.imports && 'imports', a.exports && 'exports'].filter(Boolean).join(' and ').replace(/^./, (c) => c.toUpperCase()) + ' need an EXIM code, customs declarations and banking channel compliance.', article: 'tax/import-export/02-import-export-compliance', verify: true });
  if (a.foreign) add({ title: 'Foreign investment approvals and reporting', when: 'Before inflow, on each inflow and on repatriation', why: 'Foreign shareholding brings FITTA approvals and NRB recording.', article: 'law/corporate-laws/06-fitta-and-foreign-exchange' });

  if (company) {
    add({ title: 'Statutory audit by a registered auditor', when: 'Before the AGM and the income tax return', why: 'Every company must have its accounts audited.', article: 'audit/engagement/01-who-needs-an-audit', tick: 'audit' });
    add({ title: 'AGM', when: 'Within six months of the year end (Poush end)', why: 'Companies Act 2063, section 76.', article: 'law/lifecycle/04-annual-and-event-compliance', tick: 'agm' });
    add({ title: 'OCR annual return with audited accounts', when: 'Within six months of the year end (Poush end)', why: 'Companies Act 2063, section 80.', article: 'law/lifecycle/04-annual-and-event-compliance', tick: 'ocr' });
    if (a.type === 'public' || a.listed) add({ title: 'Public company and SEBON duties', when: 'Quarterly reports, AGM return within 30 days of the AGM, continuous disclosure if listed', why: a.listed ? 'Listed on NEPSE.' : 'A public company has extra filings.', article: 'entities/by-entity/05-public-company-unlisted-and-listed' });
  }
  if (a.type === 'firm') add({ title: 'Audit of books where the income tax rules require it', when: 'Before the income tax return', why: 'A proprietorship or partnership needs an audit above the turnover or income limits, or when a lender or the IRD asks.', article: 'audit/engagement/01-who-needs-an-audit', verify: true });
  if (a.type === 'ngo') {
    add({ title: 'Audit, renewal with the District Administration Office and SWC reporting', when: 'Each year before renewal', why: 'NGOs renew their registration with audited accounts.', article: 'entities/by-entity/06-ngo-npo', tick: 'audit' });
  }
  if (a.type === 'coop') {
    add({ title: 'Cooperative audit, AGM and Department of Cooperatives returns', when: 'Each year, as the Cooperatives Act and the registrar set', why: 'Cooperatives are audited and report to the registrar.', article: 'coop/coop-hub/01-compliance-calendar', tick: 'audit' });
  }
  add({ title: 'Local registration renewal (ward, municipality business tax)', when: 'Each fiscal year, usually in the first months', why: 'Most businesses renew their local registration and pay the local business tax.', article: 'tax/indirect-tax/07-hst-and-local-taxes', verify: true });

  const ticks = [...new Set(items.map((x) => x.tick).filter(Boolean))];
  return { ticks, items };
}
