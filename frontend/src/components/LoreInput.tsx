import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

interface Props {
  value: string;
  onChange: (v: string) => void;
  addLore: () => void;
  theme: Theme;
}

const LoreInput: FC<Props> = ({ value, onChange, addLore, theme }) => (
  <div className="flex flex-wrap items-center gap-2 w-full border border-gray-300 rounded p-2">
    <button
      onClick={addLore}
      className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
    >
      Add
    </button>
    <input
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      placeholder="Add lore"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default LoreInput;
