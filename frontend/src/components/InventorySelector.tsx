import type { FC } from 'react';
import { InventoryItem } from '../types';
import { Theme } from '../hooks/useTheme';
import InventoryItems from './InventoryItems';
import AddItemControls from './AddItemControls';
import InventoryHeading from './InventoryHeading';
import useInventoryState from '../hooks/useInventoryState';
import { MAX_INVENTORY_ITEMS } from '../constants/limits';

interface Props {
  items: InventoryItem[];
  onChange: (items: InventoryItem[]) => void;
  theme: Theme;
}

const InventorySelector: FC<Props> = ({ items, onChange, theme }) => {
  const {
    mode,
    tool,
    text,
    setMode,
    setTool,
    setText,
    add,
    remove,
    toggleLow,
  } = useInventoryState(items, onChange);

  return (
    <div className="space-y-2">
      <InventoryHeading count={items.length} theme={theme} />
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
        canAdd={items.length < MAX_INVENTORY_ITEMS}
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
