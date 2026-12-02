// Prints today's date (or a given YYYY-MM-DD) in AD and BS, for CHANGELOG entries.
import { formatBoth } from '../src/lib/nepali-date.js';
const arg = process.argv[2];
const d = arg ? new Date(arg + 'T00:00:00') : new Date();
console.log(formatBoth(d));
