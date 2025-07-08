export type ImprovementType = 'permanent' | 'consumable';

export interface ImprovementInfo {
  name: string;
  description: string;
  type: ImprovementType;
  classes: string[];
}
