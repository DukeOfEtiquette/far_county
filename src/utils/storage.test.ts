import { loadCharacters } from './storage'
import { describe, it, expect, beforeEach } from 'vitest'

describe('storage utilities', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns empty array when nothing stored', () => {
    expect(loadCharacters()).toEqual([])
  })

  it('parses stored characters and fills defaults', () => {
    const raw = [
      {
        id: '1',
        name: 'Hero',
        class: 'Adventurer',
        level: 1,
        skills: [],
        hp: 10,
        dodge: 2,
        guard: 1
      }
    ]
    localStorage.setItem('farcounty-characters', JSON.stringify(raw))
    const result = loadCharacters()
    expect(result).toHaveLength(1)
    expect(result[0].class).toEqual({
      name: 'Adventurer',
      skillBonuses: {},
      abilities: [],
      inventory: [],
      spells: []
    })
    expect(result[0].abilities).toEqual([])
    expect(result[0].inventory).toEqual([])
    expect(result[0].spells).toEqual([])
  })

  it('returns empty array on malformed JSON', () => {
    localStorage.setItem('farcounty-characters', 'not json')
    expect(loadCharacters()).toEqual([])
  })
})
