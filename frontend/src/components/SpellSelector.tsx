import { type FC, useState } from 'react';
import { SPELLS } from '@src/constants/spells';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import SelectedSpells from './SelectedSpells';
import SpellPicker from './SpellPicker';

interface Props {
  spells: string[];
  onChange: (spells: string[]) => void;
  spellPower: number;
  spellPowerTip?: string;
  theme: Theme;
}

const SpellSelector: FC<Props> = ({
  spells,
  onChange,
  spellPower,
  spellPowerTip,
  theme,
}) => {
  const [choice, setChoice] = useState(SPELLS[0].name);
  const add = () => {
    if (!spells.includes(choice)) onChange([...spells, choice]);
  };
  const remove = (name: string) => onChange(spells.filter((s) => s !== name));
  return (
    <div className="space-y-2 border rounded p-2">
      <h3 className={`font-bold ${textClasses[theme]}`}>Spells</h3>
      <p className={textClasses[theme]}>
        <span className="relative group cursor-pointer">
          Spell Power: {spellPower}
          {spellPowerTip && (
            <span
              role="tooltip"
              className="absolute left-0 bottom-full mb-1 hidden group-hover:block bg-gray-800 text-white text-sm rounded p-1 z-10 whitespace-nowrap"
            >
              {spellPowerTip}
            </span>
          )}
        </span>
      </p>
      <SpellPicker
        choice={choice}
        setChoice={setChoice}
        add={add}
        theme={theme}
      />
      <SelectedSpells spells={spells} remove={remove} theme={theme} />
    </div>
  );
};

export default SpellSelector;
