import type { Character } from '@src/types';

export const makeCharacter = (
  overrides: Partial<Character> = {},
): Character => ({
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
  dodge: 0,
  guard: 0,
  spellPower: 2,
  ...overrides,
});
