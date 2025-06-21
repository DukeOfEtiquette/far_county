import React from 'react'
import { SPELLS } from '../constants/spells'

interface Props {
  spells: string[]
}

const SpellList: React.FC<Props> = ({ spells }) => (
  <div>
    <h3 className="text-lg text-main font-bold mt-4">Spells</h3>
    {spells.length > 0 ? (
      <ul className="list-disc list-inside text-main">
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
      <p className="text-main">None</p>
    )}
  </div>
)

export default SpellList
