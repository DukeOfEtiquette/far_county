import React from 'react'
import { SPELLS } from '../constants/spells'
import { Theme } from '../hooks/useTheme'

interface Props {
  spells: string[]
  theme: Theme
}

const textClasses: Record<Theme, string> = {
  dark: 'text-white',
  western: 'text-amberlite',
  light: 'text-gray-900',
}

const SpellList: React.FC<Props> = ({ spells, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>Spells</h3>
    {spells.length > 0 ? (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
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
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
)

export default SpellList
