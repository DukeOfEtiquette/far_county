import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { buttonClasses } from '../theme/styles';

interface Props {
  onRandom: () => void;
  onCreate: () => void;
  theme: Theme;
}

export const RandomButton: FC<{ onRandom: () => void; theme: Theme }> = ({
  onRandom,
  theme,
}) => (
  <button
    onClick={onRandom}
    className={`px-4 py-2 rounded ${buttonClasses[theme]}`}
  >
    Random
  </button>
);

export const CreateButton: FC<{ onCreate: () => void }> = ({ onCreate }) => (
  <button
    onClick={onCreate}
    className="px-4 py-2 bg-gold-500 rounded text-charred font-bold"
  >
    Create
  </button>
);

const Randomizer: FC<Props> = ({ onRandom, onCreate, theme }) => (
  <div className="flex flex-wrap gap-2">
    <RandomButton onRandom={onRandom} theme={theme} />
    <CreateButton onCreate={onCreate} />
  </div>
);

export default Randomizer;
