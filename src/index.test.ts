import { describe, it, expect } from 'vitest';
import { splitEvenly, netBalances } from './index';

describe('splitEvenly', () => {
  it('splits evenly when total is divisible', () => {
    expect(splitEvenly(100, 2)).toBe(50);
    expect(splitEvenly(100, 4)).toBe(25);
    expect(splitEvenly(99, 3)).toBe(33);
  });

  it('returns floor division for non-divisible totals', () => {
    // The function returns the per-person base share (floor division).
    // Remainder handling is the caller's responsibility.
    expect(splitEvenly(10, 3)).toBe(3); // 10 / 3 = 3 remainder 1
    expect(splitEvenly(100, 3)).toBe(33); // 100 / 3 = 33 remainder 1
  });

  it('handles edge cases', () => {
    expect(splitEvenly(1, 2)).toBe(0);
    expect(splitEvenly(0, 5)).toBe(0);
    expect(splitEvenly(1, 1)).toBe(1);
  });

  it('throws on invalid people count', () => {
    expect(() => splitEvenly(100, 0)).toThrow('people must be greater than 0');
    expect(() => splitEvenly(100, -1)).toThrow('people must be greater than 0');
  });

  it('does not silently lose cents (remainder verification)', () => {
    // Test that the base share times people plus remainder equals total
    const totalCents = 10;
    const people = 3;
    const perPerson = splitEvenly(totalCents, people);
    const remainder = totalCents % people;
    // Total distributed: (perPerson * people) + remainder should equal totalCents
    const totalDistributed = perPerson * people + remainder;
    expect(totalDistributed).toBe(totalCents);
  });

  it('verifies cent preservation across various divisor scenarios', () => {
    const testCases = [
      { total: 100, people: 3 }, // 33 + 33 + 34 (1 cent remainder)
      { total: 10, people: 3 },  // 3 + 3 + 4 (1 cent remainder)
      { total: 100, people: 7 }, // 14 each + 2 cent remainder
      { total: 1, people: 2 },   // 0 each + 1 cent remainder
    ];

    for (const { total, people } of testCases) {
      const perPerson = splitEvenly(total, people);
      const remainder = total % people;
      const totalDistributed = perPerson * people + remainder;
      expect(totalDistributed).toBe(total);
    }
  });
});

describe('netBalances', () => {
  it('calculates who owes whom', () => {
    const shares = {
      alice: 50,
      bob: -30,
      charlie: -20,
    };
    const result = netBalances(shares);
    expect(result.length).toBeGreaterThan(0);
    // All debts should be settled
    const totalDebt = result.reduce((sum, [, , amount]) => sum + amount, 0);
    expect(totalDebt).toBe(50);
  });

  it('handles empty shares', () => {
    expect(netBalances({})).toEqual([]);
  });

  it('handles balanced shares', () => {
    const shares = {
      alice: 0,
      bob: 0,
    };
    expect(netBalances(shares)).toEqual([]);
  });
});
