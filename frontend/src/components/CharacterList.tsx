import React from 'react'
import { Character } from '../types'
import useTheme from '../hooks/useTheme'

interface Props {
  characters: Character[]
  activeId: string | null
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}

const CharacterList: React.FC<Props> = ({ characters, activeId, onSelect, onDelete }) => {
  const { theme } = useTheme()
  return (
    <div className="space-y-2" data-theme={theme}>
      {characters.map(c => (
        <div key={c.id} className="flex">
          <button
            onClick={() => onSelect(c.id)}
            className={`flex-1 text-left p-2 rounded-l-lg ${
              activeId === c.id
                ? 'bg-gold-500 text-charred'
                : 'bg-charred text-amberlite'
            }`}
          >
            {c.name} (Lvl {c.level} {c.class.name} – Sessions {c.sessions})
          </button>
          <button
            onClick={() => onDelete(c.id)}
            className="px-2 bg-red-500 dark:bg-red-600 text-white rounded-r-lg"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}

export default CharacterList
