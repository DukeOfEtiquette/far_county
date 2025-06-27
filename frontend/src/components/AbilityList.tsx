import type { FC } from 'react';
import type { Ability } from '@src/types';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  abilities: Ability[];
  theme: Theme;
}

const AbilityList: FC<Props> = ({ abilities, theme }) => (
  <div>
    <h3 className={`text-lg font-bold mt-4 ${textClasses[theme]}`}>
      Abilities
    </h3>
    {abilities.length > 0 ? (
      <ul className={`list-disc list-inside ${textClasses[theme]}`}>
        {abilities.map((a) => (
          <li key={a.name} className="mb-1">
            <span className="font-semibold">{a.name}</span>: {a.description}
          </li>
        ))}
      </ul>
    ) : (
      <p className={textClasses[theme]}>None</p>
    )}
  </div>
);

export default AbilityList;
