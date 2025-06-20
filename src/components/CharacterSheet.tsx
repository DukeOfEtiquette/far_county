import React from 'react'
import { Character } from '../types'

interface Props {
  character: Character
  onUpdate: (c: Character) => void
}

const roll = (sides: number) => Math.floor(Math.random() * sides) + 1

const CharacterSheet: React.FC<Props> = ({ character, onUpdate }) => {
  const updateSkill = (name: string, field: 'success' | 'failure') => {
    const skills = character.skills.map(s =>
      s.name === name ? { ...s, [field]: true } : s
    )
    onUpdate({ ...character, skills })
  }

  const improveSkill = (name: string) => {
    const skills = character.skills.map(s => {
      if (s.name !== name) return s
      if (!(s.success && s.failure)) return s
      const test = roll(100)
      if (test > s.rating && s.rating < 90) {
        const gain = roll(5)
        return { name: s.name, rating: Math.min(90, s.rating + gain), success: false, failure: false }
      }
      return { ...s, success: false, failure: false }
    })
    onUpdate({ ...character, skills })
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl text-white font-bold">
        {character.name} – Level {character.level} {character.class.name}
      </h2>
      <p className="text-white">HP: {character.hp} | Dodge: {character.dodge} | Guard: {character.guard}</p>
      <div className="space-y-2">
        {character.skills.map(skill => (
          <div
            key={skill.name}
            className="flex items-center justify-between bg-slate-700 p-2 rounded-lg"
          >
            <span className="text-white w-32">{skill.name}</span>
            <span className="text-gold-400 w-12 text-center">{skill.rating}%</span>
            <button
              onClick={() => updateSkill(skill.name, 'success')}
              className={`px-2 py-1 rounded ${skill.success ? 'bg-green-600' : 'bg-slate-600'}`}
            >S</button>
            <button
              onClick={() => updateSkill(skill.name, 'failure')}
              className={`px-2 py-1 rounded ${skill.failure ? 'bg-red-600' : 'bg-slate-600'}`}
            >F</button>
            <button
              onClick={() => improveSkill(skill.name)}
              className="px-2 py-1 bg-slate-500 rounded"
            >Improve</button>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg text-white font-bold mt-4">Abilities</h3>
        {character.abilities.length > 0 ? (
          <ul className="list-disc list-inside text-white">
            {character.abilities.map(a => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        ) : (
          <p className="text-white">None</p>
        )}
      </div>

      <div>
        <h3 className="text-lg text-white font-bold mt-4">Inventory</h3>
        {character.inventory.length > 0 ? (
          <ul className="list-disc list-inside text-white">
            {character.inventory.map(i => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        ) : (
          <p className="text-white">None</p>
        )}
      </div>

      <div>
        <h3 className="text-lg text-white font-bold mt-4">Spells</h3>
        {character.spells.length > 0 ? (
          <ul className="list-disc list-inside text-white">
            {character.spells.map(s => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        ) : (
          <p className="text-white">None</p>
        )}
      </div>
    </div>
  )
}

export default CharacterSheet
