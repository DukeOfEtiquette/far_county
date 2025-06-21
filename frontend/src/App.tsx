import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CharactersPage from './components/CharactersPage'
import CreatePage from './components/CreatePage'
import Navbar from './components/Navbar'
import RulesPage from './components/RulesPage'
import ClassesPage from './components/ClassesPage'
import { Character } from './types'
import { loadCharacters, saveCharacters } from './utils/storage'
import { APP_VERSION } from './constants/version'
import useTheme from './hooks/useTheme'

function App() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)
  const { theme, cycle } = useTheme()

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

  const deleteCharacter = (id: string) => {
    setCharacters(prev => {
      const filtered = prev.filter(c => c.id !== id)
      if (activeId === id) setActiveId(filtered[0]?.id ?? null)
      return filtered
    })
  }

  return (
    <BrowserRouter>
      <div
        className={`min-h-screen p-4 ${
          theme === 'light'
            ? 'bg-gray-100 text-slate-900'
            : 'bg-slate-800 text-white'
        }`}
      >
        <header
          onClick={cycle}
          className="flex items-center mb-4 cursor-pointer bg-charred text-gold border-2 border-bronze p-2 rounded-md shadow-occult"
        >
          <img src="/logo.png" alt="Far County Logo" className="h-8 w-8 mr-2" />
          <h1 className="font-display text-2xl tracking-widest">
            Far County Character Manager v{APP_VERSION}
          </h1>
        </header>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <CharactersPage
                characters={characters}
                activeId={activeId}
                onSelect={setActiveId}
                onUpdate={updateCharacter}
                onDelete={deleteCharacter}
              />
            }
          />
          <Route
            path="/create"
            element={<CreatePage onCreate={addCharacter} />}
          />
          <Route path="/rules" element={<RulesPage />} />
          <Route path="/classes" element={<ClassesPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
