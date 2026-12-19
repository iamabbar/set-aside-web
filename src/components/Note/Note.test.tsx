import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Note } from './Note';

describe('Note', () => {
  it('shows its sentence', () => {
    render(<Note>This settles it</Note>);
    expect(screen.getByText('This settles it')).toBeInTheDocument();
  });

  it('defaults to the info tone, without an alert role', () => {
    const { container } = render(<Note>How this works</Note>);
    expect(container.querySelector('.note--info')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('announces the danger tone as an alert', () => {
    render(<Note tone="danger">You are 4 days late</Note>);
    expect(screen.getByRole('alert')).toHaveTextContent('You are 4 days late');
  });

  it.each(['info', 'amber', 'positive', 'danger'] as const)(
    'shows an icon for the %s tone',
    (tone) => {
      const { container } = render(<Note tone={tone}>Note</Note>);
      expect(container.querySelector('svg')).toBeInTheDocument();
    },
  );
});
