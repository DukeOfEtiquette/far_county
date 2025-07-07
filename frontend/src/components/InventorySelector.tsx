import type { FC } from 'react';
import { InventoryItem } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import InventoryItems from './InventoryItems';
import AddItemControls from './AddItemControls';
import InventoryHeading from './InventoryHeading';
import useInventoryState from '@src/hooks/useInventoryState';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';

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

  const borderColor =
    items.length > MAX_INVENTORY_ITEMS ? 'border-red-500' : '';

  return (
    <div className={`space-y-2 border rounded p-2 ${borderColor}`}>
      <InventoryHeading count={items.length} theme={theme} />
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
      <InventoryItems
        items={items}
        remove={remove}
        toggleLow={toggleLow}
        theme={theme}
      />
    </div>
  );
};

export default InventorySelector;
