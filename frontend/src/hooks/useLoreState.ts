import { useState } from 'react';

export default function useLoreState(
  lore: string[],
  onChange: (lore: string[]) => void,
) {
  const [loreInput, setLoreInput] = useState('');

  const addLore = () => {
    const value = loreInput.trim();
    if (!value) return;
    onChange([...lore, value]);
    setLoreInput('');
  };

  const removeLore = (idx: number) => {
    onChange(lore.filter((_, i) => i !== idx));
  };

  return { loreInput, setLoreInput, addLore, removeLore };
}
