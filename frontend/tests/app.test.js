const test = require('node:test');
const assert = require('node:assert');
const { renderBasket } = require('../src/app');

test('renders an empty basket', () => {
  assert.match(renderBasket([]), /empty/);
});

test('renders items', () => {
  const html = renderBasket([{ name: 'Widget', price: 3 }]);
  assert.match(html, /Widget/);
  assert.match(html, /\$3\.00/);
});
