import type { FC } from 'react';
import type { InventoryItem as Item } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import InventoryItem from './InventoryItem';

interface Props {
  items: Item[];
  remove: (idx: number) => void;
  toggleLow: (idx: number) => void;
  theme: Theme;
}

const InventoryItems: FC<Props> = ({ items, remove, toggleLow, theme }) => (
  <>
    {items.length > 0 && (
      <ol className={`list-decimal list-inside ${textClasses[theme]}`}>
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
      </ol>
    )}
  </>
);

export default InventoryItems;
