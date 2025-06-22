import { render, screen, cleanup } from '@testing-library/react'
import SpellList from './SpellList'

afterEach(() => cleanup())

describe('SpellList', () => {
  it('renders a list of spells', () => {
    render(<SpellList spells={['Acid Spray']} />)
    expect(screen.getByText('Spells')).toBeInTheDocument()
    expect(screen.getByText(/Acid Spray/)).toBeInTheDocument()
  })

  it('shows None when empty', () => {
    render(<SpellList spells={[]} />)
    expect(screen.getByText('None')).toBeInTheDocument()
  })

  it('applies theme classes', () => {
    render(<SpellList spells={[]} />)
    expect(screen.getByText('Spells').className).toContain('theme-text')
  })
})
