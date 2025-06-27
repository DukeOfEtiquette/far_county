import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import LoreHeading from './LoreHeading';
import LoreInput from './LoreInput';
import LoreList from './LoreList';

interface Props {
  lore: string[];
  loreInput: string;
  onLoreInputChange: (v: string) => void;
  addLore: () => void;
  theme: Theme;
}

const LoreSection: FC<Props> = ({
  lore,
  loreInput,
  onLoreInputChange,
  addLore,
  theme,
}) => (
  <div className="space-y-2">
    <LoreHeading theme={theme} />
    <LoreInput
      value={loreInput}
      onChange={onLoreInputChange}
      addLore={addLore}
      theme={theme}
    />
    {lore.length > 0 && <LoreList lore={lore} theme={theme} />}
  </div>
);

export default LoreSection;
