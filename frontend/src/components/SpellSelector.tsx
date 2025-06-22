import React, { useState } from 'react';
import { SPELLS } from '../constants/spells';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import SelectedSpells from './SelectedSpells';
import SpellPicker from './SpellPicker';

interface Props {
  spells: string[];
  onChange: (spells: string[]) => void;
  theme: Theme;
}

const SpellSelector: React.FC<Props> = ({ spells, onChange, theme }) => {
  const [choice, setChoice] = useState(SPELLS[0].name);
  const add = () => {
    if (!spells.includes(choice)) onChange([...spells, choice]);
  };
  const remove = (name: string) => onChange(spells.filter((s) => s !== name));
  return (
    <div className="space-y-2">
      <h3 className={`font-bold ${textClasses[theme]}`}>Spells</h3>
      <SelectedSpells spells={spells} remove={remove} theme={theme} />
      <SpellPicker
        choice={choice}
        setChoice={setChoice}
        add={add}
        theme={theme}
      />
    </div>
  );
};

export default SpellSelector;
