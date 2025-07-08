import { render, screen, fireEvent } from '@testing-library/react';
import ImprovementItem from './ImprovementItem';
import { bgClasses, textClasses } from '@src/theme/styles';
import type { Improvement } from '@src/types';

const renderItem = (
  imp: Improvement,
  theme: 'dark' | 'western' = 'dark',
  remove: (idx: number) => void = () => {},
  toggle: (idx: number) => void = () => {},
) =>
  render(
    <ul>
      <ImprovementItem
        improvement={imp}
        index={0}
        remove={remove}
        toggleUsed={toggle}
        theme={theme}
      />
    </ul>,
  );

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  const imp: Improvement = {
    name: 'Cheat Death',
    description: 'desc',
    state: 'active',
  };
  renderItem(imp, 'dark', remove);
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
});

test('calls toggleUsed when button clicked', () => {
  const toggle = jest.fn();
  const imp: Improvement = {
    name: 'Cheat Death',
    description: 'desc',
    state: 'active',
  };
  renderItem(imp, 'dark', undefined, toggle);
  fireEvent.click(screen.getByText('Active'));
  expect(toggle).toHaveBeenCalledWith(0);
});

test('applies theme classes', () => {
  const imp: Improvement = {
    name: 'Cheat Death',
    description: 'desc',
    state: 'active',
  };
  renderItem(imp, 'western');
  const btn = screen.getByText('Active');
  expect(btn.className).toContain(bgClasses.western);
  expect(btn.className).toContain(textClasses.western);
});
