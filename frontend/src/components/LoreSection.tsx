import type { FC } from 'react';
import LoreHeading from './LoreHeading';
import LoreList from './LoreList';
import { Theme } from '@src/hooks/useTheme';

interface Props {
  lore: string[];
  theme: Theme;
}

const LoreSection: FC<Props> = ({ lore, theme }) => (
  <div className="space-y-2 border rounded p-2">
    <LoreHeading theme={theme} />
    {lore.length > 0 && <LoreList lore={lore} theme={theme} />}
  </div>
);

export default LoreSection;
