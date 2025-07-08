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
  return Array.from(map.values());
})();
