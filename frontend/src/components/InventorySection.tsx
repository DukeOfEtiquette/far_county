import type { FC } from 'react';
import InventoryHeading from './InventoryHeading';
import InventoryItems from './InventoryItems';
import type { InventoryItem } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';

interface Props {
  items: InventoryItem[];
  count: number;
  remove: (idx: number) => void;
  toggleLow: (idx: number) => void;
  theme: Theme;
}

const InventorySection: FC<Props> = ({
  items,
  count,
  remove,
  toggleLow,
  theme,
}) => {
  const borderColor = count > MAX_INVENTORY_ITEMS ? 'border-red-500' : '';
  return (
    <div className={`space-y-2 border rounded p-2 ${borderColor}`}>
      <InventoryHeading count={count} theme={theme} />
      <InventoryItems
        items={items}
        remove={remove}
        toggleLow={toggleLow}
        theme={theme}
      />
    </div>
  );
};

export default InventorySection;
