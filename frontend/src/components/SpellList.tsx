import React from 'react'
import { SPELLS } from '../constants/spells'

interface Props {
  spells: string[]
}

const SpellList: React.FC<Props> = ({ spells }) => (
  <div>
    <h3 className="text-lg font-bold mt-4 text-slate-900 dark:text-white">Spells</h3>
    {spells.length > 0 ? (
      <ul className="list-disc list-inside text-slate-900 dark:text-white">
        {spells.map(name => {
          const spell = SPELLS.find(s => s.name === name)
          return (
            <li key={name} className="mb-1">
              <span className="font-semibold">{name}</span>
              {spell ? `: ${spell.description}` : null}
            </li>
          )
        })}
      </ul>
    ) : (
      <p className="text-slate-900 dark:text-white">None</p>
    )}
  </div>
)

export default SpellList
