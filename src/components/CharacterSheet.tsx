import { Character } from '../types/character'
import { computeHP, computeDodge, computeGuard, processImprovements } from '../utils/character'
import { useState } from 'react'

interface Props {
  character: Character
  onUpdate: (c: Character) => void
}

export default function CharacterSheet({ character, onUpdate }: Props) {
  const [, force] = useState(0)
  const update = () => { onUpdate({ ...character }); force(x => x + 1) }

  const hp = computeHP(character)
  const dodge = computeDodge(character)
  const guard = computeGuard(character)

  const mark = (skillName: string, type: 'success' | 'failure') => {
    const s = character.skills.find(sk => sk.name === skillName)
    if (!s) return
    s[type] = !s[type]
    update()
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white">{character.name}</h2>
      <p className="text-slate-300">Class: {character.class} | Lore: {character.lore}</p>
      <p className="text-slate-300">HP {hp} | Dodge {dodge} | Guard {guard}</p>
      <table className="w-full text-sm text-slate-300">
        <thead>
          <tr>
            <th className="text-left">Skill</th>
            <th>Rating</th>
            <th>✓</th>
            <th>✗</th>
          </tr>
        </thead>
        <tbody>
          {character.skills.map(skill => (
            <tr key={skill.name} className="border-t border-slate-700">
              <td>{skill.name}</td>
              <td className="text-center">{skill.rating}</td>
              <td className="text-center">
                <input type="checkbox" checked={skill.success} onChange={() => mark(skill.name, 'success')} />
              </td>
              <td className="text-center">
                <input type="checkbox" checked={skill.failure} onChange={() => mark(skill.name, 'failure')} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={() => { processImprovements(character); update() }} className="mt-4 px-4 py-2 bg-gold-500 text-slate-900 rounded">Process Improvements</button>
    </div>
  )
}
