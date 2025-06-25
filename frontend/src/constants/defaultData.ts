import { BASE_SKILL_NAMES } from './skills';

export const baseSkills = BASE_SKILL_NAMES;

import type { CharacterClass } from '../types';

export const classes: CharacterClass[] = [
  {
    name: 'Adventurer',
    skillBonuses: { Luck: 10 },
    abilities: [
      {
        name: 'Cheat Death',
        description:
          'The next time you would die, toss a coin. On success, you must cross out this Advance, but you survive. On failure, you perish.',
      },
    ],
    inventory: [],
    spells: [],
    lore: [],
  },
  {
    name: 'Mage',
    skillBonuses: {},
    abilities: [
      {
        name: 'Arcane Knowledge',
        description: 'You have studied the mystic arts.',
      },
    ],
    inventory: [],
    spells: [],
    lore: [],
  },
  {
    name: 'Rogue',
    skillBonuses: {},
    abilities: [
      {
        name: 'Backstab',
        description: 'Deal extra damage when striking unseen.',
      },
    ],
    inventory: [],
    spells: [],
    lore: [],
  },
];
