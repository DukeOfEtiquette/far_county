import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  baseStats: Record<string, number>;
  bonuses?: Record<string, number>;
  theme: Theme;
}

const BaseStatList: FC<Props> = ({ baseStats, bonuses = {}, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>
      Base Stats
    </h3>
    {Object.keys(baseStats).length > 0 ? (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {Object.entries(baseStats).map(([name, rating]) => {
          const bonus = bonuses[name] ?? 0;
          const total = rating + bonus;
          const formula = bonus
            ? `${rating} + ${bonus} = ${total}`
            : `${total}`;
          return (
            <li key={name} className="mb-1">
              <span className="cursor-help underline" title={formula}>
                {name}: {total}%
              </span>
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
