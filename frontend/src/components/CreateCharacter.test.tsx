import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import CreateCharacter from './CreateCharacter'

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
  const container = screen.getByText('Create').closest('div')?.parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})

test('form state persists between mounts', () => {
  const { unmount } = render(<CreateCharacter onCreate={() => {}} />)
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Persist' },
  })
  unmount()
  render(<CreateCharacter onCreate={() => {}} />)
  expect(screen.getByPlaceholderText('Name')).toHaveValue('Persist')
  const container = screen.getByText('Random').closest('div')?.parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})

test('form clears after create', () => {
  const onCreate = jest.fn()
  render(<CreateCharacter onCreate={onCreate} />)
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Hero' },
  })
  fireEvent.click(screen.getByText('Create'))
  expect(onCreate).toHaveBeenCalled()
  expect(screen.getByPlaceholderText('Name')).toHaveValue('')
  const container = screen.getByText('Create').closest('div')?.parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})

test('local storage cleared after create', () => {
  const onCreate = jest.fn()
  const { unmount } = render(<CreateCharacter onCreate={onCreate} />)
  fireEvent.change(screen.getByPlaceholderText('Name'), {
    target: { value: 'Hero' },
  })
  const btn = screen.getByText('Create')
  const container = btn.closest('div')?.parentElement
  fireEvent.click(btn)
  unmount()
  expect(onCreate).toHaveBeenCalled()
  expect(localStorage.getItem('farcounty-create-form')).toBe(
    '{"name":"","clsName":"Adventurer","chosen":{},"loreInput":"","lore":[],"spells":[],"inventory":[]}'
  )
  expect(container).toHaveAttribute('data-theme', 'dark')
})
