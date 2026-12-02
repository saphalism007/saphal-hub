// Company registration fee and capital increase fee by authorised capital.
import { frame, wire, field, working, headline, npr, parseAmount } from './_ui.js';
import { RATES } from '../config/rates.js';
import { ocrFee } from './_tax.js';
import { esc } from '../lib/dom.js';

const O = RATES.ocr;

export function render() {
  const inputs = `
    ${field({ id: 'type', label: 'Type of company', value: 'private', options: [['private', 'Private limited'], ['public', 'Public limited']] })}
    ${field({ id: 'cap', label: 'Authorised capital', value: '1,00,00,000' })}
    ${field({ id: 'old', label: 'Existing authorised capital (for an increase)', value: '', hint: 'Leave blank for a new registration. The increase fee is the difference between the two slab fees.' })}
  `;
  return {
    title: 'OCR fees',
    html: frame({
      title: 'Company registration and OCR fees',
      lede: 'Registration fee by authorised capital, and the fee on an increase in authorised capital.',
      inputs,
      sourceNote: `${esc(O.source)}. ${O.verifyAbove ? 'The fee above the top slab is read as added to the top slab fee; confirm with OCR for very large capital.' : ''} Checked ${RATES.checked}.`,
    }),
    mount: (root) => wire(root, compute),
  };
}

function compute(v) {
  const cap = parseAmount(v.cap);
  if (!cap) throw new Error('Enter the authorised capital.');
  const type = v.type;
  const now = ocrFee(cap, type);
  const rows = [
    [`Authorised capital, ${type === 'public' ? 'public' : 'private'} company`, npr(cap)],
    [`Slab fee up to ${npr(now.slab.upto)}`, npr(now.slab.fee)],
  ];
  if (now.extra) rows.push([`Plus ${npr(now.perCrore)} for each of ${now.crores} crore above ${npr(now.slab.upto)}`, npr(now.extra), { indent: true }]);
  rows.push(['Registration fee', npr(now.fee), { strong: true }]);
  const old = parseAmount(v.old);
  let incr = null;
  if (old) {
    if (old >= cap) throw new Error('The existing capital must be lower than the new authorised capital.');
    const before = ocrFee(old, type);
    incr = now.fee - before.fee;
    rows.push('Increase in authorised capital', ['Fee at the new capital', npr(now.fee)], ['Less: fee at the existing capital', npr(-before.fee)], ['Fee for the increase', npr(incr), { strong: true }]);
  }
  return {
    html: headline(incr == null ? [['Registration fee', npr(now.fee), 'main']] : [['Increase fee', npr(incr), 'main'], ['Fee at new capital', npr(now.fee)]]) + working(rows),
    text: incr == null ? `OCR registration fee on ${npr(cap)}: ${npr(now.fee)}.` : `OCR fee for increase to ${npr(cap)}: ${npr(incr)}.`,
  };
}
