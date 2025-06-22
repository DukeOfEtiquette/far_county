import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import LoreSection from './LoreSection'

afterEach(() => cleanup())

test('adds lore item and has theme', () => {
  const addLore = jest.fn()
  render(
    <LoreSection lore={[]} loreInput="" onLoreInputChange={() => {}} addLore={addLore} />
  )
  fireEvent.click(screen.getByText('Add'))
  expect(addLore).toHaveBeenCalled()
  const container = screen.getByText('Lore').parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})
