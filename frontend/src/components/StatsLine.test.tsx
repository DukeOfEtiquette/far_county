import { render } from '@testing-library/react';
import StatsLine from './StatsLine';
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
  wounds: 2,
  damage: 1,
  dodge: 2,
  guard: 1,
};

test('renders stats with theme classes', () => {
  const { container } = render(<StatsLine character={character} theme="western" />);
  const p = container.querySelector('p') as HTMLElement;
  expect(p.textContent).toContain('HP: 5/8');
  expect(p.className).toContain(textClasses.western);
});
