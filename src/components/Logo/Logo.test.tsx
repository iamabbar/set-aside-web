import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Logo } from './Logo';

describe('Logo', () => {
  it('shows the "Set Aside" wordmark by default', () => {
    render(<Logo />);
    expect(screen.getByText('Set Aside')).toBeInTheDocument();
  });

  it('hides the wordmark when mark is set', () => {
    render(<Logo mark />);
    expect(screen.queryByText('Set Aside')).not.toBeInTheDocument();
  });

  it('hides the mark tile from assistive technology', () => {
    const { container } = render(<Logo />);
    expect(container.querySelector('i')).toHaveAttribute('aria-hidden', 'true');
  });
});
