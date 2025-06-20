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
    abilities: ['Cheat Death'],
    inventory: [],
    spells: []
  },
  { name: 'Mage', skillBonuses: {}, abilities: [], inventory: [], spells: [] },
  { name: 'Rogue', skillBonuses: {}, abilities: [], inventory: [], spells: [] }
]
