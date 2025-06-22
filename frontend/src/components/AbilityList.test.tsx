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
  })

  it('shows None when empty', () => {
    render(<AbilityList abilities={[]} />)
    expect(screen.getByText('None')).toBeInTheDocument()
  })

  it('applies theme classes', () => {
    render(<AbilityList abilities={[]} />)
    expect(screen.getByText('Abilities').className).toContain('theme-text')
  })
})
