import type { FC } from 'react';
import AbilitiesTable from './AbilitiesTable';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const AbilitiesPage: FC<Props> = ({ theme }) => (
  <div className="space-y-2">
    <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>
      Abilities
    </h2>
    <AbilitiesTable theme={theme} />
  </div>
);

export default AbilitiesPage;
