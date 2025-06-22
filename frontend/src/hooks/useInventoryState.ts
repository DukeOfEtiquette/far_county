import { useState } from 'react';
import { COMBAT_TOOLS } from '../constants/combatTools';
import { InventoryItem } from '../types';

export default function useInventoryState(
  items: InventoryItem[],
  onChange: (items: InventoryItem[]) => void,
) {
  const [mode, setMode] = useState<'combat' | 'sundry'>('combat');
  const [tool, setTool] = useState(COMBAT_TOOLS[0]);
  const [text, setText] = useState('');

  const add = () => {
    if (items.length >= 10) return;
    if (mode === 'combat') {
      onChange([...items, tool]);
    } else {
      const name = text.trim();
      if (!name) return;
      onChange([...items, { name, low: false }]);
      setText('');
    }
  };

  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx));

  const toggleLow = (idx: number) => {
    const item = items[idx];
    if (typeof item === 'string') return;
    const updated = [...items];
    updated[idx] = { ...item, low: !item.low };
    onChange(updated);
  };

  return {
    mode,
    tool,
    text,
    setMode,
    setTool,
    setText,
    add,
    remove,
    toggleLow,
  };
}
