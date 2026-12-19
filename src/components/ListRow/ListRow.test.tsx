import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ListRow } from './ListRow';

describe('ListRow', () => {
  it('renders as a plain row with no href or onClick', () => {
    render(<ListRow title="Groceries" />);
    expect(screen.getByText('Groceries')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders as a link when given an href', () => {
    render(<ListRow title="Rent" href="/bills/1" />);
    expect(screen.getByRole('link', { name: /Rent/ })).toHaveAttribute(
      'href',
      '/bills/1',
    );
  });

  it('renders as a button and calls onClick when given one with no href', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<ListRow title="Rent" onClick={onClick} />);

    await user.click(screen.getByRole('button', { name: /Rent/ }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('calls onClick when activated with the keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<ListRow title="Rent" onClick={onClick} />);

    await user.tab();
    await user.keyboard('{Enter}');

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('shows the subtitle', () => {
    render(<ListRow title="Groceries" subtitle="Food · Today" />);
    expect(screen.getByText('Food · Today')).toBeInTheDocument();
  });

  it('shows a positive amount with a plus sign', () => {
    render(<ListRow title="Paycheck" amount={150000} />);
    expect(screen.getByText('+$1,500.00')).toBeInTheDocument();
  });

  it('shows a negative amount with a minus sign', () => {
    render(<ListRow title="Groceries" amount={-4500} />);
    expect(screen.getByText('−$45.00')).toBeInTheDocument();
  });

  it('marks the row as current when selected', () => {
    render(<ListRow title="Activity" href="/activity" selected />);
    expect(screen.getByRole('link', { name: /Activity/ })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });
});
