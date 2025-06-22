import { render, screen, fireEvent } from '@testing-library/react';
import WoundDamageControls from './WoundDamageControls';
import type { Character } from '../types';
import { buttonClasses } from '../theme/styles';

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

test('calls update when buttons clicked', () => {
  const onUpdate = jest.fn();
  render(
    <WoundDamageControls character={character} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getByText('+1 Wound'));
  expect(onUpdate).toHaveBeenCalledWith({ ...character, wounds: 1 });
  fireEvent.click(screen.getByText('+1 Damage'));
  expect(onUpdate).toHaveBeenCalledWith({ ...character, damage: 1 });
});

test('applies theme classes', () => {
  const { container } = render(
    <WoundDamageControls character={character} onUpdate={() => {}} theme="western" />,
  );
  const btn = screen.getByText('+1 Wound');
  expect(btn.className).toContain(buttonClasses.western);
});
