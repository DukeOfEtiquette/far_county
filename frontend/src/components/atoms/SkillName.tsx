import type { FC } from 'react';
import { Theme } from '../../hooks/useTheme';
import { textClasses } from '../../theme/styles';

interface Props {
  name: string;
  showTip: boolean;
  tooltip: string;
  theme: Theme;
  setActiveTip: (name: string | null) => void;
}

const SkillName: FC<Props> = ({
  name,
  showTip,
  tooltip,
  theme,
  setActiveTip,
}) => (
  <span
    className={`${textClasses[theme]} w-32 cursor-pointer relative`}
    onClick={(e) => {
      e.stopPropagation();
      setActiveTip(showTip ? null : name);
    }}
    onMouseEnter={() => setActiveTip(name)}
    onMouseLeave={() => setActiveTip(null)}
  >
    {name}
    <span
      role="tooltip"
      className={`absolute left-0 bottom-full mb-1 ${
        showTip ? 'block' : 'hidden'
      } bg-gray-800 text-white text-base rounded p-1 z-10 whitespace-nowrap pointer-events-none`}
    >
      {tooltip}
    </span>
  </span>
);

export default SkillName;
