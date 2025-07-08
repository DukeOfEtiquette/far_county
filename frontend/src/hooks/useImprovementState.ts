import { useState, useEffect } from 'react';
import type { Improvement } from '@src/types';
import type { ImprovementInfo } from '@src/types/improvementInfo';

export default function useImprovementState(
  improvements: Improvement[],
  onChange: (improvements: Improvement[]) => void,
  options: ImprovementInfo[],
) {
  const [choice, setChoice] = useState(options[0]?.name ?? '');

  useEffect(() => {
    setChoice(options[0]?.name ?? '');
  }, [options]);

  const add = () => {
    if (!choice) return;
    const info = options.find((o) => o.name === choice);
    if (!info) return;
    if (
      info.name === 'Cheat Death' &&
      improvements.some((i) => i.name === 'Cheat Death' && i.state === 'active')
    ) {
      return;
    }
    onChange([
      {
        name: info.name,
        description: info.description,
        state: info.type === 'permanent' ? 'permanent' : 'active',
      },
      ...improvements,
    ]);
  };

  const remove = (idx: number) => {
    onChange(improvements.filter((_, i) => i !== idx));
  };

  const toggleUsed = (idx: number) => {
    const imp = improvements[idx];
    if (!imp || imp.state === 'permanent') return;
    const newState = imp.state === 'active' ? 'used' : 'active';
    if (
      imp.name === 'Cheat Death' &&
      newState === 'active' &&
      improvements.some(
        (i, n) => i.name === 'Cheat Death' && i.state === 'active' && n !== idx,
      )
    ) {
      return;
    }
    const updated = [...improvements];
    updated[idx] = { ...imp, state: newState };
    onChange(updated);
  };

  return { choice, setChoice, add, remove, toggleUsed };
}
