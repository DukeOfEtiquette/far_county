import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { bgClasses, textClasses } from '../theme/styles';

interface Props {
  name: string;
  base: number;
  bonus?: number;
  theme: Theme;
}

const StatBreakdown: FC<Props> = ({ name, base, bonus = 0, theme }) => {
  const total = base + bonus;
  const formula = bonus ? `${base}% + ${bonus}% = ${total}%` : `${base}%`;
  return (
    <li className="relative group">
      <span className={`${textClasses[theme]}`}>{name}: {total}%</span>
      <span
        className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-2 py-1 rounded text-xs hidden group-hover:block ${bgClasses[theme]} ${textClasses[theme]}`}
      >
        {formula}
      </span>
    </li>
  );
};

export default StatBreakdown;
