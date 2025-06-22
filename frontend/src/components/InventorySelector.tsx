import React, { useState } from 'react';
import { COMBAT_TOOLS } from '../constants/combatTools';
import { InventoryItem } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses } from '../theme/styles';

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
      {items.length > 0 && (
        <ul className={`list-disc list-inside ${textClasses[theme]}`}>
          {items.map((it, i) => (
            <li key={i}>
              {typeof it === 'string' ? (
                <>
                  {it}{' '}
                  <button
                    onClick={() => remove(i)}
                    className="ml-1 text-red-500"
                  >
                    x
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => toggleLow(i)}
                    className={`mr-1 px-1 rounded text-xs ${bgClasses[theme]} ${textClasses[theme]}`}
                  >
                    {it.low ? 'Low' : 'Full'}
                  </button>
                  {it.name}{' '}
                  <button
                    onClick={() => remove(i)}
                    className="ml-1 text-red-500"
                  >
                    x
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className="flex space-x-2">
        <select
          data-testid="mode-select"
          className={`p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
          value={mode}
          onChange={(e) => setMode(e.target.value as 'combat' | 'sundry')}
        >
          <option value="combat">Combat Tool</option>
          <option value="sundry">Sundry</option>
        </select>
        {mode === 'combat' ? (
          <select
            data-testid="tool-select"
            className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
            value={tool}
            onChange={(e) => setTool(e.target.value)}
          >
            {COMBAT_TOOLS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        ) : (
          <input
            data-testid="sundry-input"
            className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
            placeholder="Sundry item"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        )}
        <button
          onClick={add}
          disabled={items.length >= 10}
          className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]} disabled:opacity-50`}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default InventorySelector;
