// Country desk: what changes for a client from each country setting up in Nepal. Treaty status follows the
// library's treaty article (eleven comprehensive treaties, verify). Parent reporting frameworks and usual year
// ends are general practice, shown so the branch books can be mapped for the head office; confirm with the
// client. Points that could not be confirmed from an official source carry verify.
import { RATES } from './rates.js';

const NR = RATES.nonResident;

export const COUNTRIES = [
  {
    id: 'india', name: 'India', treaty: true, treatyNote: 'Comprehensive agreement of 2011 in force from 2012, replacing the 1987 treaty.',
    framework: 'Ind AS for listed and larger companies, Indian GAAP (AS) for others', yearEnd: '31 March', currency: 'INR',
    notes: [
      'Indian citizens need no visa for Nepal. Check with the Department of Labour whether a labour permit is still needed for an Indian employee posted to the branch.',
      'Map the Nepal year (mid July end) to the Indian year (31 March): either close the branch books monthly or run a special cut off at Chaitra end for the parent.',
      'Indian parent will need Nepal TDS certificates to claim foreign tax credit in India; issue them every month.',
    ],
    verify: true,
  },
  {
    id: 'china', name: 'China', treaty: true, treatyNote: 'Comprehensive agreement signed 2001.',
    framework: 'China Accounting Standards for Business Enterprises (CAS)', yearEnd: '31 December', currency: 'CNY',
    notes: [
      'Many Chinese clients come as contractors for hydropower, roads and other public works. Watch the permanent establishment period in the treaty for construction sites, and the 5% withholding on contract payments to a non resident.',
      'Documents in Chinese need a certified English or Nepali translation; keep translator details on file.',
      'Head office usually wants calendar year reports in CAS format: keep a mapping of the Nepal chart of accounts to the parent\'s chart from day one.',
    ],
  },
  {
    id: 'usa', name: 'United States', treaty: false,
    framework: 'US GAAP (IFRS for some foreign filers)', yearEnd: 'Usually 31 December', currency: 'USD',
    notes: [
      'No tax treaty, so Nepal domestic withholding applies in full: 15% on service fees, royalty and interest, 5% on dividends.',
      'A US parent may need to report the Nepal branch or subsidiary on its US returns (for example as a foreign branch or controlled foreign corporation); the client\'s US adviser handles that side, but share the Nepal tax paid figures promptly.',
    ],
    verify: true,
  },
  {
    id: 'uk', name: 'United Kingdom', treaty: false,
    framework: 'FRS 102 or UK adopted IFRS', yearEnd: 'Any; many use 31 March or 31 December', currency: 'GBP',
    notes: [
      'No comprehensive tax treaty with Nepal; domestic withholding applies in full.',
      'UK parents often need management accounts monthly in GBP; agree the exchange rate source (NRB rate on the transaction date is the safe default).',
    ],
    verify: true,
  },
  {
    id: 'australia', name: 'Australia', treaty: false,
    framework: 'Australian Accounting Standards (AASB, IFRS based)', yearEnd: '30 June', currency: 'AUD',
    notes: [
      'No tax treaty with Nepal; domestic withholding applies in full.',
      'The Australian year ends on 30 June and Nepal\'s in mid July, close enough to align the branch year end with a short cut off.',
    ],
    verify: true,
  },
  {
    id: 'uae', name: 'United Arab Emirates', treaty: false,
    framework: 'IFRS', yearEnd: 'Usually 31 December', currency: 'AED',
    notes: [
      'No comprehensive tax treaty with Nepal; domestic withholding applies.',
      'Many UAE groups are holding or trading companies owned by nationals of third countries. Check who actually owns and controls the parent for KYC and, for a treaty claim through any other country, beneficial ownership (section 73).',
      'Free zone companies need the free zone authority\'s documents attested in the same way as mainland company documents.',
    ],
    verify: true,
  },
  {
    id: 'saudi', name: 'Saudi Arabia', treaty: false,
    framework: 'IFRS as endorsed in the Kingdom (SOCPA)', yearEnd: 'Usually 31 December', currency: 'SAR',
    notes: [
      'No comprehensive tax treaty with Nepal; domestic withholding applies.',
      'Commercial registration documents are in Arabic: arrange certified English or Nepali translations.',
      'Saudi clients often relate to Nepal through recruitment and manpower businesses. Foreign employment business is a regulated sector with its own licensing; check the negative list and sector rules before advising on entry.',
    ],
    verify: true,
  },
  {
    id: 'japan', name: 'Japan', treaty: false,
    framework: 'Japanese GAAP, or IFRS for some listed groups', yearEnd: 'Usually 31 March', currency: 'JPY',
    notes: [
      'No comprehensive tax treaty with Nepal; domestic withholding applies in full.',
      'Japanese head offices expect detailed monthly reporting, approval trails and a clear audit file. Agree the reporting pack in the engagement letter.',
      'Japan aid and JICA funded projects have their own procurement and tax exemption arrangements; read the project agreement before applying withholding.',
    ],
    verify: true,
  },
  {
    id: 'korea', name: 'South Korea', treaty: true, treatyNote: 'Comprehensive agreement in force.',
    framework: 'K-IFRS for listed companies, Korean GAAP for others', yearEnd: 'Usually 31 December', currency: 'KRW',
    notes: ['Interest paid to a Korean resident is capped at 10% under the treaty.', 'Korean investors are active in hydropower and manufacturing.'],
  },
  {
    id: 'qatar', name: 'Qatar', treaty: true, treatyNote: 'Comprehensive agreement in force.',
    framework: 'IFRS', yearEnd: 'Usually 31 December', currency: 'QAR',
    notes: ['Interest paid to a Qatari resident is capped at 10% under the treaty.'],
  },
  {
    id: 'thailand', name: 'Thailand', treaty: true, treatyNote: 'Comprehensive agreement in force.',
    framework: 'Thai Financial Reporting Standards (IFRS based)', yearEnd: 'Usually 31 December', currency: 'THB',
    notes: ['Interest is capped at 10% under the treaty, with different rules for banks, insurance and investment companies; read Article 11 before applying.'],
    verify: true,
  },
  {
    id: 'srilanka', name: 'Sri Lanka', treaty: true, treatyNote: 'Comprehensive agreement in force.',
    framework: 'SLFRS (IFRS based)', yearEnd: '31 March', currency: 'LKR',
    notes: ['Interest to a Sri Lankan bank carrying on bona fide banking business is capped at 10%.'],
  },
  {
    id: 'pakistan', name: 'Pakistan', treaty: true, treatyNote: 'Comprehensive agreement in force.',
    framework: 'IFRS as notified in Pakistan', yearEnd: '30 June', currency: 'PKR',
    notes: ['Interest to a Pakistani bank carrying on bona fide banking business is capped at 10%.'],
  },
  {
    id: 'bangladesh', name: 'Bangladesh', treaty: true, treatyNote: 'Comprehensive agreement in force.',
    framework: 'IFRS as adopted in Bangladesh', yearEnd: '30 June', currency: 'BDT',
    notes: ['Read the treaty text for interest and royalty limits before applying a reduced rate.'],
    verify: true,
  },
  {
    id: 'mauritius', name: 'Mauritius', treaty: true, treatyNote: 'Comprehensive agreement in force.',
    framework: 'IFRS', yearEnd: 'Usually 30 June or 31 December', currency: 'MUR',
    notes: ['Mauritius is often used as a holding location. Check beneficial ownership and control under section 73(5) before allowing treaty relief: an entity controlled by residents of a non treaty country does not get the benefit.'],
  },
  {
    id: 'austria', name: 'Austria', treaty: true, treatyNote: 'Comprehensive agreement in force.',
    framework: 'IFRS for listed groups, Austrian GAAP (UGB) for others', yearEnd: 'Usually 31 December', currency: 'EUR',
    notes: ['Interest to an Austrian bank carrying on bona fide banking business is capped at 10%.'],
  },
  {
    id: 'norway', name: 'Norway', treaty: true, treatyNote: 'Comprehensive agreement in force.',
    framework: 'IFRS or Norwegian GAAP', yearEnd: '31 December', currency: 'NOK',
    notes: ['Norwegian investment is mainly in hydropower. Interest to a Norwegian bank in bona fide banking business is capped at 10%.'],
  },
  {
    id: 'singapore', name: 'Singapore', treaty: false,
    framework: 'SFRS(I) or SFRS', yearEnd: 'Any', currency: 'SGD',
    notes: ['No comprehensive tax treaty with Nepal. Common as a regional holding company: check ultimate ownership for KYC and FITTA disclosures.'],
    verify: true,
  },
  {
    id: 'germany', name: 'Germany', treaty: false,
    framework: 'HGB, or IFRS for listed groups', yearEnd: 'Usually 31 December', currency: 'EUR',
    notes: ['No comprehensive tax treaty with Nepal. German development agency projects (for example GIZ, KfW) run under government agreements with their own tax terms.'],
    verify: true,
  },
];

