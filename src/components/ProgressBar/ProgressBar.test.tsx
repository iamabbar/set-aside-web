import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressBar } from './ProgressBar';

describe('ProgressBar', () => {
  it('announces the percentage by default', () => {
    render(<ProgressBar value={550} max={900} />);
    expect(screen.getByRole('img', { name: '61%' })).toBeInTheDocument();
  });

  it('uses a custom label instead of the percentage', () => {
    render(
      <ProgressBar value={1} max={4} label="28% of all bills set aside" />,
    );
    expect(
      screen.getByRole('img', { name: '28% of all bills set aside' }),
    ).toBeInTheDocument();
  });

  it('clamps above 100%', () => {
    render(<ProgressBar value={120} max={100} />);
    expect(screen.getByRole('img', { name: '100%' })).toBeInTheDocument();
  });

  it('clamps below 0%', () => {
    render(<ProgressBar value={-10} max={100} />);
    expect(screen.getByRole('img', { name: '0%' })).toBeInTheDocument();
  });

  it('applies the thin class', () => {
    const { container } = render(<ProgressBar value={1} max={2} thin />);
    expect(container.querySelector('.bar--thin')).toBeInTheDocument();
  });

  it('applies the tone class', () => {
    const { container } = render(
      <ProgressBar value={1} max={2} tone="danger" />,
    );
    expect(container.querySelector('.bar--danger')).toBeInTheDocument();
  });
});
