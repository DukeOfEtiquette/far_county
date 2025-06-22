import React from 'react'
import { SPELLS } from '../constants/spells'
import useTheme from '../hooks/useTheme'

interface Props {
  spells: string[]
}

const SpellList: React.FC<Props> = ({ spells }) => {
  const { theme } = useTheme()
  return (
  <div data-theme={theme}>
    <h3 className="text-lg font-bold mt-4 text-amberlite">Spells</h3>
    {spells.length > 0 ? (
      <ul className="list-disc list-inside text-amberlite">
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
      <p className="text-amberlite">None</p>
    )}
  </div>
  )
}

export default SpellList
