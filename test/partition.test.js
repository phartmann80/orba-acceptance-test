import test from 'node:test';
import assert from 'node:assert';
import partition from '../src/partition.js';

test('partition splits array into passing and failing groups', () => {
  const isEven = (n) => n % 2 === 0;
  const [evens, odds] = partition([1, 2, 3, 4, 5, 6], isEven);
  assert.deepStrictEqual(evens, [2, 4, 6]);
  assert.deepStrictEqual(odds, [1, 3, 5]);
});

test('partition with all passing', () => {
  const alwaysTrue = () => true;
  const [all, none] = partition([1, 2, 3], alwaysTrue);
  assert.deepStrictEqual(all, [1, 2, 3]);
  assert.deepStrictEqual(none, []);
});

test('partition with empty array', () => {
  const any = () => true;
  const [first, second] = partition([], any);
  assert.deepStrictEqual(first, []);
  assert.deepStrictEqual(second, []);
});
