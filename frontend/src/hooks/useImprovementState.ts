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
    onChange([
      ...improvements,
      {
        name: info.name,
        description: info.description,
        state: info.type === 'permanent' ? 'permanent' : 'active',
      },
    ]);
  };

  const remove = (idx: number) => {
    onChange(improvements.filter((_, i) => i !== idx));
  };

  return { choice, setChoice, add, remove };
}
