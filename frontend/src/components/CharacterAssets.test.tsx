import { render, screen, fireEvent } from '@testing-library/react';
import CharacterAssets from './CharacterAssets';
import type { Character } from '../types';

const character: Character = {
  id: '1',
  name: 'Hero',
  class: {
    name: 'Adventurer',
    favoredStatBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  level: 1,
  sessions: 0,
  baseStats: {},
  favoredStatBonuses: {},
  skills: [],
  abilities: [],
  inventory: [],
  spells: [],
  lore: [],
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
