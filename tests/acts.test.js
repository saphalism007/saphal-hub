import { test } from 'node:test';
import assert from 'node:assert/strict';
import { actsOf } from '../src/lib/acts.js';

test('act field splits into canonical Act names keyed to the year', () => {
  assert.deepEqual(actsOf('Income Tax Act 2058 section 26 and section 89; VAT Act 2052; NFRS 15'), ['Income Tax Act 2058', 'VAT Act 2052']);
  assert.deepEqual(actsOf('Companies Act 2063 (as amended)'), ['Companies Act 2063']);
  assert.deepEqual(actsOf('Value Added Tax Act 2052; NRB Unified Directives (credit appraisal)'), ['VAT Act 2052', 'NRB Unified Directives']);
  assert.deepEqual(actsOf('Practice guide; regulator directives'), []);
});
