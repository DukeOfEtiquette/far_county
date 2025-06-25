import { BASE_SKILL_NAMES } from './skills';

export const baseSkills = BASE_SKILL_NAMES;

import type { CharacterClass } from '../types';

export const classes: CharacterClass[] = [
  {
    name: 'Adventurer',
    favoredStatBonuses: { Luck: 10 },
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
    favoredStatBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  {
    name: 'Rogue',
    favoredStatBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
  },
];
