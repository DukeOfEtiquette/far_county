import type { Character } from '@src/types';
import { skillBonus } from './skillBonus';

export const applyDerivedStats = (character: Character): Character => {
  const gritRating = character.skills.find((s) => s.name === 'Grit')?.rating;
  const agilityRating = character.skills.find(
    (s) => s.name === 'Agility',
  )?.rating;
  const brawlingRating = character.skills.find(
    (s) => s.name === 'Brawling',
  )?.rating;
  const gritBonus = gritRating === undefined ? 0 : skillBonus(gritRating);
  const agilityBonus =
    agilityRating === undefined ? character.dodge : skillBonus(agilityRating);
  const brawlingBonus =
    brawlingRating === undefined ? character.guard : skillBonus(brawlingRating);
  return {
    ...character,
    hp: 8 + gritBonus + character.sessions,
    dodge: agilityRating === undefined ? character.dodge : agilityBonus,
    guard: brawlingRating === undefined ? character.guard : brawlingBonus,
  };
};
