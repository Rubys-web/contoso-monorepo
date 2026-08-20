function formatCurrency(value, currency = 'USD') {
  const symbols = { USD: '$', EUR: '€', GBP: '£' };
  const symbol = symbols[currency] || '';
  return symbol + Number(value).toFixed(2);
}

function truncate(text, max) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  return text.length <= max ? text : text.slice(0, max - 1) + '…';
}

module.exports = { formatCurrency, truncate };
