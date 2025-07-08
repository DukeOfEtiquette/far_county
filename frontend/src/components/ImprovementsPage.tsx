import type { FC } from 'react';
import ImprovementsTable from './ImprovementsTable';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
}

const ImprovementsPage: FC<Props> = ({ theme }) => (
  <div className="space-y-2">
    <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
      Improvements
    </h2>
    <ImprovementsTable theme={theme} />
  </div>
);

export default ImprovementsPage;
