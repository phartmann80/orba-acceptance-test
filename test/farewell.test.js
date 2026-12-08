import { test, describe, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { farewell } from '../src/farewell.js';

describe('farewell', () => {
  test('should return goodbye message', () => {
    assert.equal(farewell('Alice'), 'Goodbye, Alice!');
  });
});
