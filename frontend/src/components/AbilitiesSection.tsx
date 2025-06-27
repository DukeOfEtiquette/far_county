import type { FC } from 'react';
import SelectedAbilities from './SelectedAbilities';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  abilities: string[];
  remove: (name: string) => void;
  theme: Theme;
}

const AbilitiesSection: FC<Props> = ({ abilities, remove, theme }) => (
  <div className="space-y-2 border rounded p-2">
    <h3 className={`font-bold ${textClasses[theme]}`}>Abilities</h3>
    <SelectedAbilities abilities={abilities} remove={remove} theme={theme} />
  </div>
);

export default AbilitiesSection;
