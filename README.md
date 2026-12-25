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

- `splitEqually(totalCents, people)` — per-person share in cents.
- `netBalances(shares)` — who owes whom, in cents.

## Usage Example

Here's how to split a shared dinner bill:

```typescript
import { splitEqually, netBalances } from "ts-tally";

// Three friends go to dinner; Asha pays the whole bill of $9.00 (900 cents)
const shares = [
  { name: "Asha", paidCents: 900 },
  { name: "Ben", paidCents: 0 },
  { name: "Cy", paidCents: 0 },
];

// Calculate the per-person share
const total = 900;
const perPersonCents = splitEqually(total, 3); // 300 cents each

// Calculate who owes whom
const balances = netBalances(shares);

console.log(balances.get("Asha")); // 600 (Asha is owed $6.00)
console.log(balances.get("Ben"));  // -300 (Ben owes $3.00)
console.log(balances.get("Cy"));   // -300 (Cy owes $3.00)
```
