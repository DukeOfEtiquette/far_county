import { useState } from 'react';
import type { Ability } from '../types';

export default function useAbilityState(
  abilities: Ability[],
  onChange: (abilities: Ability[]) => void,
) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const add = () => {
    const n = name.trim();
    const d = description.trim();
    if (!n || !d) return;
    onChange([...abilities, { name: n, description: d }]);
    setName('');
    setDescription('');
  };

  const remove = (idx: number) => {
    onChange(abilities.filter((_, i) => i !== idx));
  };

  return { name, setName, description, setDescription, add, remove };
}
