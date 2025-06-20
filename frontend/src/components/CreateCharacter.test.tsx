import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import CreateCharacter from './CreateCharacter'

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  cleanup()
  localStorage.clear()
})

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

test('form persists across unmounts', () => {
  const { unmount } = render(<CreateCharacter onCreate={jest.fn()} />)
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Bob' }
  })
  unmount()
  render(<CreateCharacter onCreate={jest.fn()} />)
  expect(screen.getByPlaceholderText('Name')).toHaveValue('Bob')
})

test('form clears when create clicked', () => {
  const onCreate = jest.fn()
  const { unmount } = render(<CreateCharacter onCreate={onCreate} />)
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Alice' }
  })
  fireEvent.click(screen.getByText('Create'))
  expect(onCreate).toHaveBeenCalled()
  expect(screen.getByPlaceholderText('Name')).toHaveValue('')
  unmount()
  render(<CreateCharacter onCreate={jest.fn()} />)
  expect(screen.getByPlaceholderText('Name')).toHaveValue('')
})
