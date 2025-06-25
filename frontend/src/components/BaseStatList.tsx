import type { FC } from 'react';
import type { Character } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  character: Character;
  theme: Theme;
}

const BaseStatList: FC<Props> = ({ character, theme }) => {
  const names = Object.keys(character.baseStats);
  return (
    <div>
      <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>
        Base Stats
      </h3>
      {names.length > 0 ? (
        <ul className={`list-none space-y-1 ${textClasses[theme]}`}>
          {names.map((name) => {
            const base = character.baseStats[name];
            const bonus = character.class.skillBonuses[name] ?? 0;
            const rating =
              character.skills.find((s) => s.name === name)?.rating ??
              base + bonus;
            const improvement = rating - base - bonus;
            const parts = [base];
            if (bonus) parts.push(bonus);
            if (improvement) parts.push(improvement);
            const tooltip =
              parts.length === 1
                ? `${rating}`
                : `${parts.join(' + ')} = ${rating}`;
            return (
              <li key={name} className="mb-1 relative group">
                {name}: {rating}%
                <span
                  role="tooltip"
                  className="absolute left-0 top-full mt-1 hidden group-hover:block bg-gray-800 text-white text-xs rounded p-1 z-10 whitespace-nowrap"
                >
                  {tooltip}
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
};

export default BaseStatList;
