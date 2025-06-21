import React, { useState } from 'react'
import type { Character } from '../types'

interface Props {
  character: Character
  onUpdate: (c: Character) => void
}

const roll = (s: number) => Math.floor(Math.random() * s) + 1

const SkillList: React.FC<Props> = ({ character, onUpdate }) => {
  const [editing, setEditing] = useState<{ name: string; value: string } | null>(
    null
  )

  const saveRating = (name: string, original: number) => {
    if (!editing) return
    const trimmed = editing.value.trim()
    const rating = trimmed === '' ? original : parseInt(trimmed, 10)
    const skills = character.skills.map(s =>
      s.name === name ? { ...s, rating } : s
    )
    onUpdate({ ...character, skills })
    setEditing(null)
  }
  const updateSkill = (name: string, field: 'success' | 'failure') => {
    const skills = character.skills.map(s =>
      s.name === name ? { ...s, [field]: !s[field] } : s
    )
    onUpdate({ ...character, skills })
  }

  const improveSkill = (name: string) => {
    const skills = character.skills.map(s => {
      if (s.name !== name || !(s.success && s.failure)) return s
      const test = roll(100)
      if (test > s.rating && s.rating < 90) {
        const gain = roll(5)
        return { ...s, rating: Math.min(90, s.rating + gain), success: false, failure: false }
      }
      return { ...s, success: false, failure: false }
    })
    onUpdate({ ...character, skills })
  }

  return (
    <div className="space-y-2">
      {character.skills.map(skill => (
        <div
          key={skill.name}
          className="flex items-center justify-between bg-slate-700 p-2 rounded-lg"
        >
          <span className="text-gray-100 w-32">{skill.name}</span>
          {editing && editing.name === skill.name ? (
            <input
              className="w-12 text-center rounded"
              value={editing.value}
              autoFocus
              onChange={e =>
                setEditing({ name: skill.name, value: e.target.value })
              }
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  ;(e.target as HTMLInputElement).blur()
                }
              }}
              onBlur={() => saveRating(skill.name, skill.rating)}
            />
          ) : (
            <span
              className="text-teal-300 w-12 text-center cursor-pointer"
              onClick={() =>
                setEditing({ name: skill.name, value: String(skill.rating) })
              }
            >
              {skill.rating}%
            </span>
          )}
          <button
            onClick={() => updateSkill(skill.name, 'success')}
            className={`px-2 py-1 rounded ${
              skill.success ? 'bg-green-600' : 'bg-indigo-700'
            }`}
          >
            S
          </button>
          <button
            onClick={() => updateSkill(skill.name, 'failure')}
            className={`px-2 py-1 rounded ${
              skill.failure ? 'bg-red-600' : 'bg-indigo-700'
            }`}
          >
            F
          </button>
          <button
            onClick={() => improveSkill(skill.name)}
            className="px-2 py-1 bg-indigo-600 rounded"
          >
            Improve
          </button>
        </div>
      ))}
    </div>
  )
}

export default SkillList
