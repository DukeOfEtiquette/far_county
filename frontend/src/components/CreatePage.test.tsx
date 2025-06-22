const mockNavigate = jest.fn()

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CreatePage from './CreatePage'

afterEach(() => {
  cleanup()
  mockNavigate.mockReset()
})

test('creates character and navigates home', () => {
  const onCreate = jest.fn()
  render(
    <MemoryRouter>
      <CreatePage onCreate={onCreate} />
    </MemoryRouter>
  )

  fireEvent.click(screen.getByText('Random'))
  fireEvent.click(screen.getByText('Create'))

  expect(onCreate).toHaveBeenCalled()
  expect(mockNavigate).toHaveBeenCalledWith('/')
})

test('applies theme classes', () => {
  render(
    <MemoryRouter>
      <CreatePage onCreate={() => {}} />
    </MemoryRouter>
  )
  expect(screen.getByText('Create Character').className).toContain('theme-text')
})
