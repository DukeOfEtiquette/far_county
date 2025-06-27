import { render, screen } from '@testing-library/react';
import InventoryHeading from './InventoryHeading';
import { textClasses } from '@src/theme/styles';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';

test('displays count', () => {
  render(<InventoryHeading count={3} theme="dark" />);
  expect(screen.getByText(/Inventory/).textContent).toContain(
    `(3/${MAX_INVENTORY_ITEMS})`,
  );
});

test('applies theme classes', () => {
  render(<InventoryHeading count={0} theme="western" />);
  expect(screen.getByText(/Inventory/).className).toContain(
    textClasses.western,
  );
});
