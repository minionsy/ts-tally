import { describe, expect, it } from 'vitest';
import { formatMoney } from './formatMoney';

describe('formatMoney', () => {
  it('formats positive cents', () => {
    expect(formatMoney(1050)).toBe('$10.50');
  });

  it('formats zero', () => {
    expect(formatMoney(0)).toBe('$0.00');
  });

  it('formats single-digit cents with leading zero', () => {
    expect(formatMoney(1)).toBe('$0.01');
  });

  it('formats round dollars', () => {
    expect(formatMoney(1000)).toBe('$10.00');
  });

  it('formats negative cents', () => {
    expect(formatMoney(-1050)).toBe('-$10.50');
  });

  it('formats large values with thousands separators', () => {
    expect(formatMoney(1234567)).toBe('$12,345.67');
  });

  it('formats negative large values', () => {
    expect(formatMoney(-1234567)).toBe('-$12,345.67');
  });
});
