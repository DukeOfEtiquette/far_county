import { classes } from './defaultData';
import type { ImprovementInfo } from '@src/types';

const extra: ImprovementInfo[] = [
  {
    name: 'Resilience',
    description: 'Gain +1 HP',
    category: 'permanent',
    classes: [],
  },
];

export const IMPROVEMENTS: ImprovementInfo[] = (() => {
  const map = new Map<string, ImprovementInfo>();
  extra.forEach((i) => map.set(i.name, { ...i }));
  classes.forEach((cls) => {
    cls.improvements.forEach((imp) => {
      const existing = map.get(imp.name);
      if (existing) {
        existing.classes.push(cls.name);
      } else {
        map.set(imp.name, {
          name: imp.name,
          description: imp.description,
          category: imp.category,
          classes: [cls.name],
        });
      }
    });
  });
  return Array.from(map.values());
})();
