export type RangeBonus = number | '-';

export interface WeaponProfile {
  name: string;
  pointBlank: RangeBonus;
  close: RangeBonus;
  distant: RangeBonus;
}
