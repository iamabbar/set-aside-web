import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ChoiceChips } from './ChoiceChips';

describe('ChoiceChips', () => {
  it('marks the current single value as pressed', () => {
    render(
      <ChoiceChips
        options={['Food', 'Rent']}
        value="Food"
        onChange={vi.fn()}
        label="Category"
      />,
    );
    expect(screen.getByRole('button', { name: 'Food' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Rent' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('marks every selected value as pressed in multiple mode', () => {
    render(
      <ChoiceChips
        options={['Food', 'Rent', 'Fun']}
        value={['Food', 'Fun']}
        onChange={vi.fn()}
        multiple
        label="Filters"
      />,
    );
    expect(screen.getByRole('button', { name: 'Food' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Fun' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Rent' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('calls onChange with the toggled option', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <ChoiceChips
        options={['Food', 'Rent']}
        value="Food"
        onChange={onChange}
        label="Category"
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Rent' }));

    expect(onChange).toHaveBeenCalledWith('Rent');
  });

  it('is operable by keyboard', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <ChoiceChips
        options={['Food', 'Rent']}
        value="Food"
        onChange={onChange}
        label="Category"
      />,
    );

    await user.tab();
    await user.tab();
    await user.keyboard('{Enter}');

    expect(onChange).toHaveBeenCalledWith('Rent');
  });

  it('shows the add chip and calls onAdd when pressed', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(
      <ChoiceChips
        options={['Food']}
        value="Food"
        onChange={vi.fn()}
        onAdd={onAdd}
        addLabel="New category"
        label="Category"
      />,
    );

    await user.click(screen.getByRole('button', { name: /New category/ }));

    expect(onAdd).toHaveBeenCalledOnce();
  });

  it('has no add chip when onAdd is not given', () => {
    render(
      <ChoiceChips
        options={['Food']}
        value="Food"
        onChange={vi.fn()}
        label="Category"
      />,
    );
    expect(screen.queryByText(/New/)).not.toBeInTheDocument();
  });
});
