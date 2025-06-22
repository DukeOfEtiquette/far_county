import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import InventorySelector from './InventorySelector'
import { COMBAT_TOOLS } from '../constants/combatTools'

afterEach(() => cleanup())

test('adds a combat tool', () => {
  const onChange = jest.fn()
  render(<InventorySelector items={[]} onChange={onChange} />)
  fireEvent.click(screen.getByText('Add'))
  expect(onChange).toHaveBeenCalledWith([COMBAT_TOOLS[0]])
  const container = screen.getByText('Add').parentElement?.parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})

test('adds a sundry item', () => {
  const onChange = jest.fn()
  render(<InventorySelector items={[]} onChange={onChange} />)
  fireEvent.change(screen.getByTestId('mode-select'), { target: { value: 'sundry' } })
  fireEvent.change(screen.getByTestId('sundry-input'), { target: { value: 'Rope' } })
  fireEvent.click(screen.getByText('Add'))
  expect(onChange).toHaveBeenCalledWith([{ name: 'Rope', low: false }])
  const container = screen.getByText('Add').parentElement?.parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})

test('toggles low status for sundry item', () => {
  const onChange = jest.fn()
  render(
    <InventorySelector
      items={[{ name: 'Torch', low: false }]}
      onChange={onChange}
    />
  )
  fireEvent.click(screen.getByText('Full'))
  expect(onChange).toHaveBeenCalledWith([{ name: 'Torch', low: true }])
  const container = screen.getByText('Full').parentElement?.parentElement?.parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})
