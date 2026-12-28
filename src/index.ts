export interface Share {
  name: string;
  paidCents: number;
}

/** Split a total (in cents) equally; returns per-person share in cents.
 *  Uses rounding. The remainder is handled by the caller or via a rounding rule.
 */
export function splitEqually(totalCents: number, people: number): number {
  if (people <= 0) throw new Error("people must be positive");
  return Math.round(totalCents / people);
}

/** Net balance per person: positive means the group owes them. */
export function netBalances(shares: Share[]): Map<string, number> {
  const total = shares.reduce((sum, s) => sum + s.paidCents, 0);
  const each = splitEqually(total, shares.length);
  return new Map(shares.map((s) => [s.name, s.paidCents - each]));
}

export { formatMoney } from "./formatMoney.js";
