export interface Skill {
  name: string
  rating: number
  success: boolean
  failure: boolean
}

export interface CharacterClass {
  name: string
  skillBonuses: Record<string, number>
  abilities: string[]
  inventory: string[]
  spells: string[]
}

export interface Character {
  id: string
  name: string
  class: CharacterClass
  level: number
  skills: Skill[]
  abilities: string[]
  inventory: string[]
  spells: string[]
  hp: number
  dodge: number
  guard: number
}
