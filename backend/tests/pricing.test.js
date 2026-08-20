const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal } = require('../src/pricing');

test('adds tax to the subtotal', () => {
  assert.strictEqual(calculateTotal([{ price: 10, quantity: 2 }]), 24);
});

test('handles an empty basket', () => {
  assert.strictEqual(calculateTotal([]), 0);
});

test('rejects a non-array', () => {
  assert.throws(() => calculateTotal(null), TypeError);
});
