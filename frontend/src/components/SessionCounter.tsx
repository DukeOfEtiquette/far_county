import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, buttonClasses } from '@src/theme/styles';

interface Props {
  sessions: number;
  onIncrement: () => void;
  theme: Theme;
}

const SessionCounter: FC<Props> = ({ sessions, onIncrement, theme }) => (
  <div className="flex flex-wrap items-center gap-2">
    <span className={textClasses[theme]}>Sessions: {sessions}</span>
    <button
      onClick={onIncrement}
      className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
    >
      +1
    </button>
  </div>
);

export default SessionCounter;
