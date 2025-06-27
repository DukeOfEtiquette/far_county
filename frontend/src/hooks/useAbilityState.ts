import { useState, useEffect } from 'react';
import type { Ability } from '@src/types';
import type { AbilityInfo } from '@src/types/abilityInfo';

export default function useAbilityState(
  abilities: Ability[],
  onChange: (abilities: Ability[]) => void,
  options: AbilityInfo[],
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
      ...abilities,
      { name: info.name, description: info.description },
    ]);
  };

  const remove = (idx: number) => {
    onChange(abilities.filter((_, i) => i !== idx));
  };

  return { choice, setChoice, add, remove };
}
