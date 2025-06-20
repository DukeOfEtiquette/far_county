import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import CharacterList from '../CharacterList'
import { Character } from '../../types'

const baseClass = { name: 'Adventurer', skillBonuses: {}, abilities: [], inventory: [], spells: [] }

const characters: Character[] = [
  {
    id: '1',
    name: 'Alice',
    class: baseClass,
    level: 1,
    skills: [],
    abilities: [],
    inventory: [],
    spells: [],
    hp: 1,
    guard: 1,
    dodge: 1
  },
  {
    id: '2',
    name: 'Bob',
    class: baseClass,
    level: 1,
    skills: [],
    abilities: [],
    inventory: [],
    spells: [],
    hp: 1,
    guard: 1,
    dodge: 1
  }
]

describe('CharacterList', () => {
  test('calls onSelect when a character is clicked', async () => {
    const onSelect = vi.fn()
    const user = userEvent.setup()
    render(<CharacterList characters={characters} activeId="1" onSelect={onSelect} />)
    await user.click(screen.getByText(/Bob/))
    expect(onSelect).toHaveBeenCalledWith('2')
  })

  test('highlights the active character', () => {
    render(<CharacterList characters={characters} activeId="1" onSelect={() => {}} />)
    const activeButton = screen.getAllByText(/Alice/)[0]
    expect(activeButton.className).toMatch(/bg-gold-500/)
  })
})
