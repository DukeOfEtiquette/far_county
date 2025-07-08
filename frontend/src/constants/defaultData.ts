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
        description:
          'The next time you would die, toss a coin. On success, you must cross out this Improvement, but you survive. On failure, you perish.',
        state: 'active',
      },
    ],
    startingImprovements: [
      {
        name: 'Cheat Death',
        description:
          'The next time you would die, toss a coin. On success, you must cross out this Improvement, but you survive. On failure, you perish.',
        state: 'active',
      },
    ],
    inventory: [],
    spells: [],
    lore: [],
  },
  {
    name: 'Experienced Adventurer',
    skillBonuses: { Luck: 15 },
    favoredSkillBonus: 5,
    improvements: [
      {
        name: 'Cheat Death',
        description:
          'The next time you would die, toss a coin. On success, you must cross out this Improvement, but you survive. On failure, you perish.',
        state: 'active',
      },
      {
        name: 'Cheat Danger',
        description:
          'When you fail a save, you may cross out this Improvement then toss a coin. On success, you succeed instead.',
        state: 'active',
      },
      {
        name: 'Resilience',
        description: 'Gain +1 HP (maximum 30).',
        state: 'permanent',
      },
      {
        name: 'Expertise',
        description: 'Choose a Skill. Gain +10% to that skill (maximum +30%).',
        state: 'permanent',
      },
    ],
    startingImprovements: [],
    inventory: [],
    spells: [],
    lore: [],
  },
];
