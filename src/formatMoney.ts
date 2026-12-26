/**
 * Format cents as USD currency string.
 * @param cents - Amount in cents (integer, may be negative)
 * @returns Formatted string, e.g. '$10.50', '-$5.00'
 */
export function formatMoney(cents: number): string {
  const isNegative = cents < 0;
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100);
  const centsPart = abs % 100;
  const dollarStr = dollars.toLocaleString('en-US');
  const centsStr = String(centsPart).padStart(2, '0');
  const formatted = `$${dollarStr}.${centsStr}`;
  return isNegative ? `-${formatted}` : formatted;
}
