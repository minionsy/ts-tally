# ts-tally

A tiny TypeScript library for splitting shared expenses.

## Setup

Requires Node.js 22+.

    npm install

## Build

    npm run build

## Test

    npm test

Tests use Vitest and live next to the code in `src/`.

## API

- `splitEvenly(totalCents, people)` — per-person share in cents.
- `netBalances(shares)` — who owes whom, in cents.

## Example

Suppose three friends share a restaurant bill of $29.97 (2997 cents). Alice paid the full amount; Bob and Carol will reimburse her.

```typescript
import { splitEvenly, netBalances } from 'ts-tally';

// Step 1: Calculate each person's fair share of the bill
const totalCents = 2997; // $29.97
const numPeople = 3;
const perPersonCents = splitEvenly(totalCents, numPeople);
console.log(perPersonCents); // 999 cents per person

// Step 2: Record who paid what
const shares = {
  alice: 2997,  // Alice paid the full bill
  bob: 0,
  carol: 0
};

// Step 3: Calculate who owes whom
const balances = netBalances(shares);
console.log(balances);
// Output: { alice: 1998, bob: -999, carol: -999 }
// Interpretation: Bob owes Alice 999 cents; Carol owes Alice 999 cents
```

The `netBalances` function returns a map where positive values represent money owed *to* that person, and negative values represent money owed *by* that person.
