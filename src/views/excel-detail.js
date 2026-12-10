// One Excel function (#/excel/f/<NAME>): syntax with each argument explained, a live Excel style example
// where one exists, uses, common errors, tips, the mixed formulas that use it, and neighbours to browse.
import { excelFunctions, VERSION_LABEL } from '../config/excel-functions.js';
import { esc, copyText, toast } from '../lib/dom.js';
import { gridHTML, mountGrid, colourFormula } from '../components/xlgrid.js';
import { pageHead } from './_parts.js';

// Plain meanings for argument names that recur across the function list.
const ARG_HELP = {
  number: 'The value to work on: a number, a cell or a calculation.',
  num_digits: 'Decimal places to keep. 0 for whole numbers, negative to round to tens (-1), hundreds (-2) and so on.',
  logical_test: 'A test that is TRUE or FALSE, such as B2>30 or C2="Paid".',
  value_if_true: 'What to return when the test is TRUE. Text needs quotes.',
  value_if_false: 'What to return when the test is FALSE. Leave out and Excel shows FALSE.',
  value: 'The value or formula to check.',
  value_if_error: 'What to show instead of an error.',
  value_if_na: 'What to show instead of #N/A.',
  lookup_value: 'What you are looking for, usually a cell such as A2.',
  lookup_array: 'The single row or column to search in.',
  return_array: 'The row or column to return from. Same size as the lookup array.',
  if_not_found: 'Text or value to show when nothing matches, instead of #N/A.',
  match_mode: '0 exact (default), -1 exact or next smaller, 1 exact or next larger, 2 wildcard.',
  search_mode: '1 first to last (default), -1 last to first, 2 and -2 binary search on sorted data.',
  table_array: 'The table to search. The value is looked for in its first column.',
  col_index_num: 'Which column of the table to return, counting the first as 1.',
  row_index_num: 'Which row of the table to return, counting the first as 1.',
  range_lookup: 'FALSE for an exact match (almost always). TRUE or left out means approximate match on sorted data.',
  match_type: '0 exact. 1 (default) largest value not above, on data sorted ascending. -1 smallest value not below, sorted descending.',
  array: 'A range or array of values.',
  reference: 'A cell or range.',
  range: 'The cells to test against the criteria.',
  criteria: 'The condition: "Rent", ">100000", ">="&F1, or a cell.',
  sum_range: 'The cells to add.',
  average_range: 'The cells to average.',
  criteria_range1: 'The first range to test.',
  criteria1: 'The condition for the first range.',
  max_range: 'The cells to take the largest from.',
  min_range: 'The cells to take the smallest from.',
  text: 'The text, or a cell that holds it.',
  num_chars: 'How many characters to take.',
  start_num: 'Position of the first character to take, counting from 1.',
  find_text: 'The text to look for.',
  within_text: 'The text to look in.',
  old_text: 'The text to replace.',
  new_text: 'The text to put in its place.',
  instance_num: 'Which occurrence to replace. Leave out to replace all.',
  delimiter: 'The separator, such as ", " or "-".',
  ignore_empty: 'TRUE skips empty cells.',
  format_text: 'A number format in quotes, such as "#,##0" or "d mmm yyyy".',
  serial_number: 'A date, as a real Excel date rather than text.',
  start_date: 'The first date.',
  end_date: 'The last date.',
  months: 'Number of months forward (positive) or back (negative).',
  days: 'Number of working days forward or back.',
  weekend: 'Which days are off: 1 Saturday and Sunday, 11 Sunday only, 17 Saturday only, or a 7 digit string such as "0000010".',
  holidays: 'A range of holiday dates to skip.',
  year: 'The year, in four digits.',
  month: 'The month number, 1 to 12. Larger numbers roll into the next year.',
  day: 'The day of the month.',
  rate: 'Interest rate per period. For monthly payments divide the annual rate by 12.',
  nper: 'Total number of payment periods. For monthly payments multiply the years by 12.',
  pmt: 'The payment each period, negative when it is money paid out.',
  pv: 'Present value: the loan amount or the amount invested today.',
  fv: 'Future value wanted after the last payment. Usually left out (0).',
  type: '0 or left out: payments at the end of each period. 1: at the start.',
  per: 'Which period to work out, from 1 to nper.',
  values: 'The cash flows. Money out negative, money in positive.',
  dates: 'The date of each cash flow.',
  guess: 'A starting estimate. Leave out unless Excel returns #NUM!.',
  cost: 'Cost of the asset.',
  salvage: 'Value at the end of its life.',
  life: 'Useful life in periods.',
  period: 'Which period to work out.',
  k: 'Position from the top (LARGE) or bottom (SMALL): 1 for the first.',
  ref: 'The range in which to rank.',
  order: '0 or left out for largest first, 1 for smallest first.',
  include: 'A TRUE or FALSE test for each row: rows that are TRUE are kept.',
  if_empty: 'What to show when no rows qualify.',
  sort_index: 'Which column to sort by, counting from 1.',
  sort_order: '1 ascending (default), -1 descending.',
  by_col: 'FALSE (default) compares rows, TRUE compares columns.',
  exactly_once: 'TRUE lists only items that appear exactly once.',
  rows: 'Number of rows. Negative counts from the end in TAKE and DROP.',
  columns: 'Number of columns.',
  start: 'The first number.',
  step: 'The amount to add each time.',
  function_num: '9 SUM, 1 AVERAGE, 2 COUNT, 3 COUNTA, 4 MAX, 5 MIN. Add 100 to also ignore rows hidden by hand.',
  divisor: 'The number to divide by.',
  multiple: 'The multiple to round to.',
  significance: 'The multiple to round to.',
  name1: 'A name for a value, used later in the formula.',
  name_value1: 'The value or calculation the name stands for.',
  calculation_or_name2: 'The final calculation, or the next name.',
  expression: 'The value to compare with each option.',
  value1: 'The first option to compare with.',
  result1: 'What to return for the first option.',
  index_num: 'Which option to return, counting from 1.',
  row_fields: 'The column to group by.',
  col_fields: 'The column whose values become headings across.',
  function: 'How to summarise, such as SUM, AVERAGE or COUNT.',
};

