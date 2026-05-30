import assert from 'node:assert/strict';
import test from 'node:test';
import { interpretSign } from '../src/utils/interpretSign.ts';

test('detects day ranges written with "to"', () => {
  const result = interpretSign('No parking Mon to Fri 8 AM - 6 PM');

  assert.ok(result.detectedRules.includes('Day rule: Monday to Friday'));
  assert.ok(result.timeRestrictions.includes('Applies on: Monday to Friday.'));
});
