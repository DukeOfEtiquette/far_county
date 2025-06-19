import { useState } from 'react'
import Navigation from './components/Navigation'
import CharacterList from './components/CharacterList'
import CharacterForm from './components/CharacterForm'
import CharacterSheet from './components/CharacterSheet'
import { useLocalStorage } from './utils/storage'
import { Character } from './types/character'

export default function App() {
  const [characters, setCharacters] = useLocalStorage<Character[]>('fc_chars', [])
  const [activeId, setActiveId] = useState<string | null>(characters[0]?.id || null)
  const [creating, setCreating] = useState(false)

  const addCharacter = (c: Character) => {
    setCharacters([...characters, c])
    setActiveId(c.id)
  }

  const updateCharacter = (c: Character) => {
    setCharacters(characters.map(ch => (ch.id === c.id ? c : ch)))
  }

  const active = characters.find(c => c.id === activeId) || null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 pt-16 p-4">
      <Navigation onCreate={() => setCreating(true)} />
      {creating && <CharacterForm onCreate={addCharacter} onClose={() => setCreating(false)} />}
      <div className="grid md:grid-cols-4 gap-4 mt-4">
        <div className="md:col-span-1">
          <CharacterList characters={characters} activeId={activeId} onSelect={setActiveId} />
        </div>
        <div className="md:col-span-3">
          {active ? (
            <CharacterSheet character={active} onUpdate={updateCharacter} />
          ) : (
            <p className="text-slate-300">No character selected.</p>
          )}
        </div>
      </div>
    </div>
  )
}
