const test = require('node:test');
const assert = require('node:assert');
const { formatCurrency, truncate } = require('../src/format');

test('formats USD', () => {
  assert.strictEqual(formatCurrency(9.5), '$9.50');
});

test('truncates long text', () => {
  assert.strictEqual(truncate('abcdefghij', 5), 'abcd…');
});

test('leaves short text alone', () => {
  assert.strictEqual(truncate('abc', 5), 'abc');
});
