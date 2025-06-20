import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import CreateCharacter from './CreateCharacter'

afterEach(() => cleanup())

test('random button generates a character', () => {
  const onCreate = jest.fn()
  render(<CreateCharacter onCreate={onCreate} />)
  fireEvent.click(screen.getByText('Random'))
  fireEvent.click(screen.getByText('Create'))
  expect(onCreate).toHaveBeenCalled()
  const char = onCreate.mock.calls[0][0]
  expect(char.name).not.toBe('')
  expect(char.inventory.length).toBeGreaterThanOrEqual(1)
  expect(char.inventory.length).toBeLessThanOrEqual(6)
})
