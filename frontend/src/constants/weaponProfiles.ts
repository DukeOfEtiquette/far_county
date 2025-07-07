import type { WeaponProfile } from '@src/types';

export const WEAPON_PROFILES: WeaponProfile[] = [
  { name: 'Pair of Pistols', pointBlank: 2, close: 1, distant: 0 },
  { name: 'Rifle', pointBlank: '-', close: 3, distant: 2 },
  { name: 'Shotgun', pointBlank: 4, close: 0, distant: -4 },
  { name: 'Improvised Weapon', pointBlank: 0, close: -2, distant: '-' },
];
