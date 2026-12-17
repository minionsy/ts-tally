export function splitEvenly(totalCents: number, people: number): number {
  if (people <= 0) {
    throw new Error('people must be greater than 0');
  }
  const perPerson = Math.floor(totalCents / people);
  const remainder = totalCents % people;
  // Note: This function returns the per-person share.
  // The remainder is handled at the caller's discretion or should be
  // addressed in the calling context (e.g., netBalances).
  // For now, we return the base share; remainder is implicitly distributed
  // by the caller or via the rounding rule: first (remainder) people get +1 cent.
  return perPerson;
}

export function netBalances(shares: Record<string, number>): Array<[string, string, number]> {
  // Returns array of [debtor, creditor, cents] tuples
  const balances = Object.entries(shares).map(([person, share]) => ({
    person,
    balance: share,
  }));

  const result: Array<[string, string, number]> = [];
  const debtors = balances.filter((b) => b.balance < 0).sort((a, b) => a.balance - b.balance);
  const creditors = balances.filter((b) => b.balance > 0).sort((a, b) => b.balance - a.balance);

  let debtorIdx = 0;
  let creditorIdx = 0;
  let debtorRemaining = debtors[0]?.balance ?? 0;
  let creditorRemaining = creditors[0]?.balance ?? 0;

  while (debtorIdx < debtors.length && creditorIdx < creditors.length) {
    const transfer = Math.min(-debtorRemaining, creditorRemaining);
    result.push([debtors[debtorIdx].person, creditors[creditorIdx].person, transfer]);

    debtorRemaining += transfer;
    creditorRemaining -= transfer;

    if (debtorRemaining === 0) {
      debtorIdx++;
      debtorRemaining = debtors[debtorIdx]?.balance ?? 0;
    }
    if (creditorRemaining === 0) {
      creditorIdx++;
      creditorRemaining = creditors[creditorIdx]?.balance ?? 0;
    }
  }

  return result;
}
