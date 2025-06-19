import { Character } from '../types/character'

interface Props {
  characters: Character[]
  activeId: string | null
  onSelect: (id: string) => void
}

export default function CharacterList({ characters, activeId, onSelect }: Props) {
  return (
    <div className="space-y-2">
      {characters.map(c => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={`w-full text-left p-2 rounded-lg ${activeId === c.id ? 'bg-gold-500 text-slate-900' : 'glass-card text-slate-200'}`}
        >
          {c.name}
        </button>
      ))}
    </div>
  )
}