export const countryById = Object.fromEntries(COUNTRIES.map((c) => [c.id, c]));

/** Nepal withholding cap on interest paid to a resident of this country. bank: recipient is a bank. */
export function interestCap(countryId, bank = false) {
  if (NR.treatyInterestAll.includes(countryId)) return NR.treatyInterestCap;
  if (bank && NR.treatyInterestBanks.includes(countryId)) return NR.treatyInterestCap;
  return NR.interest;
}

export const ROUTES = [
  { id: 'liaison', title: 'Liaison office', earn: false, approval: 'OCR registration under Companies Act section 154; practice differs on whether Department of Industry approval is needed first', tax: 'No business income. Withholds tax on staff salary and rent; files the yearly statement under section 156(5) certified by an auditor.', best: 'Market research, promoting the parent, coordinating with Nepali buyers or suppliers.' },
  { id: 'branch', title: 'Branch office', earn: true, approval: 'Approval of the concerned body (usually the Department of Industry, or the sector regulator), then OCR registration', tax: 'Taxed as a permanent establishment at the entity rate on Nepal profit, plus 5% on profit repatriated.', best: 'A specific project or contract in Nepal, such as construction, consultancy or a supply and install contract.' },
  { id: 'subsidiary', title: 'Subsidiary company', earn: true, approval: 'FITTA approval or automatic route, then OCR registration, then NRB recording of the inflow', tax: 'Resident company taxed at the entity rate; dividends to the parent bear 5% final withholding.', best: 'A long term business in Nepal with local customers, employees and assets.' },
  { id: 'jv', title: 'Joint venture with a Nepali partner', earn: true, approval: 'As for a subsidiary; the shareholders\' agreement sets control and exit', tax: 'As for a subsidiary.', best: 'Sectors where a local partner brings licences, land or customers, or where foreign holding is capped.' },
];

/** Recommend an entry route from three answers. */
export function suggestRoute({ earn, longTerm, partner }) {
  if (!earn) return 'liaison';
  if (partner) return 'jv';
  return longTerm ? 'subsidiary' : 'branch';
}
