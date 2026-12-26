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

- `formatMoney(cents)` — format cents as USD currency string, e.g. `'$10.50'`, `'-$5.00'`.
- `splitEqually(totalCents, people)` — per-person share in cents.
- `netBalances(shares)` — who owes whom, in cents.
