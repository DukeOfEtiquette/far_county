import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { buttonClasses } from '../theme/styles';

interface Props {
  onClick: () => void;
  theme: Theme;
}

const RandomButton: FC<Props> = ({ onClick, theme }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded ${buttonClasses[theme]}`}
  >
    Random
  </button>
);

export default RandomButton;
