import { describe, it, expect } from 'vitest';
import { formatMoney } from './formatMoney';

describe('formatMoney', () => {
  it('formats normal positive values', () => {
    expect(formatMoney(123)).toBe('$1.23');
    expect(formatMoney(1)).toBe('$0.01');
    expect(formatMoney(100)).toBe('$1.00');
  });

  it('formats zero cents', () => {
    expect(formatMoney(0)).toBe('$0.00');
  });

  it('formats negative values with minus sign', () => {
    expect(formatMoney(-123)).toBe('-$1.23');
    expect(formatMoney(-1)).toBe('-$0.01');
    expect(formatMoney(-100)).toBe('-$1.00');
  });

  it('formats large values with thousands separators', () => {
    expect(formatMoney(10000)).toBe('$100.00');
    expect(formatMoney(123456)).toBe('$1,234.56');
    expect(formatMoney(1000000)).toBe('$10,000.00');
  });

  it('formats large negative values with thousands separators', () => {
    expect(formatMoney(-123456)).toBe('-$1,234.56');
    expect(formatMoney(-1000000)).toBe('-$10,000.00');
  });

  it('handles edge case of one cent', () => {
    expect(formatMoney(1)).toBe('$0.01');
    expect(formatMoney(-1)).toBe('-$0.01');
  });
});
