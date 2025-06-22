import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import SpellSelector from './SpellSelector'
import { SPELLS } from '../constants/spells'

afterEach(() => cleanup())

test('adds a spell', () => {
  const onChange = jest.fn()
  render(<SpellSelector spells={[]} onChange={onChange} />)
  fireEvent.click(screen.getByText('Add'))
  expect(onChange).toHaveBeenCalledWith([SPELLS[0].name])
})

test('removes a spell', () => {
  const onChange = jest.fn()
  render(<SpellSelector spells={[SPELLS[0].name]} onChange={onChange} />)
  fireEvent.click(screen.getByText('x'))
  expect(onChange).toHaveBeenCalledWith([])
})

test('applies theme classes', () => {
  render(<SpellSelector spells={[]} onChange={() => {}} />)
  expect(screen.getByText('Spells').className).toContain('theme-text')
})
