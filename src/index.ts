export interface Share {
  name: string;
  paidCents: number;
}

/** Split a total (in cents) equally; returns per-person share in cents.
 *  Uses rounding. The remainder is handled by the caller or via a rounding rule.
 */
export function splitEqually(totalCents: number, people: number): number {
  if (!Number.isFinite(totalCents) || totalCents < 0) {
    throw new Error("totalCents must be a finite non-negative number");
  }
  if (!Number.isFinite(people) || people <= 0) {
    throw new Error("people must be a positive finite number");
  }
  return Math.round(totalCents / people);
}

/** Net balance per person: positive means the group owes them. */
export function netBalances(shares: Share[]): Map<string, number> {
  if (!Array.isArray(shares) || shares.length === 0) {
    throw new Error("shares must be a non-empty array");
  }
  for (const s of shares) {
    if (!s || typeof s.name !== "string" || !Number.isFinite(s.paidCents)) {
      throw new Error("malformed share input");
    }
  }
  const total = shares.reduce((sum, s) => sum + s.paidCents, 0);
  const each = splitEqually(total, shares.length);
  return new Map(shares.map((s) => [s.name, s.paidCents - each]));
}
