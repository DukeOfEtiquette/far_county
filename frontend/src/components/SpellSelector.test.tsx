import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import SpellSelector from './SpellSelector'
import { SPELLS } from '../constants/spells'

afterEach(() => cleanup())

test('adds a spell', () => {
  const onChange = jest.fn()
  render(<SpellSelector spells={[]} onChange={onChange} />)
  fireEvent.click(screen.getByText('Add'))
  expect(onChange).toHaveBeenCalledWith([SPELLS[0].name])
  const container = screen.getByText('Add').parentElement?.parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})

test('removes a spell', () => {
  const onChange = jest.fn()
  render(<SpellSelector spells={[SPELLS[0].name]} onChange={onChange} />)
  fireEvent.click(screen.getByText('x'))
  expect(onChange).toHaveBeenCalledWith([])
  const container = screen.getByText('x').parentElement?.parentElement?.parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})
