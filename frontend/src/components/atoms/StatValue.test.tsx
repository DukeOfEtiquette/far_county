import { render, screen } from '@testing-library/react';
import StatValue from './StatValue';

test('renders tooltip with formula', () => {
  render(<StatValue value={11} base={8} bonus={3} />);
  const tip = screen.getByRole('tooltip');
  expect(tip.textContent).toBe('8 + 3 = 11');
});
