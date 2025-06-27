import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { buttonClasses } from '@src/theme/styles';

interface Props {
  onRandom: () => void;
  onCreate: () => void;
  theme: Theme;
  showRandom?: boolean;
  showCreate?: boolean;
}

const Randomizer: FC<Props> = ({
  onRandom,
  onCreate,
  theme,
  showRandom = true,
  showCreate = true,
}) => (
  <div className="flex flex-wrap gap-2">
    {showRandom && (
      <button
        onClick={onRandom}
        className={`px-4 py-2 rounded ${buttonClasses[theme]}`}
      >
        Random
      </button>
    )}
    {showCreate && (
      <button
        onClick={onCreate}
        className={`px-4 py-2 bg-gold-500 rounded text-charred font-bold${
          showCreate && !showRandom ? ' w-full' : ''
        }`}
      >
        Create
      </button>
    )}
  </div>
);

export default Randomizer;
