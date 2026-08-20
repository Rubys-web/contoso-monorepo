const TAX_RATE = 0.2;

function calculateTotal(items) {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array');
  }
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return Math.round(subtotal * (1 + TAX_RATE) * 100) / 100;
}

module.exports = { calculateTotal, TAX_RATE };
