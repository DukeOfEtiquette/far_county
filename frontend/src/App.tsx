import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useTheme } from './ThemeContext'
import CharactersPage from './components/CharactersPage'
import CreatePage from './components/CreatePage'
import Navbar from './components/Navbar'
import RulesPage from './components/RulesPage'
import ClassesPage from './components/ClassesPage'
import { Character } from './types'
import { loadCharacters, saveCharacters } from './utils/storage'
import { APP_VERSION } from './constants/version'

function App() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)
  const { cycleTheme } = useTheme()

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
      <div className="min-h-screen p-4 bg-main">
        <header
          className="text-main font-bold text-2xl mb-4 cursor-pointer"
          onClick={cycleTheme}
        >
          Far County Character Manager v{APP_VERSION}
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
