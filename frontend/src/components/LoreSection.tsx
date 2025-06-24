import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses } from '../theme/styles';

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
    <h3 className={`font-bold ${textClasses[theme]}`}>Lore</h3>
    <div className="flex flex-wrap gap-2">
      <input
        className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
        placeholder="Add lore"
        value={loreInput}
        onChange={(e) => onLoreInputChange(e.target.value)}
      />
      <button
        onClick={addLore}
        className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      >
        Add
      </button>
    </div>
    {lore.length > 0 && (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {lore.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
  </div>
);

export default LoreSection;
