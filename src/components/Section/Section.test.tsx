import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Section } from './Section';

describe('Section', () => {
  it('shows the title', () => {
    render(<Section title="Bills coming up">rows</Section>);
    expect(
      screen.getByRole('heading', { name: 'Bills coming up' }),
    ).toBeInTheDocument();
  });

  it('renders the action as a link when given an href', () => {
    render(
      <Section title="Bills" action={{ label: 'All bills', href: '/bills' }} />,
    );
    expect(screen.getByRole('link', { name: 'All bills' })).toHaveAttribute(
      'href',
      '/bills',
    );
  });

  it('renders the action as a button and calls onClick when there is no href', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Section title="Bills" action={{ label: 'All bills', onClick }} />);

    await user.click(screen.getByRole('button', { name: 'All bills' }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('shows no action when none is given', () => {
    render(<Section title="Bills" />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
