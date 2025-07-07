import { render, screen, fireEvent } from '@testing-library/react';
import CharacterAssets from './CharacterAssets';
import type { Character } from '@src/types';

const character: Character = {
  id: '1',
  name: 'Hero',
  class: {
    name: 'Adventurer',
    skillBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  level: 1,
  sessions: 0,
  baseStats: {},
  skills: [],
  abilities: [],
  inventory: [],
  spells: [],
  lore: [],
  notes: [],
  hp: 8,
  wounds: 0,
  damage: 0,
  dodge: 2,
  guard: 1,
};

test('calls onUpdate for inventory change', () => {
  const onUpdate = jest.fn();
  render(
    <CharacterAssets character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getAllByText('Add')[0]);
  expect(onUpdate).toHaveBeenCalled();
});

test('updates lore when adding and removing', () => {
  const onUpdate = jest.fn();
  const char: Character = { ...character, lore: ['old'] };
  render(<CharacterAssets character={char} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(onUpdate).toHaveBeenCalledWith({ ...char, lore: [] });

  onUpdate.mockClear();
  fireEvent.change(screen.getByPlaceholderText('Add lore'), {
    target: { value: 'new' },
  });
  fireEvent.click(screen.getAllByText('Add')[2]);
  expect(onUpdate).toHaveBeenCalledWith({ ...char, lore: ['old', 'new'] });
});

test('adds a note', () => {
  const onUpdate = jest.fn();
  render(
    <CharacterAssets character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.change(screen.getByPlaceholderText('Title'), {
    target: { value: 'N' },
  });
  fireEvent.click(screen.getByText('Add Note'));
  expect(onUpdate).toHaveBeenCalled();
});
