import type { FC } from 'react';
import type { Ability } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  abilities: Ability[];
  remove: (idx: number) => void;
  theme: Theme;
}

const AbilityItems: FC<Props> = ({ abilities, remove, theme }) => (
  <>
    {abilities.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {abilities.map((ab, i) => (
          <li key={ab.name} className="mb-1">
            <span className="font-semibold">{ab.name}</span>: {ab.description}{' '}
            <button onClick={() => remove(i)} className="ml-1 text-red-500">
              x
            </button>
          </li>
        ))}
      </ul>
    )}
  </>
);

export default AbilityItems;
