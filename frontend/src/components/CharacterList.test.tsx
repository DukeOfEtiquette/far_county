import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import CharacterList from './CharacterList'
import type { Character } from '../types'


afterEach(() => {
  cleanup()
})

const characters: Character[] = [
  {
    id: '1',
    name: 'Hero',
    class: { name: 'Adventurer', skillBonuses: {}, abilities: [], inventory: [], spells: [], lore: [] },
    level: 1,
    sessions: 0,
    skills: [],
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
    hp: 10,
    wounds: 0,
    damage: 0,
    dodge: 2,
    guard: 1
  },
  {
    id: '2',
    name: 'Mage',
    class: { name: 'Mage', skillBonuses: {}, abilities: [], inventory: [], spells: [], lore: [] },
    level: 2,
    sessions: 0,
    skills: [],
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
    hp: 8,
    wounds: 0,
    damage: 0,
    dodge: 1,
    guard: 2
  }
]

describe('CharacterList', () => {
  it('renders characters and highlights active', () => {
    const onSelect = jest.fn()
    render(
      <CharacterList
        characters={characters}
        activeId="1"
        onSelect={onSelect}
        onDelete={() => {}}
      />
    )

    const first = screen.getByText('Hero (Lvl 1 Adventurer – Sessions 0)')
    const second = screen.getByText('Mage (Lvl 2 Mage – Sessions 0)')

    expect(first.className).toContain('bg-gold-500')
    expect(second.className).toContain('bg-charred')
    const container = first.parentElement?.parentElement
    expect(container).toHaveAttribute('data-theme', 'dark')
  })

  it('calls onSelect when clicked', () => {
    const onSelect = jest.fn()
    render(
      <CharacterList
        characters={characters}
        activeId={null}
        onSelect={onSelect}
        onDelete={() => {}}
      />
    )
    fireEvent.click(screen.getByText('Mage (Lvl 2 Mage – Sessions 0)'))
    expect(onSelect).toHaveBeenCalledWith('2')
    const container = screen.getByText('Mage (Lvl 2 Mage – Sessions 0)').parentElement?.parentElement
    expect(container).toHaveAttribute('data-theme', 'dark')
  })

  it('calls onDelete when Delete clicked', () => {
    const onDelete = jest.fn()
    render(
      <CharacterList
        characters={characters}
        activeId={null}
        onSelect={() => {}}
        onDelete={onDelete}
      />
    )
    fireEvent.click(screen.getAllByText('Delete')[0])
    expect(onDelete).toHaveBeenCalledWith('1')
    const container = screen.getAllByText('Delete')[0].parentElement?.parentElement
    expect(container).toHaveAttribute('data-theme', 'dark')
  })
})
