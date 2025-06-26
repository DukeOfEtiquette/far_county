import type { FC } from 'react';
import { buttonClasses } from '../../theme/styles';
import type { Theme } from '../../hooks/useTheme';

interface Props {
  name: string;
  success: boolean;
  failure: boolean;
  update: (name: string, field: 'success' | 'failure') => void;
  improve: (name: string) => void;
  theme: Theme;
}

const SkillActions: FC<Props> = ({
  name,
  success,
  failure,
  update,
  improve,
  theme,
}) => (
  <>
    <button
      onClick={() => update(name, 'success')}
      className={`px-2 py-1 rounded ${success ? 'bg-green-600' : buttonClasses[theme]}`}
    >
      S
    </button>
    <button
      onClick={() => update(name, 'failure')}
      className={`px-2 py-1 rounded ${failure ? 'bg-red-600' : buttonClasses[theme]}`}
    >
      F
    </button>
    <button
      onClick={() => improve(name)}
      className={`px-2 py-1 rounded ${buttonClasses[theme]}`}
    >
      Improve
    </button>
  </>
);

export default SkillActions;
