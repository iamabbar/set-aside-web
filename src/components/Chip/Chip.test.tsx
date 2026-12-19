import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Chip } from './Chip';

describe('Chip', () => {
  it.each([
    ['covered', 'Covered'],
    ['ontrack', 'On track'],
    ['short', 'Short'],
    ['paid', 'Paid'],
    ['late', 'Late'],
    ['pending', 'Pending'],
    ['expense', 'Expense'],
    ['income', 'Income'],
    ['bill', 'Bill'],
    ['debt', 'Debt'],
  ] as const)('shows "%s" as "%s"', (status, label) => {
    render(<Chip status={status} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it('lets a custom status override the preset label', () => {
    render(<Chip status="late">4 days late</Chip>);
    expect(screen.getByText('4 days late')).toBeInTheDocument();
    expect(screen.queryByText('Late')).not.toBeInTheDocument();
  });

  it('uses tone and children for a status outside the presets', () => {
    render(<Chip tone="info">Transfer</Chip>);
    expect(screen.getByText('Transfer')).toBeInTheDocument();
  });

  it('defaults to a neutral tone without a status or tone', () => {
    const { container } = render(<Chip>Custom</Chip>);
    expect(container.querySelector('.chip--neutral')).toBeInTheDocument();
  });
});
