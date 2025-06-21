import { Character } from '../types'

const roll = (s: number) => Math.floor(Math.random() * s) + 1

export const useSkillImprovement = (
  character: Character,
  onUpdate: (c: Character) => void
) => {
  const update = (name: string, field: 'success' | 'failure') => {
    const skills = character.skills.map(s =>
      s.name === name ? { ...s, [field]: !s[field] } : s
    )
    onUpdate({ ...character, skills })
  }

  const improve = (name: string) => {
    const skills = character.skills.map(s => {
      if (s.name !== name || !(s.success && s.failure)) return s
      const test = roll(100)
      if (test > s.rating && s.rating < 90) {
        const gain = roll(5)
        return {
          ...s,
          rating: Math.min(90, s.rating + gain),
          success: false,
          failure: false,
        }
      }
      return { ...s, success: false, failure: false }
    })
    onUpdate({ ...character, skills })
  }

  return { update, improve }
}
