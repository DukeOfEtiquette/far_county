import type { FC } from 'react';
import type { Improvement } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  improvements: Improvement[];
  theme: Theme;
}

const ImprovementList: FC<Props> = ({ improvements, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>
      Improvements
    </h3>
    {improvements.length > 0 ? (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {improvements.map((a, i) => (
          <li key={`${a.name}-${i}`} className="mb-1">
            <span className="font-semibold">
              {a.name}
              {a.skill ? ` (${a.skill})` : ''}
            </span>
            : {a.bonus ? `${a.bonus}%` : a.description}
          </li>
        ))}
      </ul>
    ) : (
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
);

export default ImprovementList;
