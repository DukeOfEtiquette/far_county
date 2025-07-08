import { classes } from './defaultData';
import type { ImprovementInfo } from '@src/types';
export const IMPROVEMENTS: ImprovementInfo[] = (() => {
  const map = new Map<string, ImprovementInfo>();
  classes.forEach((cls) => {
    cls.improvements.forEach((ab) => {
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
  map.set('Resilience', {
    name: 'Resilience',
    description: '+1 HP (max 30)',
    classes: [],
  });
  return Array.from(map.values());
})();
