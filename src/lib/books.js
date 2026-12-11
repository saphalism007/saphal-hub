// Engine for the Books by industry section. Entries are written in a compact form (see config/books/*), posted with
// the same safe formula engine as the Journal entries tool, and then traced to the statements: every line knows its
// statement, heading and effect; a list of entries becomes ledgers, a trial balance, profit or loss, a balance
// sheet, closing entries and the reopening entry.
import { post } from './journal.js';
import { RATES } from '../config/rates.js';
import { ACCOUNTS, CLASS_INFO, CASH_KEYS, STATEMENT_NAMES } from '../config/books/accounts.js';

export const STAGES = [
  ['opening', 'Opening the books', 'Starting a business, bringing in capital and opening balances.'],
  ['finance', 'Capital, owners and loans', 'Share capital, partners, loans, interest and repayments.'],
  ['purchase', 'Purchases and suppliers', 'Buying goods and services, returns, discounts and paying suppliers.'],
  ['sales', 'Sales, revenue and customers', 'Selling, billing, returns, discounts and collecting from customers.'],
  ['ops', 'Industry operations', 'Entries that belong to the way this industry works.'],
  ['expense', 'Running expenses', 'Rent, utilities, repairs, travel, fees and other overheads.'],
  ['payroll', 'Payroll, SSF and staff', 'Salaries, SSF, salary tax, advances, bonus, gratuity and leave.'],
  ['vat', 'VAT', 'Input and output tax, set off, deposits, credits and special cases.'],
  ['tds', 'TDS and withholding', 'Tax deducted on payments and tax deducted by customers.'],
  ['tax', 'Income tax, advance tax and deferred tax', 'Instalments, provision, set off, refunds and deferred tax.'],
  ['assets', 'Fixed assets and depreciation', 'Buying, building, depreciating, revaluing and selling assets.'],
  ['inventory', 'Inventory and costing', 'Stock, cost of sales, write downs and stock counts.'],
  ['bank', 'Cash, bank and petty cash', 'Deposits, withdrawals, transfers, cheques and reconciliation items.'],
  ['fx', 'Imports, exports and foreign currency', 'LCs, customs, export receipts and exchange differences.'],
  ['invest', 'Investments and dividends', 'Shares, deposits, interest and dividends received.'],
  ['penalty', 'Penalties, fines, interest and late fees', 'Every kind of fine and tax interest, with its tax treatment.'],
  ['donation', 'Donations, CSR, gifts and sponsorship', 'Giving money away, and how far tax allows it.'],
  ['adjust', 'Month end and year end adjustments', 'Accruals, prepayments, provisions, bad debts and reclassifications.'],
  ['errors', 'Rectification of errors and suspense', 'Correcting wrong postings and clearing the suspense account.'],
  ['closing', 'Closing the books', 'Transferring income and expenses, profit, drawings and dividends.'],
  ['reopen', 'Reopening next year', 'Bringing balances forward and reversing accruals.'],
];
export const STAGE_NAME = Object.fromEntries(STAGES.map(([k, n]) => [k, n]));

const VATP = RATES.vat.standard * 100;
const tdsRate = (id) => {
  const r = RATES.tds.items.find((x) => x.id === id);
  if (!r) throw new Error(`Unknown TDS rate ${id}`);
  return [r.rate * 100, r.label];
};

const CG_LABEL = { listedEntity: 'listed shares, resident entity', unlistedEntity: 'unlisted shares, resident entity', listedOver365: 'listed shares, individual, held over 365 days', listedUpto365: 'listed shares, individual, held up to 365 days', unlistedIndividual: 'unlisted shares, individual', others: 'non resident and others' };

/** "a:Amount:100000; V; T:rent; CG:listedEntity (capital gains rate); SSF; p:Rate:10:%" into [id, label, default, suffix]. V is VAT, T:id a TDS rate, SSF the two SSF shares, all from rates.js. */
export function parseVars(src) {
  if (!src) return [];
  return src.split(';').map((s) => s.trim()).filter(Boolean).flatMap((tok) => {
    if (tok === 'SSF') return [['er', 'Employer SSF share of basic', RATES.labour.ssf.employer * 100, '%'], ['ee', 'Employee SSF share of basic', RATES.labour.ssf.employee * 100, '%']];
    if (tok === 'V') return [['v', 'VAT rate', VATP, '%']];
    if (tok.startsWith('CG:')) { const k = tok.slice(3); const r = RATES.capitalGains[k]; if (r == null) throw new Error(`Unknown capital gains rate ${k}`); return [['g', `Capital gains tax rate (${CG_LABEL[k] || k})`, r * 100, '%']]; }
    if (tok.startsWith('T:')) { const [rate, label] = tdsRate(tok.slice(2)); return [['t', `TDS rate: ${label}`, rate, '%']]; }
    const [id, label, def, suf] = tok.split(':');
    return [[id, label, Number(def), suf === '%' ? '%' : suf || 'NPR']];
  });
}

