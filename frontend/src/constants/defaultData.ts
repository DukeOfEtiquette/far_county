import { BASE_SKILL_NAMES } from './skills';

export const baseSkills = BASE_SKILL_NAMES;

import type { CharacterClass } from '@src/types';

export const classes: CharacterClass[] = [
  {
    name: 'Adventurer',
    skillBonuses: { Luck: 10 },
    improvements: [
      {
        name: 'Cheat Death',
        category: 'consumable',
        description:
          'The next time you would die, toss a coin. On success, you must cross out this Advance, but you survive. On failure, you perish.',
      },
    ],
    inventory: [],
    spells: [],
    lore: [],
  },
];
