import type { FC } from 'react';
import { InventoryItem as Item } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  item: Item;
  index: number;
  remove: (idx: number) => void;
  toggleLow: (idx: number) => void;
  theme: Theme;
}

const InventoryItem: FC<Props> = ({
  item,
  index,
  remove,
  toggleLow,
  theme,
}) => (
  <li>
    {typeof item === 'string' ? (
      <>
        {item}{' '}
        <button onClick={() => remove(index)} className="ml-1 text-red-500">
          x
        </button>
      </>
    ) : (
      <>
        <button
          onClick={() => toggleLow(index)}
          className={`mr-1 px-1 rounded text-xs ${bgClasses[theme]} ${textClasses[theme]}`}
        >
          {item.low ? 'Low' : 'Full'}
        </button>
        {item.name}{' '}
        <button onClick={() => remove(index)} className="ml-1 text-red-500">
          x
        </button>
      </>
    )}
  </li>
);

export default InventoryItem;
