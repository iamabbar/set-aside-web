import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Segmented } from './Segmented';

describe('Segmented', () => {
  it('marks the current value as checked', () => {
    render(
      <Segmented
        options={['Expense', 'Income']}
        value="Expense"
        onChange={vi.fn()}
        label="Type"
      />,
    );
    expect(screen.getByRole('radio', { name: 'Expense' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByRole('radio', { name: 'Income' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });

  it('calls onChange when a different option is clicked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Segmented
        options={['Expense', 'Income']}
        value="Expense"
        onChange={onChange}
        label="Type"
      />,
    );

    await user.click(screen.getByRole('radio', { name: 'Income' }));

    expect(onChange).toHaveBeenCalledWith('Income');
  });

  it('is operable by keyboard', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Segmented
        options={['Expense', 'Income']}
        value="Expense"
        onChange={onChange}
        label="Type"
      />,
    );

    await user.tab();
    await user.keyboard('{ArrowRight} ');

    expect(onChange).toHaveBeenCalledWith('Income');
  });

  it('supports value/label option objects', () => {
    render(
      <Segmented
        options={[
          { value: 'borrowed', label: 'I borrowed' },
          { value: 'lent', label: 'I lent' },
        ]}
        value="borrowed"
        onChange={vi.fn()}
        label="Direction"
      />,
    );
    expect(
      screen.getByRole('radio', { name: 'I borrowed' }),
    ).toBeInTheDocument();
  });
});
