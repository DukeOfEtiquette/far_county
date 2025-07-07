import type { FC } from 'react';
import { InventoryItem } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  items: InventoryItem[];
  theme: Theme;
}

const InventoryList: FC<Props> = ({ items, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>
      Inventory
    </h3>
    {items.length > 0 ? (
      <ol className={`list-decimal list-inside ${textClasses[theme]}`}>
        {items.map((it) => (
          <li key={typeof it === 'string' ? it : it.name}>
            {typeof it === 'string'
              ? it
              : `${it.name}${it.low ? ' (Low)' : ''}`}
          </li>
        ))}
      </ol>
    ) : (
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
);

export default InventoryList;
