/**
 * Format an amount in cents into a standard currency string (e.g., $10.50).
 * 
 * @param cents - The amount in cents to format.
 * @returns A formatted currency string prefixed with $.
 */
export function formatMoney(cents: number): string {
  const dollars = cents / 100;
  return `$${dollars.toFixed(2)}`;
}
