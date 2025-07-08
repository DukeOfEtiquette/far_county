import type { FC } from 'react';
import type { Improvement } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  improvements: Improvement[];
  remove: (idx: number) => void;
  theme: Theme;
}

const ImprovementItems: FC<Props> = ({ improvements, remove, theme }) => (
  <>
    {improvements.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {improvements.map((ab, i) => (
          <li key={ab.name} className="mb-1">
            <span className="font-semibold">{ab.name}</span>
            {ab.state ? ` (${ab.state})` : ''}: {ab.description}{' '}
            <button onClick={() => remove(i)} className="ml-1 text-red-500">
              x
            </button>
          </li>
        ))}
      </ul>
    )}
  </>
);

export default ImprovementItems;
