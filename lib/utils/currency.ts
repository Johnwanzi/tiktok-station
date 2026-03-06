/**
 * Format a price in cents to a locale-aware currency string.
 * Example: formatPrice(4999) => "$49.99"
 */
export function formatPrice(cents: number, currency = "USD", locale = "en-US"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(cents / 100);
}
