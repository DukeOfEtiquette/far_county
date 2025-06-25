import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  stats: Record<string, number>;
  bonuses?: Record<string, number>;
  theme: Theme;
}

const BaseStatList: FC<Props> = ({ stats, bonuses = {}, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>
      Base Stats
    </h3>
    {Object.keys(stats).length > 0 ? (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {Object.entries(stats).map(([name, base]) => {
          const bonus = bonuses[name] ?? 0;
          const total = base + bonus;
          const formula =
            bonus === 0 ? `${base}%` : `${base}% + ${bonus}% = ${total}%`;
          return (
            <li key={name} className="mb-1">
              <span className="cursor-help" title={formula}>
                {name}
              </span>
              : {total}%
            </li>
          );
        })}
      </ul>
    ) : (
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
);

export default BaseStatList;
