import React, { useState } from 'react'
import { SPELLS } from '../constants/spells'

interface Props {
  spells: string[]
  onChange: (spells: string[]) => void
}

const SpellSelector: React.FC<Props> = ({ spells, onChange }) => {
  const [choice, setChoice] = useState(SPELLS[0].name)

  const add = () => {
    if (spells.includes(choice)) return
    onChange([...spells, choice])
  }

  const remove = (name: string) => {
    onChange(spells.filter(s => s !== name))
  }

  return (
    <div className="space-y-2">
      <h3 className="font-bold text-slate-900 dark:text-white">Spells</h3>
      {spells.length > 0 && (
        <ul className="list-disc list-inside text-slate-900 dark:text-white">
          {spells.map(name => {
            const spell = SPELLS.find(s => s.name === name)
            return (
              <li key={name}>
                <span className="font-semibold">{name}</span>
                {spell ? `: ${spell.description}` : null}{' '}
                <button onClick={() => remove(name)} className="ml-1 text-red-500">
                  x
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <div className="flex space-x-2">
        <select
          data-testid="spell-select"
          className="flex-1 p-2 rounded bg-white text-slate-900 dark:bg-slate-700 dark:text-white"
          value={choice}
          onChange={e => setChoice(e.target.value)}
        >
          {SPELLS.map(sp => (
            <option key={sp.name} value={sp.name}>
              {sp.name}
            </option>
          ))}
        </select>
        <button onClick={add} className="px-3 py-2 bg-slate-300 dark:bg-slate-600 rounded text-slate-900 dark:text-white">
          Add
        </button>
      </div>
    </div>
  )
}

export default SpellSelector
