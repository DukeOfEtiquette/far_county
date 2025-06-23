import type { FC } from 'react';
import type { InventoryItem as Item } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import InventoryItem from './InventoryItem';

interface Props {
  items: Item[];
  remove: (idx: number) => void;
  toggleLow: (idx: number) => void;
  theme: Theme;
}

const InventoryItems: FC<Props> = ({
  items,
  remove,
  toggleLow,
  theme,
}) => (
  <>
    {items.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {items.map((it, i) => (
          <InventoryItem
            key={i}
            item={it}
            index={i}
            remove={remove}
            toggleLow={toggleLow}
            theme={theme}
          />
        ))}
      </ul>
    )}
  </>
);

export default InventoryItems;
