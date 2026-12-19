import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Banner } from './Banner';

describe('Banner', () => {
  it('defaults to an error banner, announced as an alert', () => {
    render(<Banner>That email and password don&apos;t match</Banner>);
    expect(screen.getByRole('alert')).toHaveTextContent(
      "That email and password don't match",
    );
  });

  it('announces a success banner as a status, not an alert', () => {
    render(<Banner tone="success">Your account is ready</Banner>);
    expect(screen.getByRole('status')).toHaveTextContent(
      'Your account is ready',
    );
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('applies the ok class for a success banner', () => {
    const { container } = render(<Banner tone="success">Done</Banner>);
    expect(container.querySelector('.banner--ok')).toBeInTheDocument();
  });
});
