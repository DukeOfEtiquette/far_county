import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import SkillRating from './SkillRating'

afterEach(() => cleanup())

test('shows editing input and saves, with theme', () => {
  const onSave = jest.fn()
  render(<SkillRating rating={10} onSave={onSave} />)
  fireEvent.click(screen.getByText('10%'))
  const input = screen.getByDisplayValue('10')
  expect(input).toHaveAttribute('data-theme', 'dark')
  fireEvent.change(input, { target: { value: '15' } })
  fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })
  expect(onSave).toHaveBeenCalledWith(15)
})
