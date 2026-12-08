import { test } from 'node:test';
import assert from 'node:assert';
import { zip } from '../src/zip.js';

test('zip pairs arrays of equal length', () => {
  const a = [1, 2, 3];
  const b = ['a', 'b', 'c'];
  const expected = [[1, 'a'], [2, 'b'], [3, 'c']];
  assert.deepStrictEqual(zip(a, b), expected);
});

test('zip truncates to shorter array (a shorter)', () => {
  const a = [1];
  const b = ['x', 'y'];
  const expected = [[1, 'x']];
  assert.deepStrictEqual(zip(a, b), expected);
});

test('zip truncates to shorter array (b shorter)', () => {
  const a = [1, 2, 3];
  const b = ['x'];
  const expected = [[1, 'x']];
  assert.deepStrictEqual(zip(a, b), expected);
});
