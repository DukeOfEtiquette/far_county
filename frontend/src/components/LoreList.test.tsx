import { render, screen, cleanup } from '@testing-library/react'
import LoreList from './LoreList'

afterEach(() => cleanup())

describe('LoreList', () => {
  it('renders lore items', () => {
    render(<LoreList lore={['Story']} />)
    expect(screen.getByText('Lore')).toBeInTheDocument()
    expect(screen.getByText('Story')).toBeInTheDocument()
  })

  it('shows None when empty', () => {
    render(<LoreList lore={[]} />)
    expect(screen.getByText('None')).toBeInTheDocument()
  })

  it('applies theme classes', () => {
    render(<LoreList lore={[]} />)
    expect(screen.getByText('Lore').className).toContain('theme-text')
  })
})
