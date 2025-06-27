import type { FC } from 'react';
import SelectedSpells from './SelectedSpells';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  spells: string[];
  remove: (name: string) => void;
  theme: Theme;
}

const SpellsSection: FC<Props> = ({ spells, remove, theme }) => (
  <div className="space-y-2 border rounded p-2">
    <h3 className={`font-bold ${textClasses[theme]}`}>Spells</h3>
    <SelectedSpells spells={spells} remove={remove} theme={theme} />
  </div>
);

export default SpellsSection;
