import type { FC } from 'react';
import { InventoryItem } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses } from '../theme/styles';

interface Props {
  items: InventoryItem[];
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
          <li key={i}>
            {typeof it === 'string' ? (
              <>
                {it}{' '}
                <button onClick={() => remove(i)} className="ml-1 text-red-500">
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
                <button onClick={() => remove(i)} className="ml-1 text-red-500">
                  x
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    )}
  </>
);

export default InventoryItems;
