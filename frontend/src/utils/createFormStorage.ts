import { classes } from '@src/constants/defaultData';
import { IMPROVEMENTS } from '@src/constants/improvements';
import { BASE_SKILL_NAMES } from '@src/constants/skills';
import type { InventoryItem, Improvement } from '@src/types';
import { CREATE_FORM_KEY } from '@src/constants/storageKeys';

export interface CreateFormState {
  name: string;
  clsName: string;
  chosen: Record<string, number>;
  favoredSkill: string;
  loreInput: string;
  lore: string[];
  spells: string[];
  inventory: InventoryItem[];
  improvements: Improvement[];
}

const emptyState = (): CreateFormState => ({
  name: '',
  clsName: classes[0].name,
  chosen: {},
  favoredSkill: BASE_SKILL_NAMES[0],
  loreInput: '',
  lore: [],
  spells: [],
  inventory: [],
  improvements: [],
});

const parseImprovements = (data: unknown): Improvement[] => {
  if (!Array.isArray(data)) return [];
  return data
    .map((imp): Improvement | null => {
      if (typeof imp === 'string') {
        const info = IMPROVEMENTS.find((a) => a.name === imp);
        return {
          name: imp,
          description: info?.description ?? '',
          state: info?.type === 'permanent' ? 'permanent' : 'active',
        };
      }
      if (imp && typeof imp === 'object' && 'name' in imp) {
        const typed = imp as Partial<Improvement> & { name: string };
        const info = IMPROVEMENTS.find((a) => a.name === typed.name);
        return {
          name: typed.name,
          description: typed.description ?? info?.description ?? '',
          state:
            typed.state ??
            (info?.type === 'permanent' ? 'permanent' : 'active'),
        };
      }
      return null;
    })
    .filter(Boolean) as Improvement[];
};

export const loadCreateFormState = (): CreateFormState => {
  const raw = localStorage.getItem(CREATE_FORM_KEY);
  if (!raw) return emptyState();
  try {
    const parsed = JSON.parse(raw) as Partial<CreateFormState>;
    return {
      name: parsed.name ?? '',
      clsName: parsed.clsName ?? classes[0].name,
      chosen: parsed.chosen ?? {},
      favoredSkill: parsed.favoredSkill ?? BASE_SKILL_NAMES[0],
      loreInput: parsed.loreInput ?? '',
      lore: parsed.lore ?? [],
      spells: parsed.spells ?? [],
      inventory: parsed.inventory ?? [],
      improvements: parseImprovements(parsed.improvements),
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
