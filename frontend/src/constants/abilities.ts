import { classes } from './defaultData';
import type { AbilityInfo } from '@src/types';

export const ABILITIES: AbilityInfo[] = (() => {
  const map = new Map<string, AbilityInfo>();
  classes.forEach((cls) => {
    cls.abilities.forEach((ab) => {
      const existing = map.get(ab.name);
      if (existing) {
        existing.classes.push(cls.name);
      } else {
        map.set(ab.name, {
          name: ab.name,
          description: ab.description,
          classes: [cls.name],
        });
      }
    });
  });
  return Array.from(map.values());
})();
