import React from 'react'
import type { Ability } from '../types'
import { Theme } from '../hooks/useTheme'

interface Props {
  abilities: Ability[]
  theme: Theme
}

const textClasses: Record<Theme, string> = {
  dark: 'text-white',
  western: 'text-amberlite',
  light: 'text-gray-900',
}

const AbilityList: React.FC<Props> = ({ abilities, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>Abilities</h3>
    {abilities.length > 0 ? (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {abilities.map(a => (
          <li key={a.name} className="mb-1">
            <span className="font-semibold">{a.name}</span>: {a.description}
          </li>
        ))}
      </ul>
    ) : (
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
)

export default AbilityList
