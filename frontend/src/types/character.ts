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
  /** bonus applied to a player-chosen Favored Skill at creation */
  favoredSkillBonus?: number;
  improvements: Improvement[];
  /** improvements granted automatically when the class is chosen */
  startingImprovements?: Improvement[];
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
  spellPower: number;
}

export type ImprovementState = 'active' | 'used' | 'permanent';

export interface Improvement {
  name: string;
  description: string;
  state: ImprovementState;
  /** skill affected by this improvement, if applicable */
  skill?: string;
  /** numeric bonus provided by this improvement */
  bonus?: number;
}
