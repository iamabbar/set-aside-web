import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AmountField } from './AmountField';

describe('AmountField', () => {
  it('defaults the label to "Amount"', () => {
    render(<AmountField />);
    expect(screen.getByRole('textbox', { name: 'Amount' })).toBeInTheDocument();
  });

  it('uses a custom label', () => {
    render(<AmountField label="Starting balance" />);
    expect(
      screen.getByRole('textbox', { name: 'Starting balance' }),
    ).toBeInTheDocument();
  });

  it('shows the currency symbol', () => {
    render(<AmountField />);
    expect(screen.getByText('$')).toBeInTheDocument();
  });

  it('shows the error instead of the hint, marking the field invalid', () => {
    render(<AmountField hint="A hint" error="Enter an amount over $0" />);
    expect(screen.getByText('Enter an amount over $0')).toBeInTheDocument();
    expect(screen.queryByText('A hint')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Amount' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  it('calls onChange with a parsed number as the person types', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<AmountField onChange={onChange} />);

    await user.type(screen.getByRole('textbox', { name: 'Amount' }), '12.5');
    await user.tab();

    expect(onChange).toHaveBeenCalledWith(12.5);
  });

  it('disables the field', () => {
    render(<AmountField disabled />);
    expect(screen.getByRole('textbox', { name: 'Amount' })).toBeDisabled();
  });
});
