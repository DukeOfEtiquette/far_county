import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import CharacterSheet from './CharacterSheet'
import type { Character } from '../types'

afterEach(() => {
  cleanup()
})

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
  hp: 10,
  dodge: 2,
  guard: 1
}

test('increments sessions count', () => {
  const onUpdate = jest.fn()
  render(<CharacterSheet character={character} onUpdate={onUpdate} />)
  fireEvent.click(screen.getByText('+1'))
  expect(onUpdate).toHaveBeenCalledWith({ ...character, sessions: 1 })
})
