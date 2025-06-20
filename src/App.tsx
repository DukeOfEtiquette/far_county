import { useEffect, useState } from 'react'
import CharacterList from './components/CharacterList'
import CharacterSheet from './components/CharacterSheet'
import CreateCharacter from './components/CreateCharacter'
import { Character } from './types'
import { loadCharacters, saveCharacters } from './utils/storage'
import { APP_VERSION } from './constants/version'

function App() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const chars = loadCharacters()
    setCharacters(chars)
    if (chars.length > 0) setActiveId(chars[0].id)
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      saveCharacters(characters)
    }
  }, [characters, loaded])

  const addCharacter = (c: Character) => {
    setCharacters(prev => [...prev, c])
    setActiveId(c.id)
  }

  const updateCharacter = (c: Character) => {
    setCharacters(prev => prev.map(ch => ch.id === c.id ? c : ch))
  }

  const active = characters.find(c => c.id === activeId) || null

  return (
    <div className="min-h-screen p-4 bg-slate-800">
      <header className="text-white font-bold text-2xl mb-4">
        Far County Character Manager v{APP_VERSION}
      </header>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <CreateCharacter onCreate={addCharacter} />
          <h2 className="text-xl text-white font-bold mt-6 mb-2">Characters</h2>
          <CharacterList characters={characters} activeId={activeId} onSelect={setActiveId} />
        </div>
        <div className="md:col-span-2">
          {active ? (
            <CharacterSheet character={active} onUpdate={updateCharacter} />
          ) : (
            <p className="text-white">No character selected.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
