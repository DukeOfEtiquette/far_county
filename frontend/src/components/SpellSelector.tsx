import React, { useState } from 'react'
import { SPELLS } from '../constants/spells'
import type { Spell } from '../types'

interface Props { spells: Spell[]; onChange: (s: Spell[]) => void }

const SpellSelector: React.FC<Props> = ({ spells, onChange }) => {
  const [selected, setSelected] = useState(SPELLS[0].name)

  const add = () => {
    const spell = SPELLS.find(s => s.name === selected)
    if (!spell) return
    if (spells.some(s => s.name === spell.name)) return
    onChange([...spells, spell])
  }

  const remove = (name: string) =>
    onChange(spells.filter(s => s.name !== name))

  return (
    <div className="space-y-2">
      <h3 className="text-white font-bold">Spells ({spells.length})</h3>
      {spells.length > 0 && (
        <ul className="list-disc list-inside text-white">
          {spells.map(s => (
            <li key={s.name}>
              {s.name}{' '}
              <button onClick={() => remove(s.name)} className="ml-1 text-red-500">
                x
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex space-x-2">
        <select
          className="flex-1 p-2 rounded bg-slate-700 text-white"
          value={selected}
          onChange={e => setSelected(e.target.value)}
        >
          {SPELLS.map(s => (
            <option key={s.name}>{s.name}</option>
          ))}
        </select>
        <button onClick={add} className="px-3 py-2 bg-slate-600 rounded text-white">
          Add
        </button>
      </div>
    </div>
  )
}

export default SpellSelector
