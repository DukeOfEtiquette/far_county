import { classes } from '@src/constants/defaultData';
import type { InventoryItem } from '@src/types';
import { CREATE_FORM_KEY } from '@src/constants/storageKeys';

export interface CreateFormState {
  name: string;
  clsName: string;
  chosen: Record<string, number>;
  loreInput: string;
  lore: string[];
  spells: string[];
  inventory: InventoryItem[];
  improvements: string[];
}

const emptyState = (): CreateFormState => ({
  name: '',
  clsName: classes[0].name,
  chosen: {},
  loreInput: '',
  lore: [],
  spells: [],
  inventory: [],
  improvements: [],
});

export const loadCreateFormState = (): CreateFormState => {
  const raw = localStorage.getItem(CREATE_FORM_KEY);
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
      improvements: parsed.improvements ?? [],
    };
  } catch (err) {
    console.error('Failed to parse create form from localStorage:', err);
    localStorage.removeItem(CREATE_FORM_KEY);
    return emptyState();
  }
};

export const saveCreateFormState = (state: CreateFormState) => {
  localStorage.setItem(CREATE_FORM_KEY, JSON.stringify(state));
};

export const clearCreateFormState = () => {
  localStorage.removeItem(CREATE_FORM_KEY);
};
