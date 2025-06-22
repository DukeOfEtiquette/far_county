import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import Randomizer from './Randomizer'

afterEach(() => cleanup())

test('buttons trigger callbacks and have theme', () => {
  const onRandom = jest.fn()
  const onCreate = jest.fn()
  render(<Randomizer onRandom={onRandom} onCreate={onCreate} />)
  fireEvent.click(screen.getByText('Random'))
  fireEvent.click(screen.getByText('Create'))
  expect(onRandom).toHaveBeenCalled()
  expect(onCreate).toHaveBeenCalled()
  const container = screen.getByText('Random').parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})
