import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('shows the first letter of the name, uppercased', () => {
    render(<Avatar name="omar" label="Omar" />);
    expect(screen.getByText('O')).toBeInTheDocument();
  });

  it('uses the label as its accessible name', () => {
    render(<Avatar name="Omar" label="Omar" />);
    expect(screen.getByLabelText('Omar')).toBeInTheDocument();
  });

  it('applies a tone class', () => {
    const { container } = render(<Avatar name="Omar" tone="danger" />);
    expect(container.querySelector('.avatar--danger')).toBeInTheDocument();
  });
});
