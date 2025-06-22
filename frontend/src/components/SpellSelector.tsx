import React, { useState } from 'react'
import { SPELLS } from '../constants/spells'
import useTheme from '../hooks/useTheme'

interface Props {
  spells: string[]
  onChange: (spells: string[]) => void
}

const SpellSelector: React.FC<Props> = ({ spells, onChange }) => {
  const { theme } = useTheme()
  const [choice, setChoice] = useState(SPELLS[0].name)

  const add = () => {
    if (spells.includes(choice)) return
    onChange([...spells, choice])
  }

  const remove = (name: string) => {
    onChange(spells.filter(s => s !== name))
  }

  return (
    <div className="space-y-2" data-theme={theme}>
      <h3 className="font-bold text-amberlite">Spells</h3>
      {spells.length > 0 && (
        <ul className="list-disc list-inside text-amberlite">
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
          className="flex-1 p-2 rounded bg-charred text-amberlite"
          value={choice}
          onChange={e => setChoice(e.target.value)}
        >
          {SPELLS.map(sp => (
            <option key={sp.name} value={sp.name}>
              {sp.name}
            </option>
          ))}
        </select>
        <button onClick={add} className="px-3 py-2 bg-bronze rounded text-amberlite">
          Add
        </button>
      </div>
    </div>
  )
}

export default SpellSelector
