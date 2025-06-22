import { render, screen, cleanup } from '@testing-library/react'
import InventoryList from './InventoryList'
import type { InventoryItem } from '../types'

afterEach(() => cleanup())

test('displays items and has theme', () => {
  const items: InventoryItem[] = ['Rope']
  render(<InventoryList items={items} />)
  expect(screen.getByText('Inventory')).toBeInTheDocument()
  const container = screen.getByText('Inventory').parentElement
  expect(container).toHaveAttribute('data-theme', 'dark')
})
