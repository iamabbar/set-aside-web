import { render, screen } from '@testing-library/react';
import { it, expect } from 'vitest';
import { App } from './App';

it('shows the app without crashing', () => {
  render(<App />);
  expect(screen.getByText('Set Aside')).toBeInTheDocument();
});
