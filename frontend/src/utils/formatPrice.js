/**
 * Format a price in Indian Rupees
 * @param {number} amount
 * @param {boolean} showSymbol
 */
export function formatPrice(amount, showSymbol = true) {
  const formatted = new Intl.NumberFormat('en-IN', {
    style: showSymbol ? 'currency' : 'decimal',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
  return formatted;
}

/**
 * Calculate savings amount
 * @param {number} originalPrice
 * @param {number} salePrice
 */
export function getSavings(originalPrice, salePrice) {
  return originalPrice - salePrice;
}

/**
 * Calculate discount percentage
 * @param {number} originalPrice
 * @param {number} salePrice
 */
export function getDiscountPercent(originalPrice, salePrice) {
  if (!originalPrice) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}
