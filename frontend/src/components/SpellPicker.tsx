import type { FC } from 'react';
import { SPELLS } from '@src/constants/spells';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  choice: string;
  setChoice: (c: string) => void;
  add: () => void;
  theme: Theme;
}

const SpellPicker: FC<Props> = ({ choice, setChoice, add, theme }) => (
  <div className="flex flex-wrap gap-2">
    <select
      data-testid="spell-select"
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      value={choice}
      onChange={(e) => setChoice(e.target.value)}
    >
      {[...SPELLS]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((sp) => (
          <option key={sp.name} value={sp.name}>
            {sp.name}
          </option>
        ))}
    </select>
    <button
      onClick={add}
      className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
    >
      Add
    </button>
  </div>
);

export default SpellPicker;
