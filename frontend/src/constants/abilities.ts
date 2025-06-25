import { classes } from './defaultData';
import type { Ability } from '../types';

export interface AbilityEntry extends Ability {
  classes: string[];
}

export const ABILITIES: AbilityEntry[] = [];

classes.forEach((cls) => {
  cls.abilities.forEach((a) => {
    const existing = ABILITIES.find((ab) => ab.name === a.name);
    if (existing) {
      existing.classes.push(cls.name);
    } else {
      ABILITIES.push({ ...a, classes: [cls.name] });
    }
  });
});