const VER_ORDER = ['', '2010', '2013', '2016', '2019', '2021', '2024', '365'];
const splitArgs = (args) => {
  const out = []; let d = 0; let cur = '';
  for (const ch of args) { if (ch === '[') d += 1; if (ch === ']') d -= 1; if (ch === ',' && d === 0) { out.push(cur.trim()); cur = ''; } else cur += ch; }
  if (cur.trim()) out.push(cur.trim());
  return out.filter((a) => a && a !== '...');
};
const helpFor = (name) => ARG_HELP[name] || ARG_HELP[name.replace(/\d+$/, '1')] || ARG_HELP[name.replace(/\d+$/, '')] || '';

const list = (title, items) => (items?.length ? `<section class="section"><div class="section-head"><h2 class="section-title">${title}</h2></div><ul class="xd-ul">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : '');
export const fnLink = (name) => `<a class="chip xd-chip" href="#/excel/f/${encodeURIComponent(name)}"><code>${esc(name)}</code></a>`;

function staticExample(f) {
  const m = /^(=.*?)(?:\s+gives\s+(.+))?$/.exec(f.example || '');
  if (!m) return f.example ? `<p class="small">${esc(f.example)}</p>` : '';
  return `<div class="xg xg-static"><div class="xg-bar"><span class="xg-name">B2</span><span class="xg-fx">fx</span><div class="xg-formula">${colourFormula(m[1])}</div></div>
    ${m[2] ? `<div class="xg-result"><span class="muted xsmall">Result</span> <strong>${esc(m[2])}</strong></div>` : ''}</div>`;
}

export async function render({ params }) {
  const all = excelFunctions();
  const name = params.name.toUpperCase();
  const i = all.findIndex((f) => f.name.toUpperCase() === name);
  if (i < 0) return { title: 'Excel function', html: `${pageHead('Function not found', `No worksheet function is called ${esc(params.name)}.`)}<p><a class="btn" href="#/excel">All functions</a></p>` };
  const f = all[i];
  const [{ EXAMPLES }, { MIXED }] = await Promise.all([import('../config/excel-examples.js'), import('../config/excel-mixed.js')]);
  const ex = EXAMPLES[f.name];
  const args = f.name.startsWith('.') ? [] : splitArgs(f.args);
  const recipes = MIXED.filter((m) => m.fns.includes(f.name));
  const sameCat = all.filter((x) => x.cat === f.cat && x.name !== f.name);
  const near = [...sameCat.filter((x) => EXAMPLES[x.name]), ...sameCat.filter((x) => x.essential && !EXAMPLES[x.name])].slice(0, 10);
  const prev = all[i - 1]; const next = all[i + 1];
  const call = f.name.startsWith('.') ? f.name : `${f.name}(${f.args})`;

  const argTable = args.length ? `<div class="table-wrap"><table class="table xd-args"><thead><tr><th>Argument</th><th>Meaning</th></tr></thead><tbody>${args.map((a) => {
    const opt = a.startsWith('[');
    const nm = a.replace(/[[\]]/g, '').trim();
    return `<tr><td><code>${esc(nm)}</code><br><span class="xsmall ${opt ? 'muted' : 'xd-req'}">${opt ? 'Optional' : 'Required'}</span></td><td>${esc(helpFor(nm)) || '<span class="muted">See the syntax above.</span>'}</td></tr>`;
  }).join('')}</tbody></table></div>` : '';

  const exampleBlock = ex ? `<section class="section"><div class="section-head"><h2 class="section-title">Excel example: ${esc(ex.t)}</h2></div>
      <p class="small">${esc(ex.s)}</p>${gridHTML(ex)}</section>
      ${list('Where to use it', ex.use)}${list('Common errors', ex.err)}${list('Tips', ex.tip)}`
    : `<section class="section"><div class="section-head"><h2 class="section-title">Example</h2></div>${staticExample(f)}</section>`;

  return {
    title: f.name,
    html: `${pageHead(f.name, esc(f.desc), `${esc(f.cat)}`)}
      <p class="xsmall muted xd-meta">${esc(VERSION_LABEL[f.ver] || VERSION_LABEL[''])}${f.essential ? '. Essential: worth knowing first' : ''}${ex ? '. Live example below' : ''}</p>
      <div class="xd-syntax"><code>${colourFormula(`=${call}`.replace(/^=\./, '.'))}</code><button type="button" class="btn btn-sm" data-copy="${esc(`=${call}`)}">Copy</button></div>
      ${argTable}
      ${exampleBlock}
      ${recipes.length ? `<section class="section"><div class="section-head"><h2 class="section-title">Advanced formulas that use ${esc(f.name)}</h2></div><div class="card"><div class="list">${recipes.map((m) => `<a class="list-item" href="#/excel/m/${m.id}"><span class="grow"><span class="t">${esc(m.t)}</span><span class="s"><code>${esc(m.formula)}</code></span></span></a>`).join('')}</div></div></section>` : ''}
      ${near.length ? `<section class="section"><div class="section-head"><h2 class="section-title">Also in ${esc(f.cat)}</h2></div><div class="xd-chips">${near.map((x) => fnLink(x.name)).join('')}</div></section>` : ''}
      <nav class="xd-pn">${prev ? `<a class="btn" href="#/excel/f/${encodeURIComponent(prev.name)}">Previous: ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a class="btn" href="#/excel/f/${encodeURIComponent(next.name)}">Next: ${esc(next.name)}</a>` : ''}</nav>
      <p class="xsmall muted">Syntax: arguments in square brackets are optional. Some regional settings use a semicolon between arguments. ${VER_ORDER.indexOf(f.ver) >= 5 ? 'Files using this function show #NAME? in older Excel.' : ''}</p>`,
    mount(root) {
      const off = ex ? mountGrid(root, ex) : () => {};
      const onCopy = async (e) => { const b = e.target.closest('[data-copy]'); if (b && await copyText(b.dataset.copy)) toast('Formula copied'); };
      root.addEventListener('click', onCopy);
      return () => { off(); root.removeEventListener('click', onCopy); };
    },
  };
}
