import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import NameInput from './NameInput'

afterEach(() => cleanup())

test('input reflects value and has theme', () => {
  const handle = jest.fn()
  render(<NameInput value="" onChange={handle} />)
  fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'A' } })
  expect(handle).toHaveBeenCalledWith('A')
  expect(screen.getByPlaceholderText('Name')).toHaveAttribute('data-theme', 'dark')
})
