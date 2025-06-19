export interface Skill {
  name: string
  rating: number
  success: boolean
  failure: boolean
}

export interface Character {
  id: string
  name: string
  class: string
  lore: string
  skills: Skill[]
}
