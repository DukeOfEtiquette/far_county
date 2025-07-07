import { type FC, useState } from 'react';
import { SPELLS } from '@src/constants/spells';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import SelectedSpells from './SelectedSpells';
import SpellPicker from './SpellPicker';

interface Props {
  spells: string[];
  onChange: (spells: string[]) => void;
  theme: Theme;
}

const SpellSelector: FC<Props> = ({ spells, onChange, theme }) => {
  const [choice, setChoice] = useState(SPELLS[0].name);
  const add = () => {
    if (!spells.includes(choice)) onChange([...spells, choice]);
  };
  const remove = (name: string) => onChange(spells.filter((s) => s !== name));
  return (
    <div className="space-y-2 border rounded p-2">
      <h3 className={`font-bold ${textClasses[theme]}`}>Spells</h3>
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
