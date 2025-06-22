import { classes } from '../constants/defaultData';
import type { InventoryItem } from '../types';

export interface CreateFormState {
  name: string;
  clsName: string;
  chosen: Record<string, number>;
  loreInput: string;
  lore: string[];
  spells: string[];
  inventory: InventoryItem[];
}

const KEY = 'farcounty-create-form';

const emptyState = (): CreateFormState => ({
  name: '',
  clsName: classes[0].name,
  chosen: {},
  loreInput: '',
  lore: [],
  spells: [],
  inventory: [],
});

export const loadCreateFormState = (): CreateFormState => {
  const raw = localStorage.getItem(KEY);
  if (!raw) return emptyState();
  try {
    const parsed = JSON.parse(raw) as Partial<CreateFormState>;
    return {
      name: parsed.name ?? '',
      clsName: parsed.clsName ?? classes[0].name,
      chosen: parsed.chosen ?? {},
      loreInput: parsed.loreInput ?? '',
      lore: parsed.lore ?? [],
      spells: parsed.spells ?? [],
      inventory: parsed.inventory ?? [],
    };
  } catch (err) {
    console.error('Failed to parse create form from localStorage:', err);
    localStorage.removeItem(KEY);
    return emptyState();
  }
};

export const saveCreateFormState = (state: CreateFormState) => {
  localStorage.setItem(KEY, JSON.stringify(state));
};

export const clearCreateFormState = () => {
  localStorage.removeItem(KEY);
};