/** "dr bank a | cr capital a" into [[side, key, formula]]. */
export function parseLines(src) {
  return src.split('|').map((s) => s.trim()).filter(Boolean).map((s) => {
    const m = /^(dr|cr)\s+([a-z0-9]+)\s+(.+)$/.exec(s);
    if (!m) throw new Error(`Bad line: ${s}`);
    return [m[1], m[2], m[3]];
  });
}

/** Builds an entry list with a running stage and industry context. */
export function book() {
  const list = [];
  let stage = 'opening';
  let inds = ['all'];
  return {
    list,
    S(s) { stage = s; },
    I(...i) { inds = i; },
    J(id, title, when, vars, lines, o = {}) {
      list.push({ id, title, when, stage: o.stage || stage, inds: o.inds || inds, vars: parseVars(vars), lines: parseLines(lines), x: o.x || '', tax: o.tax || '', tip: o.tip || '', mis: o.mis || '', ref: o.ref || '', cf: o.cf, verify: !!o.verify, also: o.also || [] });
    },
  };
}

/** Posts one entry with values; account names come from the chart. */
export function postEntry(e, values = {}) {
  const shaped = { vars: e.vars, lines: e.lines.map(([s, k, f]) => [s, k, f]) };
  const r = post(shaped, values);
  r.lines = r.lines.map((l) => ({ ...l, key: l.account, account: ACCOUNTS[l.account]?.name || l.account }));
  return r;
}

const up = (side, normal) => side === normal;
/** What a line does: "Asset up", "Expense up", and so on. */
export function effectOf(key, side) {
  const a = ACCOUNTS[key]; const c = CLASS_INFO[a.cls];
  const rise = up(side, c.side);
  const k = c.kind;
  if (a.cls === 'TMP') return side === 'dr' ? 'Closing account debited' : 'Closing account credited';
  if (a.cls === 'SUS') return side === 'dr' ? 'Suspense debited (difference parked)' : 'Suspense credited (difference parked)';
  if (k.startsWith('Contra')) return `${k} ${rise ? 'up' : 'down'}, so the ${k.split(' ')[1]} ${rise ? 'goes down' : 'goes up'}`;
  return `${k} ${rise ? 'up' : 'down'}`;
}

/** The statement trail of one line. */
export function whereOf(key) {
  const a = ACCOUNTS[key]; const c = CLASS_INFO[a.cls];
  return { stmt: c.stmt, statement: STATEMENT_NAMES[c.stmt], part: c.part, head: a.head, note: a.note };
}

/** Cash flow classification of an entry: auto from the counterpart accounts unless set on the entry. */
export function cashFlowOf(e, r) {
  const cashLines = r.lines.filter((l) => CASH_KEYS.has(l.key));
  if (!cashLines.length) return null;
  const others = r.lines.filter((l) => !CASH_KEYS.has(l.key));
  if (!others.length) return { act: 'none', text: 'Movement between cash and bank accounts. Not a cash flow; total cash does not change.' };
  const net = cashLines.reduce((n, l) => n + (l.side === 'dr' ? l.amount : -l.amount), 0);
  let act = e.cf;
  if (!act) {
    const cls = others.map((l) => ACCOUNTS[l.key].cls);
    const keys = others.map((l) => l.key);
    if (keys.some((k) => ['interestexp', 'leaseint', 'divpay', 'divdecl', 'leaseliab'].includes(k))) act = keys.includes('interestexp') || keys.includes('leaseint') ? 'op' : 'fin';
    // NAS 7 allows interest and dividends received in operating or investing; investing is used here for traders.
    else if (cls.some((c) => c === 'NCA' || c === 'NCAc') || keys.some((k) => ['invst', 'fdlong', 'gainasset', 'divinc', 'interestinc'].includes(k))) act = 'inv';
    else if (cls.some((c) => c === 'NCL' || c === 'EQ' || c === 'EQc') || keys.some((k) => ['stloan', 'loancur', 'od', 'dirloan', 'sharecap', 'shareapp', 'memshare'].includes(k))) act = 'fin';
    else act = 'op';
  }
  const label = { op: 'operating activities', inv: 'investing activities', fin: 'financing activities' }[act];
  return { act, net, text: `Cash flow statement, ${label}: ${net >= 0 ? 'inflow' : 'outflow'} of ${Math.abs(net).toLocaleString('en-IN', { maximumFractionDigits: 2 })}.` };
}

