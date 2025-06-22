import React from 'react'
import CharacterList from './CharacterList'
import CharacterSheet from './CharacterSheet'
import { Character } from '../types'
import { Theme } from '../hooks/useTheme'

interface Props {
  characters: Character[]
  activeId: string | null
  onSelect: (id: string) => void
  onUpdate: (c: Character) => void
  onDelete: (id: string) => void
  theme: Theme
}

const CharactersPage: React.FC<Props> = ({ characters, activeId, onSelect, onUpdate, onDelete, theme }) => {
  const active = characters.find(c => c.id === activeId) || null

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="md:col-span-1 space-y-4">
        <h2 className={`text-xl font-bold ${theme === 'western' ? 'text-amberlite' : theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Characters</h2>
        <CharacterList
          characters={characters}
          activeId={activeId}
          onSelect={onSelect}
          onDelete={onDelete}
          theme={theme}
        />
      </div>
      <div className="md:col-span-2">
        {active ? (
          <CharacterSheet character={active} onUpdate={onUpdate} theme={theme} />
        ) : (
          <p className={`${theme === 'western' ? 'text-amberlite' : theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>No character selected.</p>
        )}
      </div>
    </div>
  )
}

export default CharactersPage
