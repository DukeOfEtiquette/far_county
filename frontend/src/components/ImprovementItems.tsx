import type { FC } from 'react';
import type { Improvement } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import ImprovementItem from './ImprovementItem';

interface Props {
  improvements: Improvement[];
  remove: (idx: number) => void;
  toggleUsed: (idx: number) => void;
  theme: Theme;
}

const ImprovementItems: FC<Props> = ({
  improvements,
  remove,
  toggleUsed,
  theme,
}) => (
  <>
    {improvements.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {improvements.map((ab, i) => (
          <ImprovementItem
            key={`${ab.name}-${i}`}
            improvement={ab}
            index={i}
            remove={remove}
            toggleUsed={toggleUsed}
            theme={theme}
          />
        ))}
      </ul>
    )}
  </>
);

export default ImprovementItems;
