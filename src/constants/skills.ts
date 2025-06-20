import type { SkillType } from '../types'

export interface SkillDefinition {
  name: string
  type: SkillType
}

export const skillDefinitions: SkillDefinition[] = [
  { name: 'Grit', type: 'Saves' },
  { name: 'Might', type: 'Saves' },
  { name: 'Agility', type: 'Saves' },
  { name: 'Discipline', type: 'Saves' },
  { name: 'Vigilance', type: 'Saves' },
  { name: 'Luck', type: 'Saves' },
  { name: 'Bushcraft', type: 'Adventuring' },
  { name: 'Stealth', type: 'Adventuring' },
  { name: 'Medicine', type: 'Adventuring' },
  { name: 'Tinkering', type: 'Adventuring' },
  { name: 'Brawling', type: 'Combat' },
  { name: 'Marksmanship', type: 'Combat' },
]

export const baseSkills = skillDefinitions.map(s => s.name)
