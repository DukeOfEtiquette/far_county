import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import type { Improvement } from '@src/types';

interface Props {
  improvements: Improvement[];
  remove: (idx: number) => void;
  theme: Theme;
}

const SelectedImprovements: FC<Props> = ({ improvements, remove, theme }) => (
  <>
    {improvements.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {improvements.map((imp, i) => {
          return (
            <li key={i} className="mb-1">
              {imp.state !== 'permanent' && (
                <span className="mr-1 text-xs">
                  {imp.state === 'used' ? 'Used' : 'Active'}
                </span>
              )}
              <span className="font-semibold">{imp.name}</span>
              {imp.description ? `: ${imp.description}` : ''}{' '}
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
