import React from 'react'
import type { Character } from '../types'
import SkillRating from './SkillRating'
import { useSkillImprovement } from '../hooks/useSkillImprovement'
import useTheme from '../hooks/useTheme'

interface Props { character: Character; onUpdate: (c: Character) => void }
const SkillList: React.FC<Props> = ({ character, onUpdate }) => {
  const { theme } = useTheme()
  const { update, improve } = useSkillImprovement(character, onUpdate)
  const save = (name: string, rating: number) =>
    onUpdate({
      ...character,
      skills: character.skills.map(s => (s.name === name ? { ...s, rating } : s)),
    })
  return (
    <div className="space-y-2" data-theme={theme}>
      {character.skills.map(skill => (
        <div
          key={skill.name}
          className="flex items-center justify-between bg-charred border border-bronze p-2 rounded-lg"
        >
          <span className="text-amberlite w-32">{skill.name}</span>
          <SkillRating rating={skill.rating} onSave={r => save(skill.name, r)} />
          <button
            onClick={() => update(skill.name, 'success')}
            className={`px-2 py-1 rounded ${
              skill.success ? 'bg-green-600' : 'bg-bronze'
            } text-amberlite`}
          >
            S
          </button>
          <button
            onClick={() => update(skill.name, 'failure')}
            className={`px-2 py-1 rounded ${
              skill.failure ? 'bg-red-600' : 'bg-bronze'
            } text-amberlite`}
          >
            F
          </button>
          <button
            onClick={() => improve(skill.name)}
            className="px-2 py-1 bg-bronze rounded text-amberlite"
          >
            Improve
          </button>
        </div>
      ))}
    </div>
  )
}
export default SkillList
