export interface CreateFormState {
  name: string
  clsName: string
  chosen: Record<string, number>
  loreInput: string
  lore: string[]
  inventory: import('../types').InventoryItem[]
}

const KEY = 'farcounty-create-form'

export const defaultCreateFormState = (classes: { name: string }[]): CreateFormState => ({
  name: '',
  clsName: classes[0].name,
  chosen: {},
  loreInput: '',
  lore: [],
  inventory: []
})

export const loadCreateForm = (classes: { name: string }[]): CreateFormState => {
  const raw = localStorage.getItem(KEY)
  if (!raw) return defaultCreateFormState(classes)
  try {
    const parsed = JSON.parse(raw)
    return {
      ...defaultCreateFormState(classes),
      ...parsed
    }
  } catch {
    return defaultCreateFormState(classes)
  }
}

export const saveCreateForm = (state: CreateFormState) => {
  localStorage.setItem(KEY, JSON.stringify(state))
}
