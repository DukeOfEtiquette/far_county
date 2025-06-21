import React from 'react'
import { Character } from '../types'

interface Props {
  characters: Character[]
  activeId: string | null
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}

const CharacterList: React.FC<Props> = ({ characters, activeId, onSelect, onDelete }) => (
  <div className="space-y-2">
    {characters.map(c => (
      <div key={c.id} className="flex">
        <button
          onClick={() => onSelect(c.id)}
          className={`flex-1 text-left p-2 rounded-l-lg transition-colors duration-200 ${
            activeId === c.id
              ? 'bg-gold-500 text-slate-900 shadow-lg'
              : 'bg-slate-700 text-white hover:bg-slate-600'
          }`}
        >
          {c.name} (Lvl {c.level} {c.class.name} – Sessions {c.sessions})
        </button>
        <button
          onClick={() => onDelete(c.id)}
          className="px-2 bg-red-600 hover:bg-red-500 text-white rounded-r-lg transition-colors"
        >
          Delete
        </button>
      </div>
    ))}
  </div>
)

export default CharacterList
