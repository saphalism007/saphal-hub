// Turns an article's `act` field into canonical Act names for the Acts and laws index.
const LAW = /\b(Act|Rules|Code|Directives?|Regulations?|By ?laws?|Ordinance|Guidelines?|Constitution)\b/i;

// Different spellings of the same law used across articles.
const ALIAS = {
  'Value Added Tax Act 2052': 'VAT Act 2052',
  'Social Security Act 2074': 'Contribution Based Social Security Act 2074',
  'ICAN Code of Ethics 2023': 'ICAN Code of Ethics',
  'ICAN Code of Ethics confidentiality': 'ICAN Code of Ethics',
  'ICAN Handbook of Code of Ethics for Professional Accountants 2023': 'ICAN Code of Ethics',
  'NCA Act 2053': 'Nepal Chartered Accountants Act 2053',
  'NCA Rules 2061': 'Nepal Chartered Accountants Rules 2061',
  'Excise Act 2058': 'Excise Duty Act 2058',
  'Associations Registration Act 2034': 'Association Registration Act 2034',
  'Foreign Exchange (Regulation) Act': 'Foreign Exchange (Regulation) Act 2019',
  'Merger and Acquisition Bylaw of NRB': 'NRB Merger and Acquisition Bylaw',
  'Directives of the Department of Cooperatives': 'Cooperative Department Integrated Directive 2082',
};
const NRB_UD = /^NRB (Unified Directives?|directives|foreign exchange directives)/i;
const DROP = new Set(['regulator directives', 'annual Finance Act', 'UK and Australian rules (summary)', 'US federal and state rules (summary)', 'Cooperative Rules']);

export function actsOf(actField) {
  const out = String(actField || '').split(/;/).map((x) => x.trim()).filter((x) => LAW.test(x)).map((x) => {
    const m = x.match(/^(.*?\b(?:19|20)\d{2}\b(?: \(\d{4}\))?)/);
    let n = (m ? m[1] : x).replace(/^The /, '').trim();
    n = ALIAS[n] || n;
    if (NRB_UD.test(n)) n = 'NRB Unified Directives';
    return n;
  }).filter((n) => !DROP.has(n));
  return [...new Set(out)];
}
