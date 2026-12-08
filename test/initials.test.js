import { test } from 'node:test';
import assert from 'node:assert';
import { initials } from '../src/initials.js';

test('initials of Ada Lovelace', () => {
  assert.strictEqual(initials('Ada Lovelace'), 'A.L.');
});

test('initials of multiple names', () => {
  assert.strictEqual(initials('John Ronald Reuel Tolkien'), 'J.R.R.T.');
});
