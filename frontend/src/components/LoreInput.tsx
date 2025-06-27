import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  value: string;
  onChange: (v: string) => void;
  addLore: () => void;
  theme: Theme;
}

const LoreInput: FC<Props> = ({ value, onChange, addLore, theme }) => (
  <div className="flex flex-wrap gap-2">
    <input
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      placeholder="Add lore"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
    <button
      onClick={addLore}
      className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
    >
      Add
    </button>
  </div>
);

export default LoreInput;
