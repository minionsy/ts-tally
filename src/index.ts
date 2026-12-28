export interface Share {
  name: string;
  paidCents: number;
}

/**
 * Split a total (in cents) equally among a number of people.
 * 
 * @param totalCents - The total amount to split, in cents.
 * @param people - The number of people to split among (must be > 0).
 * @returns The per-person share in cents, rounded to the nearest integer.
 * @throws {Error} Thrown if people <= 0.
 */
export function splitEqually(totalCents: number, people: number): number {
  if (people <= 0) throw new Error("people must be positive");
  return Math.round(totalCents / people);
}

/**
 * Calculate net balances per person from a list of shares.
 * 
 * @param shares - Array of Share objects containing name and paidCents.
 * @returns A Map mapping each person's name to their net balance in cents (positive means the group owes them).
 */
export function netBalances(shares: Share[]): Map<string, number> {
  const total = shares.reduce((sum, s) => sum + s.paidCents, 0);
  const each = splitEqually(total, shares.length);
  return new Map(shares.map((s) => [s.name, s.paidCents - each]));
}
