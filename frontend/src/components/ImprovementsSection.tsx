import type { FC } from 'react';
import SelectedImprovements from './SelectedImprovements';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

import type { Improvement } from '@src/types';

interface Props {
  improvements: Improvement[];
  remove: (idx: number) => void;
  theme: Theme;
}

const ImprovementsSection: FC<Props> = ({ improvements, remove, theme }) => (
  <div className="space-y-2 border rounded p-2">
    <h3 className={`font-bold ${textClasses[theme]}`}>Improvements</h3>
    <SelectedImprovements
      improvements={improvements}
      remove={remove}
      theme={theme}
    />
  </div>
);

export default ImprovementsSection;
