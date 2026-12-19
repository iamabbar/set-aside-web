import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon, ICON_NAMES } from './Icon';

describe('Icon', () => {
  it('renders every icon name with a non-empty path', () => {
    for (const name of ICON_NAMES) {
      const { container } = render(<Icon name={name} />);
      const path = container.querySelector('path');
      expect(path?.getAttribute('d')).toBeTruthy();
    }
  });

  it('is hidden from assistive technology, since it carries no meaning on its own', () => {
    const { container } = render(<Icon name="check" />);
    expect(container.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('defaults to a 20px size', () => {
    const { container } = render(<Icon name="check" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '20');
    expect(svg).toHaveAttribute('height', '20');
  });

  it('uses the given size and stroke width', () => {
    const { container } = render(
      <Icon name="check" size={32} strokeWidth={3} />,
    );
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '32');
    expect(svg).toHaveAttribute('height', '32');
    expect(svg).toHaveAttribute('stroke-width', '3');
  });
});
