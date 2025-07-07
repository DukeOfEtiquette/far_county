import { Character } from '@src/types';
import { roll } from '@src/utils/random';
import { applyDerivedStats } from '@src/utils/derivedStats';

export const useSkillImprovement = (
  character: Character,
  onUpdate: (c: Character) => void,
) => {
  const update = (name: string, field: 'success' | 'failure') => {
    const skills = character.skills.map((s) =>
      s.name === name ? { ...s, [field]: !s[field] } : s,
    );
    onUpdate({ ...character, skills });
  };

  const improve = (name: string) => {
    let updated = false;
    const skills = character.skills.map((s) => {
      if (s.name !== name || !(s.success && s.failure)) return s;
      updated = true;
      if (s.rating >= 90) return { ...s, success: false, failure: false };
      const gain = roll(5);
      return {
        ...s,
        rating: Math.min(90, s.rating + gain),
        success: false,
        failure: false,
      };
    });
    if (updated) {
      onUpdate(applyDerivedStats({ ...character, skills }));
    }
  };

  return { update, improve };
};
