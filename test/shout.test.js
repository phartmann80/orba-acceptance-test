import test from 'node:test';
import assert from 'node:assert';
import { shout } from '../src/shout.js';

test('shout basic', () => {
  assert.strictEqual(shout('hello'), 'HELLO!');
});

test('non-string throws', () => {
  assert.throws(() => shout(123), { name: 'TypeError' });
});
