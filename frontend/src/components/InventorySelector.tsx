import React, { useState } from 'react';
import { COMBAT_TOOLS } from '../constants/combatTools';
import { InventoryItem } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import InventoryItems from './InventoryItems';
import AddItemControls from './AddItemControls';

interface Props {
  items: InventoryItem[];
  onChange: (items: InventoryItem[]) => void;
  theme: Theme;
}

const InventorySelector: React.FC<Props> = ({ items, onChange, theme }) => {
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
  return (
    <div className="space-y-2">
      <h3 className={`${textClasses[theme]} font-bold`}>
        Inventory ({items.length}/10)
      </h3>
      <InventoryItems
        items={items}
        remove={remove}
        toggleLow={toggleLow}
        theme={theme}
      />
      <AddItemControls
        mode={mode}
        tool={tool}
        text={text}
        canAdd={items.length < 10}
        setMode={setMode}
        setTool={setTool}
        setText={setText}
        add={add}
        theme={theme}
      />
    </div>
  );
};

export default InventorySelector;
