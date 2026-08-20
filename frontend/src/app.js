const { formatCurrency, truncate } = require('./format');

function renderBasket(items) {
  if (!items.length) {
    return '<p class="empty">Your basket is empty</p>';
  }
  const rows = items
    .map((i) => '<li>' + truncate(i.name, 20) + ' - ' + formatCurrency(i.price) + '</li>')
    .join('');
  return '<ul class="basket">' + rows + '</ul>';
}

module.exports = { renderBasket };
