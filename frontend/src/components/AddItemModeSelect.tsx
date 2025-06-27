import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  mode: 'combat' | 'sundry';
  setMode: (m: 'combat' | 'sundry') => void;
  theme: Theme;
}

const AddItemModeSelect: FC<Props> = ({ mode, setMode, theme }) => (
  <select
    data-testid="mode-select"
    aria-label="Item type"
    className={`p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
    value={mode}
    onChange={(e) => setMode(e.target.value as 'combat' | 'sundry')}
  >
    <option value="combat">Combat Tool</option>
    <option value="sundry">Sundry</option>
  </select>
);

export default AddItemModeSelect;
