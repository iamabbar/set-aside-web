import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TextArea } from './TextArea';

describe('TextArea', () => {
  it('links the label to the textarea', () => {
    render(<TextArea label="Note" />);
    expect(screen.getByRole('textbox', { name: 'Note' })).toBeInTheDocument();
  });

  it('shows "· optional" next to an optional label', () => {
    render(<TextArea label="Note" optional />);
    expect(
      screen.getByText('· optional', { exact: false }),
    ).toBeInTheDocument();
  });

  it('shows the error instead of the hint, marking the field invalid', () => {
    render(
      <TextArea
        label="Note"
        hint="A hint"
        error="Keep it under 200 characters"
      />,
    );
    expect(
      screen.getByText('Keep it under 200 characters'),
    ).toBeInTheDocument();
    expect(screen.queryByText('A hint')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Note' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  it('calls onChange as the person types', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextArea label="Note" onChange={onChange} />);

    const textarea = screen.getByRole('textbox', { name: 'Note' });
    await user.type(textarea, 'Hi');

    expect(onChange).toHaveBeenCalled();
    expect(textarea).toHaveValue('Hi');
  });

  it('disables the field', () => {
    render(<TextArea label="Note" disabled />);
    expect(screen.getByRole('textbox', { name: 'Note' })).toBeDisabled();
  });

  it('respects maxLength', async () => {
    const user = userEvent.setup();
    render(<TextArea label="Note" maxLength={3} />);

    const textarea = screen.getByRole('textbox', { name: 'Note' });
    await user.type(textarea, 'abcdef');

    expect(textarea).toHaveValue('abc');
  });
});
