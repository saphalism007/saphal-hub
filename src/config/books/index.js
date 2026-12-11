// Everything the Books by industry section needs, gathered in one place (loaded lazily by the view and by search).
import common1 from './common-1.js';
import common2 from './common-2.js';
import ind1 from './ind-1.js';
import ind2 from './ind-2.js';
import ind3 from './ind-3.js';
import ind4 from './ind-4.js';
import { INDUSTRIES, industryById } from './industries.js';
import { STAGES } from '../../lib/books.js';

export const ENTRIES = [...common1, ...common2, ...ind1, ...ind2, ...ind3, ...ind4];
export const ENTRY_BY_ID = Object.fromEntries(ENTRIES.map((e) => [e.id, e]));
export { INDUSTRIES, industryById };

const stageOrder = Object.fromEntries(STAGES.map(([k], i) => [k, i]));

/** Entries for an industry: its own entries plus every common entry it does not skip, in lifecycle order. */
export function entriesFor(indId) {
  const ind = industryById(indId) || industryById('all');
  const skip = new Set(ind.skip || []);
  const own = indId === 'all' ? [] : ENTRIES.filter((e) => e.inds.includes(indId));
  const common = ENTRIES.filter((e) => e.inds.includes('all') && !skip.has(e.id));
  return [...own, ...common].sort((a, b) => stageOrder[a.stage] - stageOrder[b.stage]);
}

export const ownCount = (indId) => ENTRIES.filter((e) => e.inds.includes(indId)).length;
