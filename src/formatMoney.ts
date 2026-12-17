/**
 * Formats an integer amount in cents as a USD currency string.
 * @param cents - Amount in cents (integer)
 * @returns Formatted currency string (e.g. "$1.23")
 */
export function formatMoney(cents: number): string {
  const dollars = Math.floor(Math.abs(cents) / 100);
  const remainingCents = Math.abs(cents) % 100;
  const sign = cents < 0 ? '-' : '';
  const formattedDollars = dollars.toLocaleString('en-US');
  const formattedCents = remainingCents.toString().padStart(2, '0');
  return `${sign}$${formattedDollars}.${formattedCents}`;
}