import type { FC } from 'react';
import { SPELLS } from '@src/constants/spells';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';

interface Props {
  spells: string[];
  remove: (name: string) => void;
  theme: Theme;
}

const SelectedSpells: FC<Props> = ({ spells, remove, theme }) => {
  const sorted = [...spells].sort((a, b) => a.localeCompare(b));
  return (
    <>
      {sorted.length > 0 && (
        <ul className={`list-disc list-inside ${textClasses[theme]}`}>
          {sorted.map((name) => {
            const spell = SPELLS.find((s) => s.name === name);
            return (
              <li key={name}>
                <span className="font-semibold">{name}</span>
                {spell ? `: ${spell.description}` : null}{' '}
                <button
                  onClick={() => remove(name)}
                  className="ml-1 text-red-500"
                >
                  x
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
};

export default SelectedSpells;
