import { render, screen, cleanup } from '@testing-library/react'
import LoreList from './LoreList'

afterEach(() => cleanup())

describe('LoreList', () => {
  it('renders lore items', () => {
    render(<LoreList lore={['Story']} />)
    expect(screen.getByText('Lore')).toBeInTheDocument()
    expect(screen.getByText('Story')).toBeInTheDocument()
    const container = screen.getByText('Lore').parentElement
    expect(container).toHaveAttribute('data-theme', 'dark')
  })

  it('shows None when empty', () => {
    render(<LoreList lore={[]} />)
    expect(screen.getByText('None')).toBeInTheDocument()
    const container = screen.getByText('None').parentElement
    expect(container).toHaveAttribute('data-theme', 'dark')
  })
})
