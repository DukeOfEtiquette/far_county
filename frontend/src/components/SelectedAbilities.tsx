import type { FC } from 'react';
import { ABILITIES } from '@src/constants/abilities';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  abilities: string[];
  remove: (idx: number) => void;
  theme: Theme;
}

const SelectedAbilities: FC<Props> = ({ abilities, remove, theme }) => (
  <>
    {abilities.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {abilities.map((name, i) => {
          const ab = ABILITIES.find((a) => a.name === name);
          return (
            <li key={i} className="mb-1">
              <span className="font-semibold">{name}</span>
              {ab ? `: ${ab.description}` : ''}{' '}
              <button onClick={() => remove(i)} className="ml-1 text-red-500">
                x
              </button>
            </li>
          );
        })}
      </ul>
    )}
  </>
);

export default SelectedAbilities;