// Year walkthrough ---------------------------------------------------------

/** Posts a list of [entry, values] and returns balances (debit positive) and the journal. */
export function runYear(items) {
  const bal = {}; const journal = [];
  for (const [e, values] of items) {
    const r = postEntry(e, values);
    journal.push({ e, r });
    for (const l of r.lines) bal[l.key] = (bal[l.key] || 0) + (l.side === 'dr' ? l.amount : -l.amount);
  }
  for (const k of Object.keys(bal)) { bal[k] = Math.round(bal[k] * 100) / 100; if (Math.abs(bal[k]) < 0.005) delete bal[k]; }
  return { bal, journal };
}

const drFirst = (ls) => [...ls.filter((l) => l.side === 'dr'), ...ls.filter((l) => l.side === 'cr')];
const ORDER = ['NCA', 'NCAc', 'CA', 'CAc', 'EQ', 'EQc', 'FUND', 'NCL', 'CL', 'SUS', 'REV', 'REVc', 'OI', 'COS', 'COSc', 'OPX', 'FIN', 'TAX', 'OCI', 'TMP'];
export function trialBalance(bal) {
  const rows = Object.entries(bal).map(([k, v]) => ({ key: k, name: ACCOUNTS[k].name, cls: ACCOUNTS[k].cls, dr: v > 0 ? v : 0, cr: v < 0 ? -v : 0 }));
  rows.sort((a, b) => ORDER.indexOf(a.cls) - ORDER.indexOf(b.cls) || a.name.localeCompare(b.name));
  const dr = rows.reduce((n, r) => n + r.dr, 0); const cr = rows.reduce((n, r) => n + r.cr, 0);
  return { rows, dr: Math.round(dr * 100) / 100, cr: Math.round(cr * 100) / 100 };
}

/** Profit or loss and balance sheet from balances. Credit balances are positive for income, liabilities, equity. */
export function statements(bal) {
  const g = (cls) => Object.entries(bal).filter(([k]) => cls.includes(ACCOUNTS[k].cls)).map(([k, v]) => ({ key: k, name: ACCOUNTS[k].name, head: ACCOUNTS[k].head, v }));
  const sum = (rows, sign) => Math.round(rows.reduce((n, r) => n + sign * r.v, 0) * 100) / 100;
  const rev = g(['REV', 'REVc']); const oi = g(['OI']); const cos = g(['COS', 'COSc']); const opx = g(['OPX']); const fin = g(['FIN']); const tax = g(['TAX']); const oci = g(['OCI']);
  const revenue = sum(rev, -1); const otherInc = sum(oi, -1); const costSales = sum(cos, 1); const opex = sum(opx, 1); const finance = sum(fin, 1); const taxx = sum(tax, 1);
  const gross = Math.round((revenue - costSales) * 100) / 100;
  const pbt = Math.round((gross + otherInc - opex - finance) * 100) / 100;
  const profit = Math.round((pbt - taxx) * 100) / 100;
  const ociTotal = sum(oci, -1);
  const nca = g(['NCA', 'NCAc']); const ca = g(['CA', 'CAc', 'SUS']); const eq = g(['EQ', 'EQc']); const fund = g(['FUND']); const ncl = g(['NCL']); const cl = g(['CL']);
  // A debit on the profit and loss summary during the year is an appropriation (partners' salary or interest).
  const approp = g(['TMP']);
  const appropT = sum(approp, 1);
  const assets = sum(nca, 1) + sum(ca, 1);
  const equity = sum(eq, -1) + sum(fund, -1) + profit + ociTotal - appropT;
  const liab = sum(ncl, -1) + sum(cl, -1);
  return {
    pl: { rev, oi, cos, opx, fin, tax, oci, revenue, otherInc, costSales, opex, finance, tax: taxx, gross, pbt, profit, ociTotal },
    bs: { nca, ca, eq, fund, ncl, cl, approp, appropT, ncaT: sum(nca, 1), caT: sum(ca, 1), eqT: sum(eq, -1) + sum(fund, -1), nclT: sum(ncl, -1), clT: sum(cl, -1), assets: Math.round(assets * 100) / 100, equity: Math.round(equity * 100) / 100, liab: Math.round(liab * 100) / 100, profit, ociTotal },
    balanced: Math.abs(assets - equity - liab) < 0.02,
  };
}

