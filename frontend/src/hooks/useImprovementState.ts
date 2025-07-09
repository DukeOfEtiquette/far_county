import { useState, useEffect } from 'react';
import type { Improvement } from '@src/types';
import type { ImprovementInfo } from '@src/types/improvementInfo';

export default function useImprovementState(
  improvements: Improvement[],
  onChange: (improvements: Improvement[]) => void,
  options: ImprovementInfo[],
  skills: string[],
) {
  const [choice, setChoice] = useState(options[0]?.name ?? '');
  const [skillChoice, setSkillChoice] = useState(skills[0] ?? '');

  useEffect(() => {
    setChoice(options[0]?.name ?? '');
  }, [options]);

  const add = () => {
    if (!choice) return;
    const info = options.find((o) => o.name === choice);
    if (!info) return;
    if (
      ['Cheat Death', 'Cheat Danger'].includes(info.name) &&
      improvements.some((i) => i.name === info.name && i.state === 'active')
    ) {
      return;
    }
    if (choice === 'Expertise') {
      const idx = improvements.findIndex(
        (i) => i.name === 'Expertise' && i.skill === skillChoice,
      );
      if (idx >= 0) {
        const updated = [...improvements];
        const current = updated[idx];
        const bonus = Math.min(30, (current.bonus ?? 0) + 10);
        updated[idx] = { ...current, bonus };
        onChange(updated);
      } else {
        onChange([
          {
            name: 'Expertise',
            description: info.description,
            state: 'permanent',
            skill: skillChoice,
            bonus: 10,
          },
          ...improvements,
        ]);
      }
    } else {
      onChange([
        {
          name: info.name,
          description: info.description,
          state: info.type === 'permanent' ? 'permanent' : 'active',
        },
        ...improvements,
      ]);
    }
  };

  const remove = (idx: number) => {
    onChange(improvements.filter((_, i) => i !== idx));
  };

  const toggleUsed = (idx: number) => {
    const imp = improvements[idx];
    if (!imp || imp.state === 'permanent') return;
    const newState = imp.state === 'active' ? 'used' : 'active';
    if (
      ['Cheat Death', 'Cheat Danger'].includes(imp.name) &&
      newState === 'active' &&
      improvements.some(
        (i, n) => i.name === imp.name && i.state === 'active' && n !== idx,
      )
    ) {
      return;
    }
    const updated = [...improvements];
    updated[idx] = { ...imp, state: newState };
    onChange(updated);
  };

  return {
    choice,
    setChoice,
    skillChoice,
    setSkillChoice,
    add,
    remove,
    toggleUsed,
  };
}
