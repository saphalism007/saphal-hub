// Standards encyclopedia: the Conceptual Framework, NFRS and NAS in one ordered list.
import { NFRS_STANDARDS } from './standards-nfrs.js';
import { NAS_STANDARDS } from './standards-nas.js';

export const STANDARDS = [...NFRS_STANDARDS, ...NAS_STANDARDS];
export const STANDARD_GROUPS = ['Framework', 'NFRS', 'NAS'];
