import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { buttonClasses } from '@src/theme/styles';
import { deleteClasses } from '@src/theme/classes';

interface Props {
  onRandom: () => void;
  onClear: () => void;
  theme: Theme;
}

const OptionsButtons: FC<Props> = ({ onRandom, onClear, theme }) => (
  <div className="flex gap-2">
    <button
      onClick={onRandom}
      className={`flex-1 px-4 py-2 rounded ${buttonClasses[theme]}`}
    >
      Random
    </button>
    <button
      onClick={onClear}
      className={`flex-1 px-4 py-2 rounded text-white ${deleteClasses[theme]}`}
    >
      Clear
    </button>
  </div>
);

export default OptionsButtons;
