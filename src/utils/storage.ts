import { Character } from '../types'

const KEY = 'farcounty-characters'

export const loadCharacters = (): Character[] => {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Character[]) : []
  } catch {
    return []
  }
}

export const saveCharacters = (chars: Character[]) => {
  localStorage.setItem(KEY, JSON.stringify(chars))
}
