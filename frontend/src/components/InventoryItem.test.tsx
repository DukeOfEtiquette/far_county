import { render, screen, fireEvent } from '@testing-library/react';
import InventoryItem from './InventoryItem';
import { bgClasses, textClasses } from '@src/theme/styles';
import type { InventoryItem as Item } from '@src/types';
import type { Theme } from '@src/hooks/useTheme';

const renderItem = (
  item: Item,
  theme: Theme,
  remove: (idx: number) => void = () => {},
  toggle: (idx: number) => void = () => {},
) =>
  render(
    <ul>
      <InventoryItem
        item={item}
        index={0}
        remove={remove}
        toggleLow={toggle}
        theme={theme}
      />
    </ul>,
  );

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  renderItem('Bow', 'dark', remove);
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
});

test('calls toggleLow for sundry item', () => {
  const toggle = jest.fn();
  renderItem({ name: 'Torch', low: false }, 'dark', undefined, toggle);
  fireEvent.click(screen.getByText('Full'));
  expect(toggle).toHaveBeenCalledWith(0);
});

test('applies theme classes', () => {
  renderItem({ name: 'Torch', low: false }, 'western');
  const btn = screen.getByText('Full');
  expect(btn.className).toContain(bgClasses.western);
  expect(btn.className).toContain(textClasses.western);
});
