export const baseSkills = [
  'Grit',
  'Might',
  'Agility',
  'Discipline',
  'Brawling',
  'Dodge',
  'Lore',
  'Spellcasting',
  'Luck'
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
