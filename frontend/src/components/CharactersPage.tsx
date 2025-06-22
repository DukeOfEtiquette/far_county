import React from 'react'
import CharacterList from './CharacterList'
import CharacterSheet from './CharacterSheet'
import { Character } from '../types'
import useTheme from '../hooks/useTheme'

interface Props {
  characters: Character[]
  activeId: string | null
  onSelect: (id: string) => void
  onUpdate: (c: Character) => void
  onDelete: (id: string) => void
}

const CharactersPage: React.FC<Props> = ({ characters, activeId, onSelect, onUpdate, onDelete }) => {
  const { theme } = useTheme()
  const active = characters.find(c => c.id === activeId) || null

  return (
    <div className="grid md:grid-cols-3 gap-4" data-theme={theme}>
      <div className="md:col-span-1 space-y-4">
        <h2 className="text-xl font-bold text-amberlite">Characters</h2>
        <CharacterList
          characters={characters}
          activeId={activeId}
          onSelect={onSelect}
          onDelete={onDelete}
        />
      </div>
      <div className="md:col-span-2">
        {active ? (
          <CharacterSheet character={active} onUpdate={onUpdate} />
        ) : (
          <p className="text-amberlite">No character selected.</p>
        )}
      </div>
    </div>
  )
}

export default CharactersPage
