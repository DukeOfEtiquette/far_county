import { render, screen, cleanup } from '@testing-library/react'
import AbilityList from './AbilityList'
import type { Ability } from '../types'

afterEach(() => cleanup())

describe('AbilityList', () => {
  it('renders a list of abilities', () => {
    const abilities: Ability[] = [
      { name: 'Test', description: 'Desc' }
    ]
    render(<AbilityList abilities={abilities} />)
    expect(screen.getByText('Abilities')).toBeInTheDocument()
    expect(screen.getByText('Test')).toBeInTheDocument()
    expect(screen.getByText(/Desc/)).toBeInTheDocument()
    const container = screen.getByText('Abilities').parentElement
    expect(container).toHaveAttribute('data-theme', 'dark')
  })

  it('shows None when empty', () => {
    render(<AbilityList abilities={[]} />)
    expect(screen.getByText('None')).toBeInTheDocument()
    const container = screen.getByText('None').parentElement
    expect(container).toHaveAttribute('data-theme', 'dark')
  })
})
