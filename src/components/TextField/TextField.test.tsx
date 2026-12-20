import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TextField } from './TextField';

describe('TextField', () => {
  it('links the label to the input', () => {
    render(<TextField label="Name" />);
    expect(screen.getByRole('textbox', { name: 'Name' })).toBeInTheDocument();
  });

  it('shows "· optional" next to an optional label', () => {
    render(<TextField label="Note" optional />);
    expect(
      screen.getByText('· optional', { exact: false }),
    ).toBeInTheDocument();
  });

  it('shows the hint when there is no error', () => {
    render(<TextField label="Email" hint="We'll never share this" />);
    expect(screen.getByText("We'll never share this")).toBeInTheDocument();
  });

  it('shows the error instead of the hint, marking the field invalid', () => {
    render(
      <TextField
        label="Email"
        hint="A hint"
        error="That doesn't look like an email"
      />,
    );
    expect(
      screen.getByText("That doesn't look like an email"),
    ).toBeInTheDocument();
    expect(screen.queryByText('A hint')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  it('calls onChange as the person types', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextField label="Name" onChange={onChange} />);

    const input = screen.getByRole('textbox', { name: 'Name' });
    await user.type(input, 'Sam');

    expect(onChange).toHaveBeenCalled();
    expect(input).toHaveValue('Sam');
  });

  it('calls the action handler when its button is clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<TextField label="Password" action={{ label: 'Show', onClick }} />);

    await user.click(screen.getByRole('button', { name: 'Show' }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('shows a dashed, read-only value with a lock instead of an editable input', () => {
    render(<TextField label="Email" readOnlyValue="sam@example.com" />);
    expect(screen.getByText('sam@example.com')).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('disables the field', () => {
    render(<TextField label="Name" disabled />);
    expect(screen.getByRole('textbox', { name: 'Name' })).toBeDisabled();
  });
});
