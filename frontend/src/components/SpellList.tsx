import React from 'react'
import { SPELLS } from '../constants/spells'

interface Props {
  spells: string[]
}

const SpellList: React.FC<Props> = ({ spells }) => (
  <div>
    <h3 className="text-lg font-bold mt-4 theme-text">Spells</h3>
    {spells.length > 0 ? (
      <ul className="list-disc list-inside theme-text">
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
      <p className="theme-text">None</p>
    )}
  </div>
)

export default SpellList
