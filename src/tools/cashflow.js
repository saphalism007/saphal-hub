// Cash flow statement, indirect method (NAS 7), from profit, non cash items, working capital changes and
// investing and financing flows. Checks the result against the cash movement.
import { frame, wire, field, working, headline, npr, parseAmount } from './_ui.js';

const F = [
  ['Operating'], ['pbt', 'Profit before tax', '50,00,000'], ['dep', 'Depreciation and amortisation', '8,00,000'], ['intexp', 'Interest expense (added back, shown in financing)', '6,00,000'],
  ['gain', 'Gain on sale of assets (enter a loss as negative)', '50,000'],
  ['recO', 'Trade receivables, opening', '40,00,000'], ['recC', 'Trade receivables, closing', '48,00,000'],
  ['invO', 'Inventory, opening', '30,00,000'], ['invC', 'Inventory, closing', '27,00,000'],
  ['payO', 'Trade payables and accruals, opening', '25,00,000'], ['payC', 'Trade payables and accruals, closing', '29,00,000'],
  ['tax', 'Income tax paid', '11,00,000'],
  ['Investing'], ['capex', 'Purchase of property, plant and equipment', '20,00,000'], ['sale', 'Proceeds from sale of assets', '2,00,000'], ['invst', 'Investments bought less sold', '0'],
  ['Financing'], ['loanIn', 'Loans received', '10,00,000'], ['loanOut', 'Loans repaid', '12,00,000'], ['share', 'Shares issued', '0'], ['intpaid', 'Interest paid', '6,00,000'], ['div', 'Dividend paid', '5,00,000'],
  ['Cash'], ['cashO', 'Cash and bank, opening', '10,00,000'], ['cashC', 'Cash and bank, closing (optional check)', ''],
];

export function cashflow(x) {
  const wc = -(x.recC - x.recO) - (x.invC - x.invO) + (x.payC - x.payO);
  const beforeWc = x.pbt + x.dep + x.intexp - x.gain;
  const op = beforeWc + wc - x.tax;
  const inv = -x.capex + x.sale - x.invst;
  const fin = x.loanIn - x.loanOut + x.share - x.intpaid - x.div;
  const net = op + inv + fin;
  return { wc, beforeWc, op, inv, fin, net, closing: x.cashO + net };
}

export function render() {
  const inputs = F.map((f) => (f.length === 1 ? `<div class="small muted" style="margin-top:var(--s-2)">${f[0]} activities</div>` : field({ id: f[0], label: f[1], value: f[2] }))).join('');
  return {
    title: 'Cash flow statement',
    html: frame({ title: 'Cash flow statement, indirect method', lede: 'Build the statement of cash flows from profit, working capital movements and investing and financing flows, and check it against the cash balance.', inputs, sourceNote: 'NAS 7 and NFRS for SMEs section 7. Interest paid is shown under financing here; operating is also allowed if applied consistently.' }),
    mount: (root) => wire(root, (v) => {
      const x = Object.fromEntries(F.filter((f) => f.length > 1).map(([id]) => [id, parseAmount(v[id])]));
      const r = cashflow(x);
      const check = String(v.cashC).trim() ? x.cashC - r.closing : null;
      const rows = [
        'A. Operating activities', ['Profit before tax', npr(x.pbt)], ['Add depreciation and amortisation', npr(x.dep), { indent: true }], ['Add interest expense', npr(x.intexp), { indent: true }], ['Less gain on sale of assets', npr(-x.gain), { indent: true }],
        ['Operating profit before working capital changes', npr(r.beforeWc), { strong: true }],
        ['(Increase) or decrease in receivables', npr(-(x.recC - x.recO)), { indent: true }], ['(Increase) or decrease in inventory', npr(-(x.invC - x.invO)), { indent: true }], ['Increase or (decrease) in payables', npr(x.payC - x.payO), { indent: true }],
        ['Income tax paid', npr(-x.tax), { indent: true }], ['Net cash from operating activities', npr(r.op), { strong: true }],
        'B. Investing activities', ['Purchase of property, plant and equipment', npr(-x.capex), { indent: true }], ['Proceeds from sale of assets', npr(x.sale), { indent: true }], ['Investments, net', npr(-x.invst), { indent: true }], ['Net cash from investing activities', npr(r.inv), { strong: true }],
        'C. Financing activities', ['Loans received', npr(x.loanIn), { indent: true }], ['Loans repaid', npr(-x.loanOut), { indent: true }], ['Shares issued', npr(x.share), { indent: true }], ['Interest paid', npr(-x.intpaid), { indent: true }], ['Dividend paid', npr(-x.div), { indent: true }], ['Net cash from financing activities', npr(r.fin), { strong: true }],
        ['Net increase or (decrease) in cash (A + B + C)', npr(r.net), { strong: true }], ['Cash and bank, opening', npr(x.cashO)], ['Cash and bank, closing', npr(r.closing), { strong: true }],
      ];
      if (check !== null) rows.push(['Difference from the closing cash you entered', npr(check), { strong: true, note: Math.abs(check) < 1 ? 'Agrees.' : 'Look for a missing item: other receivables, advances, provisions, or non cash transactions.' }]);
      return { html: headline([['From operations', npr(r.op), 'main'], ['Net change', npr(r.net)], ['Closing cash', npr(r.closing)]]) + working(rows), text: `Operating ${npr(r.op)}, investing ${npr(r.inv)}, financing ${npr(r.fin)}, net ${npr(r.net)}, closing cash ${npr(r.closing)}.` };
    }),
  };
}
