import { render, screen, cleanup } from '@testing-library/react'
import CharactersPage from './CharactersPage'
import type { Character } from '../types'

afterEach(() => cleanup())

const character: Character = {
  id: '1',
  name: 'Hero',
  class: { name: 'Adventurer', skillBonuses: {}, abilities: [], inventory: [], spells: [], lore: [] },
  level: 1,
  sessions: 0,
  skills: [],
  abilities: [],
  inventory: [],
  spells: [],
  lore: [],
  hp: 8,
  wounds: 0,
  damage: 0,
  dodge: 2,
  guard: 1
}

test('page container has theme attribute', () => {
  render(
    <CharactersPage
      characters={[character]}
      activeId="1"
      onSelect={() => {}}
      onUpdate={() => {}}
      onDelete={() => {}}
    />
  )
  const container = screen.getByText('Characters').parentElement?.parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})
