import { render, screen } from '@testing-library/react';
import InventoryHeading from './InventoryHeading';
import { textClasses } from '../theme/styles';

test('displays count', () => {
  render(<InventoryHeading count={3} theme="dark" />);
  expect(screen.getByText(/Inventory/).textContent).toContain('(3/10)');
});

test('applies theme classes', () => {
  render(<InventoryHeading count={0} theme="western" />);
  expect(screen.getByText(/Inventory/).className).toContain(textClasses.western);
});
