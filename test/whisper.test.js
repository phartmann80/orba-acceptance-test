import test from 'node:test';
import assert from 'node:assert';
import { whisper } from '../src/whisper.js';

test('whisper basic', () => {
  assert.strictEqual(whisper('HeLLo'), 'hello');
});

test('non-string throws', () => {
  assert.throws(() => whisper(123), { name: 'TypeError' });
});
