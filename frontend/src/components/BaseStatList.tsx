import type { FC } from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import StatBreakdown from './StatBreakdown';

interface Props {
  stats: Record<string, number>;
  bonuses?: Record<string, number>;
  theme: Theme;
}

const BaseStatList: FC<Props> = ({ stats, bonuses = {}, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>Base Stats</h3>
    {Object.keys(stats).length > 0 ? (
      <ul className="list-none space-y-1">
        {Object.entries(stats).map(([name, base]) => (
          <StatBreakdown
            key={name}
            name={name}
            base={base}
            bonus={bonuses[name]}
            theme={theme}
          />
        ))}
      </ul>
    ) : (
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
);

export default BaseStatList;
