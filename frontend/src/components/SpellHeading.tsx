import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const SpellHeading: FC<Props> = ({ theme }) => (
  <h3 className={`font-bold ${textClasses[theme]}`}>Spells</h3>
);

export default SpellHeading;
