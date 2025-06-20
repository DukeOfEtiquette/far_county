import React from 'react'
import type { Ability } from '../types'

interface Props {
  abilities: Ability[]
}

const AbilityList: React.FC<Props> = ({ abilities }) => (
  <div>
    <h3 className="text-lg text-white font-bold mt-4">Abilities</h3>
    {abilities.length > 0 ? (
      <ul className="list-disc list-inside text-white">
        {abilities.map(a => (
          <li key={a.name} className="mb-1">
            <span className="font-semibold">{a.name}</span>: {a.description}
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-white">None</p>
    )}
  </div>
)

export default AbilityList
