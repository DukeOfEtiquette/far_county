import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import InventorySelector from './InventorySelector'
import { COMBAT_TOOLS } from '../constants/combatTools'

afterEach(() => cleanup())

test('adds a combat tool', () => {
  const onChange = jest.fn()
  render(<InventorySelector items={[]} onChange={onChange} />)
  fireEvent.click(screen.getByText('Add'))
  expect(onChange).toHaveBeenCalledWith([COMBAT_TOOLS[0]])
})

test('adds a sundry item', () => {
  const onChange = jest.fn()
  render(<InventorySelector items={[]} onChange={onChange} />)
  fireEvent.change(screen.getByTestId('mode-select'), { target: { value: 'sundry' } })
  fireEvent.change(screen.getByTestId('sundry-input'), { target: { value: 'Rope' } })
  fireEvent.click(screen.getByText('Add'))
  expect(onChange).toHaveBeenCalledWith([{ name: 'Rope', low: false }])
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
})

test('applies theme classes', () => {
  render(<InventorySelector items={[]} onChange={() => {}} />)
  expect(screen.getByText('Inventory (0/10)').className).toContain('theme-text')
})
