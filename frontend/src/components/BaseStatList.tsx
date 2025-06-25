import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  stats: Record<string, number>;
  theme: Theme;
}

const BaseStatList: FC<Props> = ({ stats, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>
      Base Stats
    </h3>
    {Object.keys(stats).length > 0 ? (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {Object.entries(stats).map(([name, rating]) => (
          <li key={name} className="mb-1">
            {name}: {rating}%
          </li>
        ))}
      </ul>
    ) : (
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
);

export default BaseStatList;
