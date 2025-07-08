import type { FC } from 'react';
import { IMPROVEMENTS } from '@src/constants/improvements';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  improvements: string[];
  remove: (idx: number) => void;
  theme: Theme;
}

const SelectedImprovements: FC<Props> = ({ improvements, remove, theme }) => (
  <>
    {improvements.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {improvements.map((name, i) => {
          const ab = IMPROVEMENTS.find((a) => a.name === name);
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

export default SelectedImprovements;
