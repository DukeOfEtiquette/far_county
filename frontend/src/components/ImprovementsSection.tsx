import type { FC } from 'react';
import ImprovementItems from './ImprovementItems';
import { Theme } from '@src/hooks/useTheme';
import type { Improvement } from '@src/types';
import { textClasses } from '@src/theme/styles';

interface Props {
  improvements: Improvement[];
  remove: (idx: number) => void;
  toggleUsed: (idx: number) => void;
  theme: Theme;
}

const ImprovementsSection: FC<Props> = ({
  improvements,
  remove,
  toggleUsed,
  theme,
}) => (
  <div className="space-y-2 border rounded p-2">
    <h3 className={`font-bold ${textClasses[theme]}`}>Improvements</h3>
    <ImprovementItems
      improvements={improvements}
      remove={remove}
      toggleUsed={toggleUsed}
      theme={theme}
    />
  </div>
);

export default ImprovementsSection;
