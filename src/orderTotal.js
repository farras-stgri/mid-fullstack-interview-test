/**
 * Live Coding Task:
 * Refactor this messy function.
 *
 * Current problem:
 * - It assumes items is always an array.
 * - It does not handle null or invalid items.
 * - It does not validate qty and price.
 * - It does not support discount.
 * - It may crash for bad input.
 *
 * Requirements:
 * - Calculate total from valid items only.
 * - Ignore item if qty <= 0.
 * - Ignore invalid item data.
 * - Apply discount percentage if valid.
 * - Return 0 for invalid or empty input.
 * - Ignore invalid discount.
 */
function calculateOrderTotal(items, discountPercentage = 0) {
  let total = 0;

  for (let i = 0; i < items.length; i++) {
    if (items[i].qty > 0) {
      total = total + items[i].qty * items[i].price;
    }
  }

  return total;
}

module.exports = {
  calculateOrderTotal,
};
