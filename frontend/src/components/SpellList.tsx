import React from 'react'
import type { Spell } from '../types'

interface Props {
  spells: Spell[]
}

const SpellList: React.FC<Props> = ({ spells }) => (
  <div>
    <h3 className="text-lg text-white font-bold mt-4">Spells</h3>
    {spells.length > 0 ? (
      <ul className="list-disc list-inside text-white">
        {spells.map(s => (
          <li key={s.name}>
            <span className="font-bold">{s.name}:</span> {s.description}
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-white">None</p>
    )}
  </div>
)

export default SpellList
