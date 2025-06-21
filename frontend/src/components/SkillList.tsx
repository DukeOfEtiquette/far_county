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
          className="flex items-center justify-between bg-white dark:bg-slate-700 p-2 rounded-lg"
        >
          <span className="text-slate-900 dark:text-white w-32">{skill.name}</span>
          <SkillRating rating={skill.rating} onSave={r => save(skill.name, r)} />
          <button
            onClick={() => update(skill.name, 'success')}
            className={`px-2 py-1 rounded ${
              skill.success ? 'bg-green-600' : 'bg-slate-300 dark:bg-slate-600'
            } text-slate-900 dark:text-white`}
          >
            S
          </button>
          <button
            onClick={() => update(skill.name, 'failure')}
            className={`px-2 py-1 rounded ${
              skill.failure ? 'bg-red-600' : 'bg-slate-300 dark:bg-slate-600'
            } text-slate-900 dark:text-white`}
          >
            F
          </button>
          <button
            onClick={() => improve(skill.name)}
            className="px-2 py-1 bg-slate-300 dark:bg-slate-500 rounded text-slate-900 dark:text-white"
          >
            Improve
          </button>
        </div>
      ))}
    </div>
  )
}
export default SkillList
