import { describe, expect, it } from 'vitest';
import { formatMoney } from './format';

describe('formatMoney', () => {
  it('formats whole dollars with two decimals', () => {
    expect(formatMoney(100)).toBe('$1.00');
  });

  it('formats cents under a dollar', () => {
    expect(formatMoney(5)).toBe('$0.05');
  });

  it('adds thousands separators', () => {
    expect(formatMoney(123456)).toBe('$1,234.56');
  });

  it('shows zero without a sign', () => {
    expect(formatMoney(0)).toBe('$0.00');
  });

  it('uses a real minus sign for negative amounts', () => {
    expect(formatMoney(-123456)).toBe('−$1,234.56');
  });

  it('keeps the minus sign for negative amounts even when withSign is false', () => {
    expect(formatMoney(-500, false)).toBe('−$5.00');
  });

  it('adds a plus sign for positive amounts when withSign is true', () => {
    expect(formatMoney(123456, true)).toBe('+$1,234.56');
  });

  it('does not add a plus sign for zero when withSign is true', () => {
    expect(formatMoney(0, true)).toBe('$0.00');
  });

  it('keeps the minus sign for negative amounts when withSign is true', () => {
    expect(formatMoney(-123456, true)).toBe('−$1,234.56');
  });
});
