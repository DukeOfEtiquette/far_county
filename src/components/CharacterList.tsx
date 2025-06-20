import React from 'react'
import { Character } from '../types'

interface Props {
  characters: Character[]
  activeId: string | null
  onSelect: (id: string) => void
}

const CharacterList: React.FC<Props> = ({ characters, activeId, onSelect }) => (
  <div className="space-y-2">
    {characters.map(c => (
      <button
        key={c.id}
        onClick={() => onSelect(c.id)}
        className={`block w-full text-left p-2 rounded-lg ${
          activeId === c.id ? 'bg-gold-500 text-slate-900' : 'bg-slate-700 text-white'
        }`}
      >
        {c.name} (Lvl {c.level} {c.class.name})
      </button>
    ))}
  </div>
)

export default CharacterList
