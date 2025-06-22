import { render, screen, cleanup } from '@testing-library/react'
import SpellList from './SpellList'

afterEach(() => cleanup())

describe('SpellList', () => {
  it('renders a list of spells', () => {
    render(<SpellList spells={['Acid Spray']} />)
    expect(screen.getByText('Spells')).toBeInTheDocument()
    expect(screen.getByText(/Acid Spray/)).toBeInTheDocument()
    const container = screen.getByText('Spells').parentElement
    expect(container).toHaveAttribute('data-theme', 'dark')
  })

  it('shows None when empty', () => {
    render(<SpellList spells={[]} />)
    expect(screen.getByText('None')).toBeInTheDocument()
    const container = screen.getByText('None').parentElement
    expect(container).toHaveAttribute('data-theme', 'dark')
  })
})
