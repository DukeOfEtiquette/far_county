import type { Character } from '../../types';

export const baseCharacter: Character = {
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
  baseStats: { Stealth: 30, Medicine: 40 },
  favoredStatBonuses: {},
  skills: [
    {
      name: 'Stealth',
      type: 'Adventuring',
      rating: 30,
      success: false,
      failure: false,
    },
    {
      name: 'Medicine',
      type: 'Adventuring',
      rating: 40,
      success: false,
      failure: false,
    },
  ],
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
