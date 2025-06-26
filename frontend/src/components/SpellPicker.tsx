import type { FC } from 'react';
import { SPELLS } from '../constants/spells';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

interface Props {
  choice: string;
  setChoice: (c: string) => void;
  add: () => void;
  theme: Theme;
}

const SpellPicker: FC<Props> = ({ choice, setChoice, add, theme }) => (
  <div className="flex flex-wrap items-center gap-2 w-full border border-gray-300 rounded p-2">
    <button
      onClick={add}
      className={`px-3 py-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
    >
      Add
    </button>
    <select
      data-testid="spell-select"
      className={`flex-1 p-2 rounded ${bgClasses[theme]} ${textClasses[theme]}`}
      value={choice}
      onChange={(e) => setChoice(e.target.value)}
    >
      {SPELLS.map((sp) => (
        <option key={sp.name} value={sp.name}>
          {sp.name}
        </option>
      ))}
    </select>
  </div>
);

export default SpellPicker;
