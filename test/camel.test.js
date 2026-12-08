import test from 'node:test';
import assert from 'node:assert';
import camelCase from '../src/camel.js';

test('camelCase basic', () => {
  assert.strictEqual(camelCase('hello world'), 'helloWorld');
  assert.strictEqual(camelCase('Hello World'), 'helloWorld');
});

test('handles hyphens and underscores', () => {
  assert.strictEqual(camelCase('foo-bar_baz'), 'fooBarBaz');
});

test('non-string throws', () => {
  assert.throws(() => camelCase(123), { name: 'TypeError' });
});
