/**
 * @typedef {Object} Order
 * @property {string} id
 * @property {string} customer
 * @property {number} amount
 * @property {'pending'|'paid'|'shipped'|'cancelled'} status
 * @property {string} createdAt
 */

const ORDER_STATUSES = ['pending', 'paid', 'shipped', 'cancelled'];

module.exports = { ORDER_STATUSES };
