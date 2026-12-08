import test from 'node:test';
import assert from 'node:assert';
import truncate from '../src/truncate.js';

test('returns unchanged when within maxLength', () => {
  const result = truncate('hello', 10);
  assert.strictEqual(result, 'hello');
});

test('truncates and adds ellipsis when exceeding maxLength', () => {
  const result = truncate('abcdefghij', 5);
  // maxLength 5 -> result length should be 5, last char is ellipsis
  assert.strictEqual(result, 'abcd…');
});

test('handles maxLength of 0 returns ellipsis if text non-empty', () => {
  const result = truncate('abc', 0);
  assert.strictEqual(result, '…');
});

test('throws on non-string text', () => {
  assert.throws(() => truncate(123, 5), { name: 'TypeError' });
});

test('throws on negative maxLength', () => {
  assert.throws(() => truncate('abc', -1), { name: 'TypeError' });
});
