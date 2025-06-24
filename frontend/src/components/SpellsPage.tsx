import type { FC } from 'react';
import SpellTable from './SpellTable';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const SpellsPage: FC<Props> = ({ theme }) => (
  <div className="space-y-2">
    <h2 className={`text-xl font-bold mb-2 ${textClasses[theme]}`}>Spells</h2>
    <SpellTable theme={theme} />
  </div>
);

export default SpellsPage;
