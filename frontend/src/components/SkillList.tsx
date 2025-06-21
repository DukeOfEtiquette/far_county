import React from 'react'
import type { Character } from '../types'
import SkillRating from './SkillRating'
import { useSkillImprovement } from '../hooks/useSkillImprovement'

interface Props { character: Character; onUpdate: (c: Character) => void }
const SkillList: React.FC<Props> = ({ character, onUpdate }) => {
  const { update, improve } = useSkillImprovement(character, onUpdate)
  const save = (name: string, rating: number) =>
    onUpdate({
      ...character,
      skills: character.skills.map(s => (s.name === name ? { ...s, rating } : s)),
    })
  return (
    <div className="space-y-2">
      {character.skills.map(skill => (
        <div
          key={skill.name}
          className="flex items-center justify-between bg-panel p-2 rounded-lg"
        >
          <span className="text-main w-32">{skill.name}</span>
          <SkillRating rating={skill.rating} onSave={r => save(skill.name, r)} />
          <button
            onClick={() => update(skill.name, 'success')}
            className={`px-2 py-1 rounded ${
              skill.success ? 'bg-green-600' : 'bg-button'
            }`}
          >
            S
          </button>
          <button
            onClick={() => update(skill.name, 'failure')}
            className={`px-2 py-1 rounded ${
              skill.failure ? 'bg-red-600' : 'bg-button'
            }`}
          >
            F
          </button>
          <button
            onClick={() => improve(skill.name)}
            className="px-2 py-1 bg-button rounded"
          >
            Improve
          </button>
        </div>
      ))}
    </div>
  )
}
export default SkillList
