import { render, screen, cleanup } from '@testing-library/react'
import ClassPicker from './ClassPicker'
import type { CharacterClass } from '../types'

afterEach(() => cleanup())

const classes: CharacterClass[] = [
  { name: 'Adventurer', skillBonuses: {}, abilities: [], inventory: [], spells: [], lore: [] }
]

test('select has theme attribute', () => {
  render(<ClassPicker value="Adventurer" classes={classes} onChange={() => {}} />)
  const select = screen.getByDisplayValue('Adventurer')
  expect(select).toHaveAttribute('data-theme', 'dark')
})
