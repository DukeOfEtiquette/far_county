import { Character, Skill, InventoryItem, Spell } from '../types'
import { classes } from '../constants/defaultData'
import { SKILLS } from '../constants/skills'

const roll = (s: number) => Math.floor(Math.random() * s) + 1

export const generateCharacter = (
  name: string,
  clsName: string,
  chosen: Record<string, number>,
  lore: string[],
  inventory: InventoryItem[],
  spells: Spell[]
): Character | null => {
  if (!name) return null
  const skills: Skill[] = SKILLS.map(info => ({
    name: info.name,
    type: info.type,
    rating: (chosen[info.name] ?? 20) + roll(10),
    success: false,
    failure: false
  }))
  const cls = classes.find(c => c.name === clsName)!
  Object.entries(cls.skillBonuses).forEach(([skill, bonus]) => {
    const existing = skills.find(s => s.name === skill)
    if (existing) {
      existing.rating += bonus
    } else {
      const type = SKILLS.find(s => s.name === skill)?.type || 'Saves'
      skills.push({
        name: skill,
        type,
        rating: 20 + roll(10) + bonus,
        success: false,
        failure: false
      })
    }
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
    spells: spells.length > 0 ? spells : [...cls.spells],
    lore: [...cls.lore, ...lore],
    hp: 8,
    wounds: 0,
    damage: 0,
    guard: Math.floor(brawling / 10),
    dodge: Math.floor(agility / 10)
  }
}
