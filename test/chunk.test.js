import test from 'node:test';
import assert from 'node:assert';
import chunk from '../src/chunk.js';

test('basic chunking', () => {
  assert.deepStrictEqual(chunk([1,2,3,4,5], 2), [[1,2],[3,4],[5]]);
});

test('size larger than array', () => {
  assert.deepStrictEqual(chunk([1,2,3], 5), [[1,2,3]]);
});

test('size zero throws TypeError', () => {
  assert.throws(() => chunk([1,2,3], 0), { name: 'TypeError' });
});

test('non-array input returns empty', () => {
  assert.deepStrictEqual(chunk('not-array', 2), []);
});
