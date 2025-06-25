import type { SkillType } from '../constants/skills';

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
  favoredStatBonuses: Record<string, number>;
  abilities: Ability[];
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
  baseStats: Record<string, number>;
  favoredStatBonuses: Record<string, number>;
  skills: Skill[];
  abilities: Ability[];
  inventory: InventoryItem[];
  spells: string[];
  lore: string[];
  hp: number;
  /** total number of wounds the character has taken */
  wounds: number;
  /** temporary damage accrued in the current encounter */
  damage: number;
  dodge: number;
  guard: number;
}

export interface Ability {
  name: string;
  description: string;
}
