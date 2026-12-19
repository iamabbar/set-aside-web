const CENTS_PER_DOLLAR = 100;
const MINUS_SIGN = '−';

/** Formats integer cents as "$1,234.56". With `withSign`, adds a real minus or a "+" ("+$12.00", "−$12.00"). */
export function formatMoney(cents: number, withSign = false): string {
  const amount = `$${(Math.abs(cents) / CENTS_PER_DOLLAR).toLocaleString(
    'en-US',
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  )}`;

  if (cents < 0) {
    return `${MINUS_SIGN}${amount}`;
  }

  if (withSign && cents > 0) {
    return `+${amount}`;
  }

  return amount;
}
