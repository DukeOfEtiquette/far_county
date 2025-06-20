import type { SkillDefinition } from '../types'

export const baseSkills: SkillDefinition[] = [
  { name: 'Grit', type: 'save' },
  { name: 'Might', type: 'save' },
  { name: 'Agility', type: 'save' },
  { name: 'Discipline', type: 'save' },
  { name: 'Vigilance', type: 'save' },
  { name: 'Luck', type: 'save' },
  { name: 'Bushcraft', type: 'adventuring' },
  { name: 'Stealth', type: 'adventuring' },
  { name: 'Medicine', type: 'adventuring' },
  { name: 'Tinkering', type: 'adventuring' },
  { name: 'Brawling', type: 'combat' },
  { name: 'Marksmanship', type: 'combat' }
]

import type { CharacterClass } from '../types'

export const classes: CharacterClass[] = [
  {
    name: 'Adventurer',
    skillBonuses: { Luck: 10 },
    abilities: [
      {
        name: 'Cheat Death',
        description: 'The next time you would die, toss a coin. On success, you must cross out this Advance, but you survive. On failure, you perish.'
      }
    ],
    inventory: [],
    spells: [],
    lore: []
  },
  {
    name: 'Mage',
    skillBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: []
  },
  {
    name: 'Rogue',
    skillBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: []
  }
]
