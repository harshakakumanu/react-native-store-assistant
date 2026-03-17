import test from 'node:test';
import assert from 'node:assert/strict';
import { rankTaskPriority } from '../src/lib/task-priority.js';

test('rankTaskPriority marks blocked fulfillment as high', () => {
  const result = rankTaskPriority({
    type: 'fulfillment',
    ageMinutes: 22,
    blocksCustomerFlow: true
  });

  assert.equal(result, 'high');
});

test('rankTaskPriority marks fresh approval as medium', () => {
  const result = rankTaskPriority({
    type: 'approval',
    ageMinutes: 4,
    blocksCustomerFlow: false
  });

  assert.equal(result, 'medium');
});
