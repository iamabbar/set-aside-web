import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FilterChip } from './FilterChip';

describe('FilterChip', () => {
  it('shows its label', () => {
    render(<FilterChip>Filter</FilterChip>);
    expect(screen.getByRole('button', { name: 'Filter' })).toBeInTheDocument();
  });

  it('reflects the active state', () => {
    render(<FilterChip active>Filter · 2</FilterChip>);
    expect(screen.getByRole('button', { name: 'Filter · 2' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('calls onClick when pressed', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<FilterChip onClick={onClick}>Filter</FilterChip>);

    await user.click(screen.getByRole('button', { name: 'Filter' }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('has no remove button without onRemove', () => {
    render(<FilterChip>Filter</FilterChip>);
    expect(
      screen.queryByRole('button', { name: /Remove/ }),
    ).not.toBeInTheDocument();
  });

  it('shows a separate, accessible remove button when onRemove is given', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const onClick = vi.fn();
    render(
      <FilterChip onClick={onClick} onRemove={onRemove}>
        Food
      </FilterChip>,
    );

    await user.click(
      screen.getByRole('button', { name: 'Remove Food filter' }),
    );

    expect(onRemove).toHaveBeenCalledOnce();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('is disabled and inert when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <FilterChip disabled onClick={onClick}>
        Filter
      </FilterChip>,
    );

    const button = screen.getByRole('button', { name: 'Filter' });
    expect(button).toBeDisabled();

    await user.click(button);

    expect(onClick).not.toHaveBeenCalled();
  });
});
