import type { FC } from 'react';
import { getSkillTooltip } from '../getSkillTooltip';

interface Props {
  value: number;
  base: number;
  bonus: number;
}

const StatValue: FC<Props> = ({ value, base, bonus }) => {
  const tooltip = getSkillTooltip(base, bonus, value);
  return (
    <span className="relative group cursor-pointer">
      {value}
      <span
        role="tooltip"
        className="absolute left-0 top-full mt-1 hidden group-hover:block bg-gray-800 text-white text-base rounded p-1 z-10 whitespace-nowrap pointer-events-none"
      >
        {tooltip}
      </span>
    </span>
  );
};

export default StatValue;
