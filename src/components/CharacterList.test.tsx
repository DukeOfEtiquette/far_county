import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import CharacterList from './CharacterList'
import type { Character } from '../types'
import { describe, it, expect, vi, afterEach } from 'vitest'

afterEach(() => {
  cleanup()
})

const characters: Character[] = [
  {
    id: '1',
    name: 'Hero',
    class: { name: 'Adventurer', skillBonuses: {}, abilities: [], inventory: [], spells: [] },
    level: 1,
    skills: [],
    abilities: [],
    inventory: [],
    spells: [],
    hp: 10,
    dodge: 2,
    guard: 1
  },
  {
    id: '2',
    name: 'Mage',
    class: { name: 'Mage', skillBonuses: {}, abilities: [], inventory: [], spells: [] },
    level: 2,
    skills: [],
    abilities: [],
    inventory: [],
    spells: [],
    hp: 8,
    dodge: 1,
    guard: 2
  }
]

describe('CharacterList', () => {
  it('renders characters and highlights active', () => {
    const onSelect = vi.fn()
    render(<CharacterList characters={characters} activeId="1" onSelect={onSelect} />)

    const first = screen.getByText('Hero (Lvl 1 Adventurer)')
    const second = screen.getByText('Mage (Lvl 2 Mage)')

    expect(first.className).toContain('bg-gold-500')
    expect(second.className).toContain('bg-slate-700')
  })

  it('calls onSelect when clicked', () => {
    const onSelect = vi.fn()
    render(<CharacterList characters={characters} activeId={null} onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Mage (Lvl 2 Mage)'))
    expect(onSelect).toHaveBeenCalledWith('2')
  })
})
