import type { ImprovementCategory } from './improvementInfo';
import type { SkillType } from '@src/constants/skills';
import type { Note } from './note';

export interface Skill {
  name: string;
  type: SkillType;
  rating: number;
  success: boolean;
  failure: boolean;
}

export interface SundryItem {
  name: string;
  low: boolean;
}

export type InventoryItem = string | SundryItem;

export interface CharacterClass {
  name: string;
  skillBonuses: Record<string, number>;
  improvements: Improvement[];
  inventory: InventoryItem[];
  spells: string[];
  lore: string[];
}

export interface Character {
  id: string;
  name: string;
  class: CharacterClass;
  level: number;
  /** number of sessions played with this character */
  sessions: number;
  /** stats before class bonuses are applied */
  baseStats: Record<string, number>;
  skills: Skill[];
  improvements: Improvement[];
  inventory: InventoryItem[];
  spells: string[];
  lore: string[];
  notes: Note[];
  hp: number;
  /** total number of wounds the character has taken */
  wounds: number;
  /** temporary damage accrued in the current encounter */
  damage: number;
  dodge: number;
  guard: number;
}

export interface Improvement {
  state?: 'active' | 'used';
  name: string;
  category: ImprovementCategory;
  description: string;
}
