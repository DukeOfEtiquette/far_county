import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import useLoreState from '@src/hooks/useLoreState';
import LoreHeading from './LoreHeading';
import LoreInput from './LoreInput';
import LoreItems from './LoreItems';

interface Props {
  lore: string[];
  onChange: (lore: string[]) => void;
  theme: Theme;
}

const LoreSelector: FC<Props> = ({ lore, onChange, theme }) => {
  const { loreInput, setLoreInput, addLore, removeLore } = useLoreState(
    lore,
    onChange,
  );

  return (
    <div className="space-y-2 border rounded p-2">
      <LoreHeading theme={theme} />
      <LoreInput
        value={loreInput}
        onChange={setLoreInput}
        addLore={addLore}
        theme={theme}
      />
      <LoreItems items={lore} remove={removeLore} theme={theme} />
    </div>
  );
};

export default LoreSelector;
