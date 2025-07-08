import { render, screen } from '@testing-library/react';
import CharacterHeading from './CharacterHeading';
import { textClasses } from '@src/theme/styles';
import type { Character } from '@src/types';

const character = {
  id: '1',
  name: 'Hero',
  class: {
    name: 'Adventurer',
    skillBonuses: {},
    improvements: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  level: 1,
  sessions: 0,
  baseStats: {},
  skills: [],
  improvements: [],
  inventory: [],
  spells: [],
  lore: [],
  notes: [],
  hp: 8,
  wounds: 0,
  damage: 0,
  dodge: 2,
  guard: 1,
  spellPower: 2,
} as Character;

test('renders character info', () => {
  render(<CharacterHeading character={character} theme="dark" />);
  expect(screen.getByText(/Hero/)).toBeInTheDocument();
});

test('applies theme classes', () => {
  render(<CharacterHeading character={character} theme="western" />);
  expect(screen.getByText(/Hero/).className).toContain(textClasses.western);
});
