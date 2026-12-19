import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('shows its label', () => {
    render(<Button>Save expense</Button>);
    expect(
      screen.getByRole('button', { name: 'Save expense' }),
    ).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save expense</Button>);

    await user.click(screen.getByRole('button', { name: 'Save expense' }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('calls onClick when activated with the keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save expense</Button>);

    await user.tab();
    await user.keyboard('{Enter}');

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('is disabled and does not call onClick when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save expense
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Save expense' });
    expect(button).toBeDisabled();

    await user.click(button);

    expect(onClick).not.toHaveBeenCalled();
  });

  it('shows "Saving…" label and does not call onClick while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Saving…
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: 'Saving…' }));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders as a link when href is given', () => {
    render(<Button href="/signup">Create an account</Button>);
    expect(
      screen.getByRole('link', { name: 'Create an account' }),
    ).toHaveAttribute('href', '/signup');
  });
});
