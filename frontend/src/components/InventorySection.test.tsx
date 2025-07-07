import { render, screen, fireEvent } from '@testing-library/react';
import InventorySection from './InventorySection';
import { textClasses } from '@src/theme/styles';
import type { InventoryItem } from '@src/types';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';

const items: InventoryItem[] = ['Bow', { name: 'Torch', low: false }];

it('renders heading and handles item actions', () => {
  const remove = jest.fn();
  const toggle = jest.fn();
  render(
    <InventorySection
      items={items}
      count={2}
      remove={remove}
      toggleLow={toggle}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getAllByText('x')[0]);
  expect(remove).toHaveBeenCalled();
  fireEvent.click(screen.getByText('Full'));
  expect(toggle).toHaveBeenCalled();
  expect(screen.getByText(/Inventory/)).toBeInTheDocument();
});

it('applies theme classes', () => {
  render(
    <InventorySection
      items={items}
      count={2}
      remove={() => {}}
      toggleLow={() => {}}
      theme="western"
    />,
  );
  const heading = screen.getByText(/Inventory/);
  expect(heading.className).toContain(textClasses.western);
});

it('shows red border when over capacity', () => {
  render(
    <InventorySection
      items={Array(MAX_INVENTORY_ITEMS + 1).fill('Bow')}
      count={MAX_INVENTORY_ITEMS + 1}
      remove={() => {}}
      toggleLow={() => {}}
      theme="dark"
    />,
  );
  const heading = screen.getByText(/Inventory/);
  expect(heading.parentElement?.className).toContain('border-red-500');
});
