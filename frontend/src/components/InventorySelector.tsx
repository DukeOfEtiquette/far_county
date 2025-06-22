import React, { useState } from 'react';
import { COMBAT_TOOLS } from '../constants/combatTools';
import { InventoryItem } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses } from '../theme/styles';
import InventoryItems from './InventoryItems'
import AddItemControls from './AddItemControls'\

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
          {items.map((it, i) => {
            return (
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
            );
          })}
        setText={setText}
        add={add}
        theme={theme}
      />
    </div>
  );
};

export default InventorySelector;
