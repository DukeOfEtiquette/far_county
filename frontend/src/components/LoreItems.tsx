import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  items: string[];
  remove: (idx: number) => void;
  theme: Theme;
}

const LoreItems: FC<Props> = ({ items, remove, theme }) => (
  <>
    {items.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {items.map((item, i) => (
          <li key={i}>
            {item}{' '}
            <button onClick={() => remove(i)} className="ml-1 text-red-500">
              x
            </button>
          </li>
        ))}
      </ul>
    )}
  </>
);

export default LoreItems;
