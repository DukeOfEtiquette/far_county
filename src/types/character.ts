export interface Skill {
  name: string
  rating: number
  success: boolean
  failure: boolean
}

export interface CharacterClass {
  name: string
  skillBonuses: Record<string, number>
  abilities: Ability[]
  inventory: string[]
  spells: string[]
  lore: string[]
}

export interface Character {
  id: string
  name: string
  class: CharacterClass
  level: number
  /** number of sessions played with this character */
  sessions: number
  skills: Skill[]
  abilities: Ability[]
  inventory: string[]
  spells: string[]
  lore: string[]
  hp: number
  /** total number of wounds the character has taken */
  wounds: number
  /** temporary damage accrued in the current encounter */
  damage: number
  dodge: number
  guard: number
}

export interface Ability {
  name: string
  description: string
}
