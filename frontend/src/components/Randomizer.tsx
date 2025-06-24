import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { buttonClasses } from '../theme/styles';

interface Props {
  onRandom: () => void;
  onCreate: () => void;
  theme: Theme;
}

const Randomizer: FC<Props> = ({ onRandom, onCreate, theme }) => (
  <div className="flex flex-wrap gap-2">
    <button
      onClick={onRandom}
      className={`px-4 py-2 rounded ${buttonClasses[theme]}`}
    >
      Random
    </button>
    <button
      onClick={onCreate}
      className="px-4 py-2 bg-gold-500 rounded text-charred font-bold"
    >
      Create
    </button>
  </div>
);

export default Randomizer;
