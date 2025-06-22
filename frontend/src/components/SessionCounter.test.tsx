import { render, screen, fireEvent } from '@testing-library/react';
import SessionCounter from './SessionCounter';
import type { Character } from '../types';
import { textClasses } from '../theme/styles';

const character: Character = {
  id: '1',
  name: 'Hero',
  class: { name: 'Adventurer', skillBonuses: {}, abilities: [], inventory: [], spells: [], lore: [] },
  level: 1,
  sessions: 0,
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

test('increments sessions and hp', () => {
  const onUpdate = jest.fn();
  render(<SessionCounter character={character} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('+1'));
  expect(onUpdate).toHaveBeenCalledWith({ ...character, sessions: 1, hp: 9 });
});

test('applies theme classes', () => {
  render(<SessionCounter character={character} onUpdate={() => {}} theme="western" />);
  expect(screen.getByText(/Sessions/).className).toContain(textClasses.western);
});
