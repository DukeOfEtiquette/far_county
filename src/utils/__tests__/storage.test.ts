import { beforeEach, describe, expect, test } from 'vitest'
import { loadCharacters } from '../storage'

describe('loadCharacters', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  test('returns empty array when storage empty', () => {
    expect(loadCharacters()).toEqual([])
  })

  test('handles invalid JSON gracefully', () => {
    localStorage.setItem('farcounty-characters', 'not-json')
    expect(loadCharacters()).toEqual([])
  })

  test('parses stored characters', () => {
    const data = [
      {
        id: '1',
        name: 'Hero',
        class: 'Mage',
        level: 1,
        skills: [],
        abilities: [],
        inventory: [],
        spells: []
      }
    ]
    localStorage.setItem('farcounty-characters', JSON.stringify(data))
    const result = loadCharacters()
    expect(result).toHaveLength(1)
    expect(result[0].class).toEqual({
      name: 'Mage',
      skillBonuses: {},
      abilities: [],
      inventory: [],
      spells: []
    })
  })
})