/** Closing entries for the business form. Returns entries as {title, lines:[{side,key,account,amount}]} and the post closing balances. */
export function closingEntries(bal, form = 'company') {
  const out = []; const b = { ...bal };
  const move = (title, lines) => {
    const ls = lines.filter((l) => Math.abs(l.amount) >= 0.005).map((l) => ({ ...l, amount: Math.round(l.amount * 100) / 100, account: ACCOUNTS[l.key].name }));
    if (!ls.length) return;
    out.push({ title, lines: ls });
    for (const l of ls) { b[l.key] = Math.round(((b[l.key] || 0) + (l.side === 'dr' ? l.amount : -l.amount)) * 100) / 100; if (Math.abs(b[l.key]) < 0.005) delete b[l.key]; }
  };
  const of = (classes) => Object.entries(b).filter(([k]) => classes.includes(ACCOUNTS[k].cls));
  // 1. Income accounts (credit balances) to the profit and loss summary; contra income too.
  const inc = of(['REV', 'REVc', 'OI']);
  if (inc.length) {
    const lines = inc.map(([k, v]) => ({ side: v < 0 ? 'dr' : 'cr', key: k, amount: Math.abs(v) }));
    const net = -inc.reduce((n, [, v]) => n + v, 0);
    lines.push({ side: net >= 0 ? 'cr' : 'dr', key: 'pl', amount: Math.abs(net) });
    move('Close income to the profit and loss summary', drFirst(lines));
  }
  // 2. Expense accounts to the summary.
  const exp = of(['COS', 'COSc', 'OPX', 'FIN', 'TAX']);
  if (exp.length) {
    const net = exp.reduce((n, [, v]) => n + v, 0);
    const lines = [{ side: net >= 0 ? 'dr' : 'cr', key: 'pl', amount: Math.abs(net) }, ...exp.map(([k, v]) => ({ side: v > 0 ? 'cr' : 'dr', key: k, amount: Math.abs(v) }))];
    move('Close expenses to the profit and loss summary', drFirst(lines));
  }
  // 3. Profit or loss to equity.
  const target = { company: 'retained', proprietor: 'capital', partnership: 'capital', ngo: 'genfund', coop: 'retained' }[form] || 'retained';
  const p = -(b.pl || 0);
  if (Math.abs(p) >= 0.005) move(p >= 0 ? `Transfer the profit to ${ACCOUNTS[target].name.toLowerCase()}` : `Transfer the loss to ${ACCOUNTS[target].name.toLowerCase()}`, p >= 0 ? [{ side: 'dr', key: 'pl', amount: p }, { side: 'cr', key: target, amount: p }] : [{ side: 'dr', key: target, amount: -p }, { side: 'cr', key: 'pl', amount: -p }]);
  // 4. OCI to reserve.
  for (const [k, v] of of(['OCI'])) {
    const l1 = { side: v < 0 ? 'dr' : 'cr', key: k, amount: Math.abs(v) }; const l2 = { side: v < 0 ? 'cr' : 'dr', key: k === 'ocifv' ? 'fvres' : 'revres', amount: Math.abs(v) };
    move('Close other comprehensive income to the revaluation reserve', l1.side === 'dr' ? [l1, l2] : [l2, l1]);
  }
  // 5. Drawings and dividends.
  if (b.drawings) move('Close drawings to capital', [{ side: 'dr', key: 'capital', amount: b.drawings }, { side: 'cr', key: 'drawings', amount: b.drawings }]);
  if (b.divdecl) move('Close dividend declared to retained earnings', [{ side: 'dr', key: 'retained', amount: b.divdecl }, { side: 'cr', key: 'divdecl', amount: b.divdecl }]);
  return { entries: out, after: b };
}

/** One readable line for copying. */
export const lineText = (l, fmt) => `${l.side === 'dr' ? 'Dr' : '   Cr'} ${l.account}  ${fmt(l.amount)}`;

// Automatic steps for a year walkthrough ------------------------------------
// Worked out amounts are rounded to whole rupees, as bonus, tax and depreciation are booked in practice.
// Steps are [entryId, values] or automatic steps that read the running balances:
// ['@vat'] VAT set off; ['@settle', key] pay or collect a balance through the bank; ['@depn', rate] depreciation on
// depreciable assets; ['@stock', closingValue] periodic closing stock; ['@tax', rate] tax on profit before tax;
// ['@taxset'] set advance tax against tax payable; ['@bonus', rate] staff bonus on profit before bonus.
const SETTLE_TITLE = {
  vatpay: 'VAT paid to IRD', tdspay: 'TDS deposited with IRD', ssfpay: 'SSF deposited', salpay: 'Net salaries paid', creditors: 'Suppliers paid',
  debtors: 'Customers pay their balances', taxpay: 'Balance income tax paid', royaltypay: 'Royalty paid', svcpay: 'Service charge distributed', bonuspay: 'Bonus paid', accrued: 'Accrued expenses paid', interestpay: 'Interest paid',
};
const DEPRECIABLE = ['building', 'plant', 'furniture', 'computer', 'vehicle', 'equipment', 'medequip', 'powerplant', 'leasehold', 'rou'];
const synth = (id, title, stage, lines, x) => ({ id, title, when: 'Worked out from the balances so far.', stage, inds: ['all'], vars: [], lines: lines.map(([s, k, n]) => [s, k, String(Math.round(n))]), x, tax: '', tip: '', mis: '', ref: '', auto: true, also: [] });

