import { Character, Skill } from '../types/character'

export const BASE_SKILLS = [
  'Grit',
  'Might',
  'Agility',
  'Discipline',
  'Vigilance',
  'Luck',
  'Bushcraft',
  'Stealth',
  'Medicine',
  'Tinkering',
  'Brawling',
  'Marksmanship'
]

const roll = (sides: number) => Math.floor(Math.random() * sides) + 1

export function generateCharacter(name: string, className: string, lore: string): Character {
  const skills: Skill[] = BASE_SKILLS.map(name => ({ name, rating: 20, success: false, failure: false }))

  // choose ratings per creation rules
  const shuffled = [...skills].sort(() => Math.random() - 0.5)
  shuffled.slice(0, 2).forEach(s => (s.rating = 60))
  shuffled.slice(2, 4).forEach(s => (s.rating = 50))
  shuffled.slice(4, 6).forEach(s => (s.rating = 40))

  skills.forEach(s => {
    s.rating += roll(10)
  })

  return {
    id: Math.random().toString(36).slice(2, 9),
    name,
    class: className,
    lore,
    skills
  }
}

export function skillBonus(rating: number) {
  return Math.floor(rating / 10)
}

export function computeHP(character: Character) {
  const grit = character.skills.find(s => s.name === 'Grit')
  return 8 + (grit ? skillBonus(grit.rating) : 0)
}

export function computeDodge(character: Character) {
  const agi = character.skills.find(s => s.name === 'Agility')
  return agi ? skillBonus(agi.rating) : 0
}

export function computeGuard(character: Character) {
  const brawl = character.skills.find(s => s.name === 'Brawling')
  return brawl ? skillBonus(brawl.rating) : 0
}

export function processImprovements(character: Character) {
  character.skills.forEach(skill => {
    if (skill.success && skill.failure) {
      const rollResult = roll(100)
      if (rollResult > skill.rating) {
        skill.rating = Math.min(90, skill.rating + roll(5))
      }
      skill.success = false
      skill.failure = false
    }
  })
}
