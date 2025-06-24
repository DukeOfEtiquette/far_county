import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import SpellTable from './SpellTable';
import { textClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const SpellsPage: FC<Props> = ({ theme }) => (
  <section className="space-y-4">
    <h2 className={`text-xl font-bold ${textClasses[theme]}`}>Spells</h2>
    <SpellTable theme={theme} />
  </section>
);

export default SpellsPage;
