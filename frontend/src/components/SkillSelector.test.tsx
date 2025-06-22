import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import SkillSelector from './SkillSelector'

afterEach(() => cleanup())

test('selecting value toggles and has theme', () => {
  const onToggle = jest.fn()
  render(<SkillSelector skills={['Sneak']} selected={{}} onToggle={onToggle} />)
  fireEvent.click(screen.getByText('60'))
  expect(onToggle).toHaveBeenCalledWith('Sneak', 60)
  const container = screen.getByText('Sneak').parentElement
  expect(container?.parentElement).toHaveAttribute('data-theme', 'dark')
})
