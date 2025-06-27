import { baseSkills } from '@src/constants/defaultData';
import { COMBAT_TOOLS } from '@src/constants/combatTools';
import { RANDOM_NAMES, SUNDRY_OPTIONS } from '@src/constants/randomData';
import { SPELLS } from '@src/constants/spells';
import { shuffle } from './random';
import type { InventoryItem } from '@src/types';

export const generateRandomStats = (): Record<string, number> => {
  const s = shuffle(baseSkills);
  const picks: Record<string, number> = {};
  s.slice(0, 2).forEach((k) => (picks[k] = 60));
  s.slice(2, 4).forEach((k) => (picks[k] = 50));
  s.slice(4, 6).forEach((k) => (picks[k] = 40));
  return picks;
};

export const generateRandomOptions = (
  name: string,
): { name: string; inventory: InventoryItem[]; spells: string[] } => {
  let newName = name;
  if (!newName) {
    newName = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
  }
  const tool = COMBAT_TOOLS[Math.floor(Math.random() * COMBAT_TOOLS.length)];
  const count = Math.floor(Math.random() * 6);
  const sundries = shuffle(SUNDRY_OPTIONS)
    .slice(0, count)
    .map((n) => ({ name: n, low: false }));
  const inventory = [tool, ...sundries];
  const spells = shuffle(SPELLS)
    .slice(0, 3)
    .map((s) => s.name);
  return { name: newName, inventory, spells };
};
