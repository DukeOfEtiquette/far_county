import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import InventoryItems from './InventoryItems';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  render(
    <InventoryItems
      items={['Bow']}
      remove={remove}
      toggleLow={() => {}}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalled();
});

test('calls toggleLow for sundry item', () => {
  const toggle = jest.fn();
  render(
    <InventoryItems
      items={[{ name: 'Torch', low: false }]}
      remove={() => {}}
      toggleLow={toggle}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('Full'));
  expect(toggle).toHaveBeenCalled();
});

test('applies theme classes', () => {
  render(
    <InventoryItems
      items={['Bow']}
      remove={() => {}}
      toggleLow={() => {}}
      theme="western"
    />,
  );
  const list = screen.getByText('Bow').closest('ul') as HTMLElement;
  expect(list.className).toContain(textClasses.western);
});
