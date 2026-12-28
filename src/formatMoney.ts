/** Format integer cents into a standard currency string (e.g., 1234 -> "$12.34"). */
export function formatMoney(cents: number): string {
  const absoluteCents = Math.abs(cents);
  const dollars = Math.floor(absoluteCents / 100);
  const remainder = absoluteCents % 100;
  const formattedCents = remainder < 10 ? `0${remainder}` : `${remainder}`;
  const prefix = cents < 0 ? "-$" : "$";
  return `${prefix}${dollars}.${formattedCents}`;
}
