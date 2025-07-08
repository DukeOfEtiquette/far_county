import type { FC } from 'react';
import type { Improvement } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  improvement: Improvement;
  index: number;
  remove: (idx: number) => void;
  toggleUsed: (idx: number) => void;
  theme: Theme;
}

const ImprovementItem: FC<Props> = ({
  improvement,
  index,
  remove,
  toggleUsed,
  theme,
}) => (
  <li className="mb-1">
    {improvement.state !== 'permanent' && (
      <button
        onClick={() => toggleUsed(index)}
        className={`mr-1 px-1 rounded text-xs ${bgClasses[theme]} ${textClasses[theme]}`}
      >
        {improvement.state === 'active' ? 'Active' : 'Used'}
      </button>
    )}
    <span className="font-semibold">
      {improvement.name}
      {improvement.skill ? ` (${improvement.skill})` : ''}
    </span>
    : {improvement.bonus ? `${improvement.bonus}%` : improvement.description}{' '}
    <button onClick={() => remove(index)} className="ml-1 text-red-500">
      x
    </button>
  </li>
);

export default ImprovementItem;
