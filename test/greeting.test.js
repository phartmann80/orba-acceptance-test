import { test } from 'node:test';
import assert from 'node:assert/strict';
import { greet } from '../src/greeting.js';

test('greet returns correct string', () => {
  assert.equal(greet('World'), 'Hello, World!');
});
