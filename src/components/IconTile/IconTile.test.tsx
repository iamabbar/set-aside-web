import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconTile } from './IconTile';

describe('IconTile', () => {
  it('shows the icon when given one', () => {
    const { container } = render(<IconTile icon="bill" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('falls back to children when no icon is given', () => {
    const { getByText } = render(<IconTile>AB</IconTile>);
    expect(getByText('AB')).toBeInTheDocument();
  });

  it('applies a tone class', () => {
    const { container } = render(<IconTile icon="income" tone="positive" />);
    expect(container.querySelector('.tile--positive')).toBeInTheDocument();
  });

  it('has no tone class by default', () => {
    const { container } = render(<IconTile icon="bill" />);
    expect(
      container.querySelector(
        '.tile--teal, .tile--amber, .tile--positive, .tile--danger',
      ),
    ).not.toBeInTheDocument();
  });
});
