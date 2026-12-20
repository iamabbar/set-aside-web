import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PaydayPicker } from './PaydayPicker';

describe('PaydayPicker', () => {
  it('prompts to pick a day when there is no value', () => {
    render(<PaydayPicker onChange={vi.fn()} />);
    expect(
      screen.getByText('Pick the day you usually get paid'),
    ).toBeInTheDocument();
  });

  it('says the choice back in words', () => {
    render(<PaydayPicker value={15} onChange={vi.fn()} />);
    expect(
      screen.getByText('Paid on the 15th of every month'),
    ).toBeInTheDocument();
  });

  it('uses the correct ordinal suffix for 1st, 2nd, 3rd, 11th', () => {
    const { rerender } = render(<PaydayPicker value={1} onChange={vi.fn()} />);
    expect(
      screen.getByText('Paid on the 1st of every month'),
    ).toBeInTheDocument();

    rerender(<PaydayPicker value={2} onChange={vi.fn()} />);
    expect(
      screen.getByText('Paid on the 2nd of every month'),
    ).toBeInTheDocument();

    rerender(<PaydayPicker value={3} onChange={vi.fn()} />);
    expect(
      screen.getByText('Paid on the 3rd of every month'),
    ).toBeInTheDocument();

    rerender(<PaydayPicker value={11} onChange={vi.fn()} />);
    expect(
      screen.getByText('Paid on the 11th of every month'),
    ).toBeInTheDocument();
  });

  it('warns about short months from the 29th onward', () => {
    render(<PaydayPicker value={30} onChange={vi.fn()} />);
    expect(
      screen.getByText(/then we use the last day of the month/),
    ).toBeInTheDocument();
  });

  it('shows no short-month note below the 29th', () => {
    render(<PaydayPicker value={28} onChange={vi.fn()} />);
    expect(screen.queryByText(/last day of the month/)).not.toBeInTheDocument();
  });

  it('calls onChange with the picked day', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<PaydayPicker onChange={onChange} />);

    await user.click(screen.getByRole('radio', { name: '25' }));

    expect(onChange).toHaveBeenCalledWith(25);
  });

  it('is operable by keyboard', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<PaydayPicker value={1} onChange={onChange} />);

    await user.tab();
    await user.keyboard('{ArrowRight}');

    expect(onChange).toHaveBeenCalledWith(2);
  });
});
