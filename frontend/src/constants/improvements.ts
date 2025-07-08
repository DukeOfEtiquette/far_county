import { classes } from './defaultData';
import type { ImprovementInfo } from '@src/types';

const RESILIENCE: ImprovementInfo = {
  name: 'Resilience',
  description: 'Gain +1 HP (maximum 30).',
  type: 'permanent',
  classes: [],
};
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
          type: ab.state === 'permanent' ? 'permanent' : 'consumable',
          classes: [cls.name],
        });
      }
    });
  });
  if (map.has(RESILIENCE.name)) {
    const existing = map.get(RESILIENCE.name)!;
    map.set(RESILIENCE.name, { ...RESILIENCE, classes: existing.classes });
  } else {
    map.set(RESILIENCE.name, RESILIENCE);
  }
  return Array.from(map.values());
})();
