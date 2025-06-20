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
  hp: 8,
  wounds: 0,
  damage: 0,
  dodge: 2,
  guard: 1
}

test('increments sessions count and hp', () => {
  const onUpdate = jest.fn()
  render(<CharacterSheet character={character} onUpdate={onUpdate} />)
  fireEvent.click(screen.getByText('+1'))
  expect(onUpdate).toHaveBeenCalledWith({ ...character, sessions: 1, hp: 9 })
})

test('adds a wound', () => {
  const onUpdate = jest.fn()
  render(<CharacterSheet character={character} onUpdate={onUpdate} />)
  fireEvent.click(screen.getByText('+1 Wound'))
  expect(onUpdate).toHaveBeenCalledWith({ ...character, wounds: 1 })
})

test('adds damage', () => {
  const onUpdate = jest.fn()
  render(<CharacterSheet character={character} onUpdate={onUpdate} />)
  fireEvent.click(screen.getByText('+1 Damage'))
  expect(onUpdate).toHaveBeenCalledWith({ ...character, damage: 1 })
})
