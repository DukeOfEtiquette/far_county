import { Character, Skill, InventoryItem } from '../types'
import { skillDefinitions, classes } from '../constants/defaultData'

const roll = (s: number) => Math.floor(Math.random() * s) + 1

export const generateCharacter = (
  name: string,
  clsName: string,
  chosen: Record<string, number>,
  lore: string[],
  inventory: InventoryItem[]
): Character | null => {
  if (!name) return null
  const skills: Skill[] = skillDefinitions.map(def => ({
    name: def.name,
    type: def.type,
    rating: (chosen[def.name] ?? 20) + roll(10),
    success: false,
    failure: false
  }))
  const cls = classes.find(c => c.name === clsName)!
  Object.entries(cls.skillBonuses).forEach(([skill, bonus]) => {
    const existing = skills.find(s => s.name === skill)
    if (existing) existing.rating += bonus
    else
      skills.push({
        name: skill,
        type:
          skillDefinitions.find(def => def.name === skill)?.type || 'Saves',
        rating: 20 + roll(10) + bonus,
        success: false,
        failure: false,
      })
  })
  const brawling = skills.find(s => s.name === 'Brawling')!.rating
  const agility = skills.find(s => s.name === 'Agility')!.rating
  return {
    id: Math.random().toString(36).slice(2),
    name,
    class: cls,
    level: 1,
    sessions: 0,
    skills,
    abilities: cls.abilities.map(a => ({ ...a })),
    inventory: [...cls.inventory, ...inventory],
    spells: [...cls.spells],
    lore: [...cls.lore, ...lore],
    hp: 8,
    wounds: 0,
    damage: 0,
    guard: Math.floor(brawling / 10),
    dodge: Math.floor(agility / 10)
  }
}
