import type { Character } from '@src/types';

export const baseCharacter: Character = {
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
  baseStats: { Stealth: 30, Medicine: 40 },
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
};