export function buildYear(steps, byId) {
  const items = [];
  const bal = () => runYear(items).bal;
  for (const step of steps) {
    const [head, arg] = step;
    if (!head.startsWith('@')) { const e = byId[head]; if (!e) throw new Error(`No entry ${head}`); items.push([e, arg || {}]); continue; }
    const b = bal();
    if (head === '@vat') {
      const o = Math.round(-(b.vatout || 0)); const i = Math.round(b.vatin || 0); const net = o - i;
      if (!o && !i) continue;
      const lines = [['dr', 'vatout', o], ['cr', 'vatin', i]];
      if (net >= 0) lines.push(['cr', 'vatpay', net]); else lines.push(['dr', 'vatcf', -net]);
      items.push([synth('auto-vat', 'VAT set off for the year', 'vat', lines.filter((l) => l[2] > 0), 'Output VAT less input VAT. In practice this is done every month.'), {}]);
    } else if (head === '@settle') {
      const v = Math.round(b[arg] || 0); if (!v) continue;
      const lines = v < 0 ? [['dr', arg, -v], ['cr', 'bank', -v]] : [['dr', 'bank', v], ['cr', arg, v]];
      items.push([synth(`auto-${arg}`, SETTLE_TITLE[arg] || `Settle ${ACCOUNTS[arg].name}`, 'bank', lines, 'The balance owed is paid (or collected) through the bank.'), {}]);
    } else if (head === '@depn') {
      const base = DEPRECIABLE.reduce((n, k) => n + (b[k] || 0), 0); const d = base * arg / 100;
      if (d <= 0) continue;
      items.push([synth('auto-depn', `Depreciation for the year at ${arg}% of cost`, 'assets', [['dr', 'depn', d], ['cr', 'accdep', d]], 'A simple straight line charge on depreciable assets, for the walkthrough. Real accounts use each asset\'s own life.'), {}]);
    } else if (head === '@stock') {
      const cur = b.stock || 0; const diff = Math.round(arg - cur); if (!diff) continue;
      items.push([synth('auto-stock', 'Closing stock from the year end count', 'inventory', diff > 0 ? [['dr', 'stock', diff], ['cr', 'changeinv', diff]] : [['dr', 'changeinv', -diff], ['cr', 'stock', -diff]], `Closing stock counted at ${arg.toLocaleString('en-IN')}. The change from opening stock adjusts cost of sales.`), {}]);
    } else if (head === '@bonus') {
      const pbt = statements(b).pl.pbt; const x = pbt > 0 ? pbt * arg / (100 + arg) : 0; if (x <= 0) continue;
      items.push([synth('auto-bonus', `Staff bonus at ${arg}% of net profit`, 'payroll', [['dr', 'bonusexp', x], ['cr', 'bonuspay', x]], 'Bonus Act 2030: 10% of net profit after the bonus itself, so the bonus is profit before bonus x 10/110.'), {}]);
    } else if (head === '@tax') {
      const pbt = statements(b).pl.pbt; const t = pbt > 0 ? pbt * arg / 100 : 0; if (t <= 0) continue;
      items.push([synth('auto-tax', `Income tax at ${arg}% of profit`, 'tax', [['dr', 'taxexp', t], ['cr', 'taxpay', t]], 'For the walkthrough, tax is taken on accounting profit. A real computation adds back disallowed items and uses tax depreciation.'), {}]);
    } else if (head === '@taxset') {
      const adv = b.advtax || 0; const pay = -(b.taxpay || 0); const s = Math.round(Math.min(adv, pay)); if (s <= 0) continue;
      items.push([synth('auto-taxset', 'Advance tax and TDS set off against tax payable', 'tax', [['dr', 'taxpay', s], ['cr', 'advtax', s]], 'Credits are used against the year\'s tax liability.'), {}]);
    }
  }
  return items;
}
