import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
}

const LoreHeading: FC<Props> = ({ theme }) => (
  <h3 className={`font-bold ${textClasses[theme]}`}>Lore</h3>
);

export default LoreHeading;
