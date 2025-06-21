import { render, screen, cleanup } from '@testing-library/react'
import ClassesPage from './ClassesPage'

afterEach(() => cleanup())

test('renders class info', () => {
  render(<ClassesPage />)
  expect(screen.getByText('Adventurer')).toBeInTheDocument()
  expect(screen.getByText('Mage')).toBeInTheDocument()
  expect(screen.getByText('Rogue')).toBeInTheDocument()
  // ability from Adventurer class
  expect(screen.getByText('Cheat Death')).toBeInTheDocument()
  // should include the Spells section heading
  expect(screen.getAllByText('Spells').length).toBeGreaterThan(0)
  // classes should not show inventory or lore sections
  expect(screen.queryByText('Inventory')).toBeNull()
  expect(screen.queryByText('Lore')).toBeNull()
})
