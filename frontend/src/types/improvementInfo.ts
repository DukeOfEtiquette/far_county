export type ImprovementCategory = 'consumable' | 'permanent';
export interface ImprovementInfo {
  category: ImprovementCategory;
  name: string;
  description: string;
  classes: string[];
}
