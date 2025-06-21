import { render, screen, cleanup } from '@testing-library/react'
import ClassesPage from './ClassesPage'

afterEach(() => cleanup())

test('renders all class names', () => {
  render(<ClassesPage />)
  expect(screen.getByText('Adventurer')).toBeInTheDocument()
  expect(screen.getByText('Mage')).toBeInTheDocument()
  expect(screen.getByText('Rogue')).toBeInTheDocument()
})
