import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import InventorySelector from './InventorySelector';
import { bgClasses } from '@src/theme/styles';
import { COMBAT_TOOLS } from '@src/constants/combatTools';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';

afterEach(() => cleanup());

test('adds a combat tool', () => {
  const onChange = jest.fn();
  render(<InventorySelector items={[]} onChange={onChange} theme="dark" />);
  fireEvent.click(screen.getByText('Add'));
  expect(onChange).toHaveBeenCalledWith([COMBAT_TOOLS[0]]);
});

test('adds a sundry item', () => {
  const onChange = jest.fn();
  render(<InventorySelector items={[]} onChange={onChange} theme="dark" />);
  fireEvent.change(screen.getByTestId('mode-select'), {
    target: { value: 'sundry' },
  });
  fireEvent.change(screen.getByTestId('sundry-input'), {
    target: { value: 'Rope' },
  });
  fireEvent.click(screen.getByText('Add'));
  expect(onChange).toHaveBeenCalledWith([{ name: 'Rope', low: false }]);
});

test('toggles low status for sundry item', () => {
  const onChange = jest.fn();
  render(
    <InventorySelector
      items={[{ name: 'Torch', low: false }]}
      onChange={onChange}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('Full'));
  expect(onChange).toHaveBeenCalledWith([{ name: 'Torch', low: true }]);
});

test('applies theme classes', () => {
  render(<InventorySelector items={[]} onChange={() => {}} theme="western" />);
  expect(screen.getByTestId('mode-select').className).toContain(
    bgClasses.western,
  );
});

test('renders controls before items', () => {
  render(
    <InventorySelector
      items={[{ name: 'Torch', low: false }]}
      onChange={() => {}}
      theme="dark"
    />,
  );
  const controls = screen.getByTestId('mode-select');
  const item = screen.getByText('Torch');
  expect(
    controls.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
});

test('shows red border when encumbered', () => {
  const items = Array(MAX_INVENTORY_ITEMS + 1).fill('Bow');
  render(<InventorySelector items={items} onChange={() => {}} theme="dark" />);
  const wrapper = document.querySelector('div.border.rounded') as HTMLElement;
  expect(wrapper.className).toContain('border-red-500');
});

test('add button remains enabled at the item limit', () => {
  const items = Array(MAX_INVENTORY_ITEMS).fill('Bow');
  render(<InventorySelector items={items} onChange={() => {}} theme="dark" />);
  expect(screen.getByTestId('add-button')).not.toBeDisabled();
});
