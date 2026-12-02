// Penalty and interest calculator over the master table in config/penalties.js.
import { frame, wire, field, working, headline, npr, parseAmount } from './_ui.js';
import { PENALTIES, penaltyById } from '../config/penalties.js';
import { penaltyAmount, monthsLate, daysLate } from './_tax.js';
import { esc } from '../lib/dom.js';
import { formatBoth } from '../lib/nepali-date.js';

const needsDates = (p) => ['annual', 'perDayOrMin', 'perDay', 'itLateReturn', 'ocrLate'].includes(p.calc.type);
const needsAmount = (p) => p.calc.type !== 'fixed';
const iso = (d) => d.toISOString().slice(0, 10);

export function render() {
  const q = new URLSearchParams((location.hash.split('?')[1]) || '');
  const start = penaltyById(q.get('id')) ? q.get('id') : 'vat-29-late-return';
  const acts = [...new Set(PENALTIES.map((p) => p.act))];
  const options = acts.map((a) => `<optgroup label="${esc(a)}">${PENALTIES.filter((p) => p.act === a).map((p) => `<option value="${p.id}"${p.id === start ? ' selected' : ''}>${esc(`${p.section}: ${p.title}`)}</option>`).join('')}</optgroup>`).join('');
  const today = new Date();
  const due = new Date(today.getFullYear(), today.getMonth() - 1, 10);
  const inputs = `
    <div class="field"><label for="pid">Provision</label><select class="input" id="pid">${options}</select></div>
    <p class="small muted" id="basis"></p>
    <div id="amountWrap">${field({ id: 'amount', label: 'Amount', value: '3,00,000' })}</div>
    <div class="row2" id="dateWrap">
      ${field({ id: 'due', label: 'Due date (AD)', type: 'date', value: iso(due) })}
      ${field({ id: 'actual', label: 'Date filed or paid (AD)', type: 'date', value: iso(today) })}
    </div>
  `;
  return {
    title: 'Penalty and interest',
    html: frame({
      title: 'Penalty and interest',
      lede: 'Pick a provision from the master table, enter the amount and the dates. A part of a month counts as a full month where the law says so.',
      inputs,
      sourceNote: 'Figures from the Penalty Master Table. Entries marked Verify are not yet confirmed against the official text. Check the Finance Act 2083 amnesty schemes before computing arrears.',
    }),
    mount(root) {
      const sync = () => {
        const p = penaltyById(root.querySelector('#pid').value);
        root.querySelector('#basis').textContent = `${p.basis}${p.verify ? ' (Verify)' : ''}`;
        root.querySelector('#amountWrap').hidden = !needsAmount(p);
        root.querySelector('#dateWrap').hidden = !needsDates(p);
        const lab = root.querySelector('label[for="amount"]');
        if (lab) lab.textContent = p.amountLabel || 'Amount';
      };
      root.querySelector('#pid').addEventListener('change', sync);
      sync();
      return wire(root, (v) => compute(v));
    },
  };
}

function compute(v) {
  const p = penaltyById(v.pid);
  const amount = parseAmount(v.amount);
  let months = 0, days = 0, dueD, actD;
  if (needsDates(p)) {
    dueD = new Date(v.due); actD = new Date(v.actual);
    if (isNaN(dueD) || isNaN(actD)) throw new Error('Enter both dates.');
    months = monthsLate(dueD, actD); days = daysLate(dueD, actD);
  }
  if (needsAmount(p) && !amount) throw new Error(`Enter the ${(p.amountLabel || 'amount').toLowerCase()}.`);
  const r = penaltyAmount(p, { amount, months, days });
  const rows = [
    `${p.act}, section ${p.section}`,
    ['Provision', esc(p.title)],
    ['Basis', esc(p.basis)],
  ];
  if (needsAmount(p)) rows.push([p.amountLabel || 'Amount', npr(amount)]);
  if (needsDates(p)) rows.push(['Due date', esc(formatBoth(dueD))], ['Filed or paid', esc(formatBoth(actD))], ['Delay', `${days} days, ${months} month${months === 1 ? '' : 's'} (part month counted)`]);
  rows.push([p.calc.type === 'fixed' ? 'Fine per instance' : 'Amount payable', npr(r.amount), { strong: true }]);
  return {
    html: headline([['Penalty or interest', npr(r.amount), 'main']]) + working(rows),
    text: `${p.act} s${p.section}, ${p.title}: ${npr(r.amount)}.`,
  };
}
